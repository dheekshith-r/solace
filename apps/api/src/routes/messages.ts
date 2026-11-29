/**
 * POST /conversations/:id/messages: Sola's streamed reply (spec 2.1).
 *
 * 0. Check the user and the conversation (401/404), then open the stream at once.
 * 1. Save the user message. It runs in parallel with loading the context and starting the model,
 *    but it is always saved before `done` and before any error (so it is never lost); if the
 *    insert fails, `error` is sent, never `done`.
 * 2. Safety pre-check. On a hit: the fixed caring reply, a `crisis` event, and no model call.
 * 3. Context: system prompt, profile, and (only with personalize on) recent moods, the latest
 *    Reflect result and the conversation summary; plus the last 12 messages.
 * 4. Stream the reply model as `delta` events. A 429/5xx/timeout before the first delta goes to
 *    Flash-Lite at once; a primary with no first delta after `hedgeMs` is hedged: Flash-Lite
 *    starts in parallel and whichever speaks first wins. A second failure sends `error`.
 * 5. Save the reply and send `done` (the app unlocks the composer there). Then classify it with
 *    Flash-Lite, save the labels, send `meta`, and end the stream.
 * 6. Every 10 messages, refresh the summary in the background, after the stream has ended.
 */
import {
  conversationIdParamsSchema,
  HELPLINE,
  sendMessageRequestSchema,
  SUGGESTED_ACTIONS,
  type SuggestedAction,
} from '@solace/shared';
import { randomUUID } from 'node:crypto';
import { and, desc, eq, isNull, ne, sql } from 'drizzle-orm';
import type { FastifyBaseLogger, FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import {
  AiError,
  type AiClient,
  type ChatTurn,
  type ModelRole,
  toAiError,
} from '../ai/client';
import { loadHistory } from '../ai/context';
import { guardStream, withDeadline } from '../ai/guard';
import {
  chatSystemPrompt,
  CLASSIFY_SCHEMA,
  CLASSIFY_SYSTEM,
  classifyPrompt,
  SUMMARY_SCHEMA,
  SUMMARY_SYSTEM,
  summaryPrompt,
} from '../ai/prompts';
import {
  checkSafety,
  type CrisisLanguage,
  crisisReply,
  guessLanguage,
  helplineReminder,
  mentionsHelpline,
} from '../ai/safety';
import type { ModelLimiter } from '../app';
import type { Database } from '../db/client';
import { conversations, messages, users } from '../db/schema';
import type { AiStats } from '../lib/ai-stats';
import type { BackgroundTasks } from '../lib/background';
import { ApiError, unauthorized } from '../lib/errors';
import { openSse, type SseStream } from '../lib/sse';
import { conversationNotFound, isUuid } from './conversations';

/** Messages of the conversation sent to the model with each reply (spec 2.1 step 4). */
export const CONTEXT_MESSAGES = 12;
/** Check-ins included in the chat context. */
const CONTEXT_MOODS = 3;
/** A summary is regenerated each time the message count passes a multiple of this. */
export const SUMMARY_EVERY = 10;
/** Messages given to the summary prompt, with the previous summary. */
const SUMMARY_MESSAGES = 20;
const SUMMARY_MAX_CHARS = 700;

// Flash-Lite answers live chat: on the free tier 3.8 Flash is often out of quota or slow to start (Ddk, Nov 7).
export const CHAT_PRIMARY: ModelRole = 'lite';
export const CHAT_FALLBACK: ModelRole = 'reply';

export type ChatTimeouts = {
  /** Time to the first delta before falling back (the reply model can stall when overloaded). */
  firstDeltaMs: number;
  /** Longest gap between deltas once streaming. */
  idleMs: number;
  classifyMs: number;
  summaryMs: number;
  heartbeatMs: number;
  /** With no first delta from the primary after this long, the fallback starts in parallel (the first to speak wins). */
  hedgeMs: number;
};

export const DEFAULT_CHAT_TIMEOUTS: ChatTimeouts = {
  // 3 s was tried on Nov 7 and made 9 of 10 live replies fail: first words often take over 3 s.
  firstDeltaMs: 6_000,
  idleMs: 15_000,
  classifyMs: 4_000,
  summaryMs: 20_000,
  heartbeatMs: 15_000,
  hedgeMs: 2_500,
};

const classification = z.object({
  mood: z.number().int().min(1).max(5),
  suggested_action: z.enum(SUGGESTED_ACTIONS),
  title: z.string().optional(),
  /** Second crisis layer (security review, Nov 29): the classifier also says whether the message is a crisis. */
  crisis: z.boolean().optional(),
});

const summaryOutput = z.object({ summary: z.string().trim().min(1).max(SUMMARY_MAX_CHARS) });

/** A title the app can show: one line, a few words, no wrapping quotes. */
function cleanTitle(title: string | undefined): string | null {
  if (!title) return null;
  const cleaned = title
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["“'«]+|["”'»]+$/g, '')
    .replace(/[.!?。]+$/, '')
    .trim();
  if (cleaned.length === 0) return null;
  return cleaned.split(' ').slice(0, 6).join(' ').slice(0, 60);
}

/** Model turns from stored messages, oldest first, starting with the user, roles merged. */
export function toTurns(rows: { role: 'user' | 'assistant'; content: string }[]): ChatTurn[] {
  const turns: ChatTurn[] = [];
  for (const row of rows) {
    const last = turns.at(-1);
    if (last && last.role === row.role) last.text = `${last.text}\n\n${row.content}`;
    else if (turns.length > 0 || row.role === 'user') turns.push({ role: row.role, text: row.content });
  }
  return turns;
}

const alreadyAnswered = () => ({
  code: 'already_answered',
  message: 'Sola already answered that message.',
});

const replyFailed = () => ({
  code: 'reply_failed',
  message: 'Sola needs a moment. Try again in a few seconds.',
});

export function registerMessageRoutes(
  scope: FastifyInstance,
  {
    db,
    ai,
    tasks,
    aiStats,
    modelLimit,
    timeouts,
  }: {
    db: Database;
    ai: AiClient;
    tasks: BackgroundTasks;
    aiStats: AiStats;
    modelLimit: ModelLimiter;
    timeouts: ChatTimeouts;
  },
) {
  const app = scope.withTypeProvider<ZodTypeProvider>();

  type Executor = Pick<Database, 'execute'>;

  /**
   * Saves a message and bumps the conversation (count and last activity) in one statement.
   * With `onlyIfLatest`, the insert happens only while that message is still the conversation's
   * latest (a retry); otherwise it returns null. Both statements always run together.
   */
  async function insertMessage(
    values: {
      /** A caller-chosen id, so the row can be referred to before the insert returns. */
      id?: string;
      conversationId: string;
      role: 'user' | 'assistant';
      content: string;
      flaggedCrisis?: boolean;
      suggestedAction?: SuggestedAction;
    },
    { executor = db, onlyIfLatest }: { executor?: Executor; onlyIfLatest?: string } = {},
  ): Promise<{ id: string; count: number } | null> {
    const guard = onlyIfLatest
      ? sql`where (
          select m.id from messages m where m.conversation_id = ${values.conversationId}
          order by m.created_at desc, m.id desc limit 1
        ) = ${onlyIfLatest}`
      : sql``;
    // clock_timestamp(), not now(): two messages saved in quick succession must never tie.
    const rows = await executor.execute<{ id: string; message_count: number }>(sql`
      with inserted as (
        insert into messages (id, conversation_id, role, content, flagged_crisis, suggested_action, created_at)
        select coalesce(${values.id ?? null}::uuid, gen_random_uuid()), ${values.conversationId}::uuid, ${values.role}::message_role, ${values.content},
          ${values.flaggedCrisis ?? false}, ${values.suggestedAction ?? null}::suggested_action,
          clock_timestamp()
        ${guard}
        returning id, conversation_id
      ), bumped as (
        update conversations
        set message_count = message_count + 1, last_message_at = clock_timestamp()
        where id = (select conversation_id from inserted)
        returning message_count
      )
      select inserted.id, bumped.message_count from inserted cross join bumped
    `);
    const row = rows[0];
    return row ? { id: row.id, count: Number(row.message_count) } : null;
  }

  /** insertMessage that must succeed. */
  async function saveMessage(values: Parameters<typeof insertMessage>[0]) {
    const saved = await insertMessage(values);
    if (!saved) throw new Error('message insert returned no row');
    return saved;
  }

  /**
   * Saves the reply to a retried message. Serialised per conversation with an advisory lock,
   * and guarded so it saves only while the retried message is still unanswered: two concurrent
   * retries can never both save a reply.
   */
  async function saveRetryReply(values: Parameters<typeof insertMessage>[0], retryOf: string) {
    return db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${values.conversationId}))`);
      return insertMessage(values, { executor: tx, onlyIfLatest: retryOf });
    });
  }

  /**
   * Streams the reply into `sse` and returns the full text, or throws AiError. `progress.sent` tells
   * the caller whether any delta reached the client.
   *
   * The primary model starts first. A primary failure that another model can fix (429, 5xx including
   * 503, timeout) starts the fallback at once, with no back-off. A primary with no first delta after
   * `hedgeMs` gets the fallback started in parallel; the first model to speak wins and the other is
   * aborted. After the first delta there is no switching (it would duplicate text).
   */
  async function streamReply(
    request: { system: string; turns: ChatTurn[] },
    sse: SseStream,
    progress: { sent: boolean; stop: () => boolean; first: () => void },
    outcome: { model: ModelRole | null; primary503s: number; fellBack: boolean },
    log: FastifyBaseLogger,
  ) {
    type Attempt = {
      model: ModelRole;
      controller: AbortController;
      iterator: AsyncGenerator<string>;
      release: () => void;
    };
    type Settled = { attempt: Attempt; result: IteratorResult<string> } | { attempt: Attempt; error: AiError };

    const start = (model: ModelRole): Attempt => {
      const controller = new AbortController();
      const onClientGone = () => controller.abort();
      sse.signal.addEventListener('abort', onClientGone, { once: true });
      // Lazy: ai.stream() runs on the first read, so a synchronous throw is reported like any failure.
      const source = (async function* () {
        yield* ai.stream({ model, purpose: 'reply', system: request.system, turns: request.turns, signal: controller.signal });
      })();
      const iterator = guardStream(source, { firstMs: timeouts.firstDeltaMs, idleMs: timeouts.idleMs, controller });
      return { model, controller, iterator, release: () => sse.signal.removeEventListener('abort', onClientGone) };
    };
    const pull = (attempt: Attempt): Promise<Settled> =>
      attempt.iterator.next().then(
        (result): Settled => ({ attempt, result }),
        (error: unknown): Settled => ({ attempt, error: toAiError(error, attempt.controller.signal) }),
      );
    const drop = (attempt: Attempt) => {
      attempt.controller.abort();
      attempt.iterator.return(undefined).catch(() => undefined);
      attempt.release();
    };

    const primary = start(CHAT_PRIMARY);
    const started: Attempt[] = [primary];
    const racing = new Map<Attempt, Promise<Settled>>([[primary, pull(primary)]]);
    const startFallback = () => {
      const attempt = start(CHAT_FALLBACK);
      started.push(attempt);
      outcome.fellBack = true;
      racing.set(attempt, pull(attempt));
    };
    let hedgeTimer: NodeJS.Timeout | undefined;
    let hedgeOpen = true;
    const hedge = new Promise<'hedge'>((resolve) => {
      hedgeTimer = setTimeout(() => resolve('hedge'), timeouts.hedgeMs);
    });

    let text = '';
    try {
      let winner: Attempt | null = null;
      let last: AiError | null = null;
      while (!winner) {
        if (racing.size === 0) throw last ?? new AiError('unavailable');
        const settled = await Promise.race<Settled | 'hedge'>([...racing.values(), ...(hedgeOpen ? [hedge] : [])]);
        if (settled === 'hedge') {
          hedgeOpen = false;
          if (started.length === 1 && !sse.closed) startFallback();
          continue;
        }
        racing.delete(settled.attempt);
        if ('result' in settled && !settled.result.done) {
          winner = settled.attempt;
          text = settled.result.value;
          break;
        }
        // A stream that ends with nothing in it is a failed attempt too.
        const failure = 'error' in settled ? settled.error : new AiError('invalid_output');
        const attempt = settled.attempt;
        log.warn({ purpose: 'reply', model: attempt.model, kind: failure.kind, status: failure.status }, 'ai call failed');
        if (attempt === primary && failure.status === 503) outcome.primary503s += 1;
        if (!last || last.kind !== 'blocked') last = failure;
        if (attempt === primary) {
          // A safety block or a bad request would be the same on any model: stop here.
          if (failure.kind === 'blocked' || !failure.retryable) throw failure;
          hedgeOpen = false;
          if (started.length === 1 && !sse.closed) startFallback();
        }
      }
      for (const other of racing.keys()) drop(other);
      racing.clear();
      outcome.model = winner.model;
      const emit = (chunk: string) => {
        if (sse.closed || progress.stop()) throw new AiError('aborted');
        if (!progress.sent) progress.first();
        progress.sent = true;
        sse.send('delta', { text: chunk });
      };
      emit(text);
      for (;;) {
        let next: IteratorResult<string>;
        try {
          next = await winner.iterator.next();
        } catch (error) {
          throw toAiError(error, winner.controller.signal);
        }
        if (next.done) break;
        emit(next.value);
        text += next.value;
      }
    } finally {
      clearTimeout(hedgeTimer);
      for (const attempt of started) drop(attempt);
    }
    if (text.trim().length === 0) throw new AiError('invalid_output');
    return text;
  }

  async function classify(
    userText: string,
    replyText: string,
    wantTitle: boolean,
    log: FastifyBaseLogger,
  ) {
    try {
      const raw = await withDeadline(timeouts.classifyMs, (signal) =>
        ai.json({
          model: 'lite',
          purpose: 'classify',
          system: CLASSIFY_SYSTEM,
          prompt: classifyPrompt({ userText, replyText, wantTitle }),
          schema: CLASSIFY_SCHEMA,
          signal,
        }),
      );
      const parsed = classification.safeParse(raw);
      if (parsed.success) {
        return {
          mood: parsed.data.mood,
          suggestedAction: parsed.data.suggested_action,
          title: wantTitle ? cleanTitle(parsed.data.title) : null,
          crisis: parsed.data.crisis === true,
        };
      }
      log.warn({ purpose: 'classify', kind: 'invalid_output' }, 'ai call failed');
    } catch (error) {
      const failure = toAiError(error);
      log.warn({ purpose: 'classify', kind: failure.kind, status: failure.status }, 'ai call failed');
    }
    return { mood: null, suggestedAction: 'none' as const, title: null, crisis: false };
  }

  async function summarize(conversationId: string) {
    const [conversation] = await db
      .select({ summary: conversations.summary })
      .from(conversations)
      .where(eq(conversations.id, conversationId))
      .limit(1);
    if (!conversation) return;
    const recent = await db
      .select({ role: messages.role, content: messages.content, flagged: messages.flaggedCrisis })
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(desc(messages.createdAt), desc(messages.id))
      .limit(SUMMARY_MESSAGES);
    // Crisis messages are not kept in memory notes.
    const turns = recent
      .reverse()
      .filter((row) => !row.flagged)
      .map((row) => ({ role: row.role, text: row.content }));
    if (turns.length === 0) return;

    const raw = await withDeadline(timeouts.summaryMs, (signal) =>
      ai.json({
        model: 'lite',
        purpose: 'summary',
        system: SUMMARY_SYSTEM,
        prompt: summaryPrompt({ previous: conversation.summary, turns }),
        schema: SUMMARY_SCHEMA,
        signal,
      }),
    );
    const parsed = summaryOutput.safeParse(raw);
    if (!parsed.success) throw new AiError('invalid_output');
    await db
      .update(conversations)
      .set({ summary: parsed.data.summary })
      .where(eq(conversations.id, conversationId));
  }

  app.post(
    '/conversations/:id/messages',
    {
      schema: { params: conversationIdParamsSchema, body: sendMessageRequestSchema },
      // Shared per-user model limit (chat, check-ins, Reflect).
      preHandler: modelLimit,
    },
    async (request, reply) => {
      const log = request.log;
      const startedAt = performance.now();
      const conversationId = request.params.id;
      if (!isUuid(conversationId)) throw conversationNotFound();
      // User and conversation in one round trip: no user row means the account is gone (401);
      // no conversation means a bad id or someone else's (404).
      const [found] = await db
        .select({ user: users, conversation: conversations })
        .from(users)
        .leftJoin(
          conversations,
          and(eq(conversations.id, conversationId), eq(conversations.userId, users.id)),
        )
        .where(eq(users.id, request.userId))
        .limit(1);
      if (!found) throw unauthorized();
      const { user, conversation } = found;
      if (!conversation) throw conversationNotFound();
      const countBefore = conversation.messageCount;
      const retryOf = request.body.retryOf;
      const selectMs = Math.round(performance.now() - startedAt);

      // A retry finds its user message first: a wrong id is a plain 409, before any stream opens.
      let retried: { id: string; content: string; flaggedCrisis: boolean } | null = null;
      if (retryOf) {
        const [latest] = await db
          .select()
          .from(messages)
          .where(eq(messages.conversationId, conversation.id))
          .orderBy(desc(messages.createdAt), desc(messages.id))
          .limit(1);
        if (!latest || latest.id !== retryOf || latest.role !== 'user') {
          throw new ApiError(409, 'nothing_to_retry', 'That message already has a reply.');
        }
        retried = latest;
      }

      let count = countBefore;
      const timings: { select: number; insert?: number; history?: number; firstDelta?: number; done?: number } = {
        select: selectMs,
      };
      const since = () => Math.round(performance.now() - startedAt);

      const sse = openSse(reply, { heartbeatMs: timeouts.heartbeatMs });

      // 1. Save the user message. It starts now, in parallel with everything below, and is awaited
      // (`ensureSaved`) before any reply is saved or `done` is sent, so it is never lost.
      const userMessage = retried ?? {
        id: randomUUID(),
        content: request.body.text,
        flaggedCrisis: checkSafety(request.body.text).crisis,
      };
      let insertFailed = false;
      const insert: Promise<void> = retried
        ? Promise.resolve()
        : saveMessage({
            id: userMessage.id,
            conversationId: conversation.id,
            role: 'user',
            content: userMessage.content,
            flaggedCrisis: userMessage.flaggedCrisis,
          }).then(
            (saved) => {
              count = saved.count;
              timings.insert = since();
            },
            (error: unknown) => {
              insertFailed = true;
              throw error;
            },
          );
      insert.catch(() => undefined); // Reported where it is awaited; never an unhandled rejection.

      /** Saves the assistant reply; for a retry, only if no other retry answered first. */
      const saveReply = async (values: { content: string; suggestedAction?: SuggestedAction }) => {
        const row = { conversationId: conversation.id, role: 'assistant' as const, ...values };
        const saved = retryOf ? await saveRetryReply(row, retryOf) : await saveMessage(row);
        if (saved) count = saved.count;
        return saved;
      };

      /**
       * The fixed caring reply, the helpline card, and no model call. Normally `delta`, `crisis`,
       * `done`. With `replace` (a block after some text was streamed), `crisis` comes first with
       * `replace: true` so the app clears the partial text, then the reply as `delta`, then `done`.
       */
      const sendCrisis = async (language: CrisisLanguage, replace: boolean) => {
        const text = crisisReply(language);
        await insert;
        if (replace) sse.send('crisis', { helpline: HELPLINE, replace: true });
        sse.send('delta', { text });
        const saved = await saveReply({ content: text, suggestedAction: 'none' });
        if (!replace) sse.send('crisis', { helpline: HELPLINE });
        if (saved) sse.send('done', { messageId: saved.id });
        else sse.send('error', alreadyAnswered());
      };

      try {
        // 2. Safety pre-check: the model is never called.
        const safety = checkSafety(userMessage.content);
        if (safety.crisis) {
          await insert;
          if (!userMessage.flaggedCrisis) {
            await db.update(messages).set({ flaggedCrisis: true }).where(eq(messages.id, userMessage.id));
          }
          await sendCrisis(safety.language, false);
          log.info({ crisis: true }, 'crisis pre-check hit');
          return;
        }

        // 3. Context. Flagged messages stay in the last 12 for continuity (Sola should know what
        // was just said), but any flag makes the conversation crisis-sensitive, which adds a
        // safe-mode note to the system prompt. Summaries leave flagged messages out (summarize).
        // A new message is not read back from the database (its insert may still be running):
        // the 11 older messages are read, and the new one is added in memory.
        const [history, older] = await Promise.all([
          loadHistory(db, user, { moods: CONTEXT_MOODS, conversationId: conversation.id }),
          db
            .select({ role: messages.role, content: messages.content, flagged: messages.flaggedCrisis })
            .from(messages)
            .where(
              retried
                ? eq(messages.conversationId, conversation.id)
                : and(eq(messages.conversationId, conversation.id), ne(messages.id, userMessage.id)),
            )
            .orderBy(desc(messages.createdAt), desc(messages.id))
            .limit(retried ? CONTEXT_MESSAGES : CONTEXT_MESSAGES - 1),
        ]);
        timings.history = since();
        const recent = older.reverse();
        if (!retried) recent.push({ role: 'user', content: userMessage.content, flagged: userMessage.flaggedCrisis });
        const turns = toTurns(recent);
        const crisisSensitive = recent.some((row) => row.flagged);
        const system = chatSystemPrompt({ profile: user, history, now: new Date(), crisisSensitive });

        // 4. Stream, with the fallback model as a hedge. A safety block from the provider is
        // answered with the crisis reply, never an error.
        const progress = { sent: false, stop: () => insertFailed, first: () => (timings.firstDelta = since()) };
        // One line per reply, for measuring 503s: which model answered, how many 503s the
        // primary gave, and whether it fell back. Never any text.
        const outcome = { model: null as ModelRole | null, primary503s: 0, fellBack: false };
        const recordOutcome = () => {
          log.info({ event: 'reply_model', ...outcome }, 'reply_model');
          aiStats.record(outcome);
        };

        let text: string;
        try {
          text = await streamReply({ system, turns }, sse, progress, outcome, log);
        } catch (error) {
          const failure = toAiError(error);
          recordOutcome();
          if (failure.kind === 'blocked' && !sse.closed) {
            await insert;
            await db.update(messages).set({ flaggedCrisis: true }).where(eq(messages.id, userMessage.id));
            // Same language heuristic as the pre-check, since no Hinglish pattern matched here.
            await sendCrisis(guessLanguage(userMessage.content), progress.sent);
            log.info({ crisis: true, blocked: true }, 'provider safety block');
            return;
          }
          await insert.catch(() => undefined); // The user message is saved before anything can fail.
          sse.send('error', replyFailed());
          return;
        }
        recordOutcome();

        // 4b. Safety net (security review, Nov 29): in a crisis-sensitive conversation every reply names
        // the helpline. When the model's reply does not, one fixed sentence is added before it is saved.
        if (crisisSensitive && !mentionsHelpline(text) && !sse.closed) {
          const reminder = `

${helplineReminder(guessLanguage(userMessage.content))}`;
          sse.send('delta', { text: reminder });
          text += reminder;
        }

        // 5. The user message is saved first, then the reply; `done` follows at once, so the app
        // can unlock the composer. Classifying comes after, and its result arrives as `meta`.
        await insert;
        const saved = await saveReply({ content: text });
        if (!saved) {
          sse.send('error', alreadyAnswered());
          return;
        }
        sse.send('done', { messageId: saved.id });
        timings.done = since();
        const meta = await classify(userMessage.content, text, conversation.title === null, log);
        try {
          await db
            .update(messages)
            .set({ mood: meta.mood, suggestedAction: meta.suggestedAction })
            .where(eq(messages.id, saved.id));
          // Second crisis layer: a crisis the regex missed still flags the message, which turns on the
          // crisis-sensitive mode for the next replies and keeps it out of the memory summary.
          if (meta.crisis && !userMessage.flaggedCrisis) {
            await db.update(messages).set({ flaggedCrisis: true }).where(eq(messages.id, userMessage.id));
            log.info({ crisis: true, classifier: true }, 'crisis flagged by classifier');
          }
          if (meta.title) {
            await db
              .update(conversations)
              .set({ title: meta.title })
              .where(and(eq(conversations.id, conversation.id), isNull(conversations.title)));
          }
        } catch (error) {
          // The reply is already saved; losing its labels must not fail the stream.
          const cause = (error as { cause?: { code?: unknown } }).cause;
          log.warn(
            { errName: error instanceof Error ? error.name : 'unknown', causeCode: cause?.code },
            'saving reply labels failed',
          );
        }
        sse.send('meta', { mood: meta.mood, suggestedAction: meta.suggestedAction, title: meta.title });
      } catch (error) {
        log.error({ errName: error instanceof Error ? error.name : 'unknown' }, 'message stream failed');
        sse.send('error', replyFailed());
      } finally {
        await insert.catch(() => undefined);
        sse.end();
        // Milliseconds since the request began; numbers only.
        log.info({ event: 'chat_timings', ...timings }, 'chat_timings');
        // 6. Background summary, after the stream has closed. Memory only with personalize on.
        if (user.personalize && Math.floor(countBefore / SUMMARY_EVERY) < Math.floor(count / SUMMARY_EVERY)) {
          tasks.run('summary', log, () => summarize(conversation.id));
        }
      }
    },
  );
}
