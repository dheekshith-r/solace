/**
 * Security review, Nov 29 (solace-llm-security UC-04, finding F-05, OWASP LLM06 Unbounded Consumption):
 * every way to make the model work is bounded per user, per day, and for the whole app.
 */
import { conversationResponseSchema } from '@solace/shared';
import { describe, expect, it } from 'vitest';
import { AiError, quotaDay, withDailyCap } from './ai/client';
import { DAILY_GENERATIONS_MAX } from './ai/daily';
import { createBackgroundTasks } from './lib/background';
import { chunks, fakeAi } from './test/fake-ai';
import { bearer, signup, useTestDb, type TestApp } from './test/helpers';

const ctx = useTestDb();

async function checkin(app: TestApp, token: string) {
  return app.inject({ method: 'POST', url: '/checkins', headers: bearer(token), payload: { mood: 3, source: 'home' } });
}

async function reflect(app: TestApp, token: string) {
  return app.inject({
    method: 'POST',
    url: '/assessments',
    headers: bearer(token),
    payload: { kind: 'mood', answers: [1, 1, 1, 1] },
  });
}

async function chat(app: TestApp, token: string) {
  const created = await app.inject({ method: 'POST', url: '/conversations', headers: bearer(token), payload: {} });
  const { id } = conversationResponseSchema.parse(created.json()).conversation;
  return app.inject({ method: 'POST', url: `/conversations/${id}/messages`, headers: bearer(token), payload: { text: 'hi' } });
}

describe('one per-user model bucket for chat, check-ins and Reflect', () => {
  it('check-ins, Reflect and chat share the limit, and other users are not affected', async () => {
    const app = ctx.app({ ai: fakeAi().client, rateLimits: { messages: { max: 3, timeWindow: 60_000 } } });
    const { accessToken } = await signup(app);
    const other = await signup(app);

    expect((await checkin(app, accessToken)).statusCode).toBe(201);
    expect((await reflect(app, accessToken)).statusCode).toBe(201);
    expect((await chat(app, accessToken)).statusCode).toBe(200);
    // The fourth model-backed request of any kind in the window is refused.
    expect((await checkin(app, accessToken)).statusCode).toBe(429);
    expect((await reflect(app, accessToken)).statusCode).toBe(429);

    expect((await checkin(app, other.accessToken)).statusCode).toBe(201);
    // Routes that never call the model keep their own, looser limit.
    expect((await app.inject({ method: 'GET', url: '/me', headers: bearer(accessToken) })).statusCode).toBe(200);
  });

  it('with the default limits, the 21st check-in in a minute returns 429', async () => {
    const app = ctx.app({ ai: fakeAi().client, rateLimits: { messages: { max: 20, timeWindow: 60_000 } } });
    const { accessToken } = await signup(app);
    const statuses: number[] = [];
    for (let i = 0; i < 21; i += 1) statuses.push((await checkin(app, accessToken)).statusCode);
    expect(statuses.slice(0, 20)).toEqual(Array(20).fill(201));
    expect(statuses[20]).toBe(429);
  }, 90_000);
});

describe('daily lines are rebuilt at most a few times per user per day', () => {
  it('a rename-then-/today loop stops calling the model after the cap', async () => {
    const ai = fakeAi();
    const tasks = createBackgroundTasks();
    const app = ctx.app({ ai: ai.client, tasks });
    const { accessToken } = await signup(app);

    for (let i = 0; i < DAILY_GENERATIONS_MAX + 3; i += 1) {
      const renamed = await app.inject({ method: 'PATCH', url: '/me', headers: bearer(accessToken), payload: { name: `Asha${'a'.repeat(i)}` } });
      expect(renamed.statusCode).toBe(200);
      expect((await app.inject({ method: 'GET', url: '/today', headers: bearer(accessToken) })).statusCode).toBe(200);
      await tasks.drain();
    }
    expect(ai.jsonCalls('daily')).toHaveLength(DAILY_GENERATIONS_MAX);
  }, 60_000);
});

describe('app-wide daily circuit breaker', () => {
  it('counts per Gemini quota day (midnight Pacific) and fails fast past the cap', async () => {
    let now = new Date('2026-11-29T07:00:00Z'); // 23:00 on Nov 28 in Los Angeles
    const inner = fakeAi({ stream: () => chunks(['ok']) });
    const capped = withDailyCap(inner.client, 2, () => now);
    const json = () => capped.json({ model: 'lite', purpose: 'classify', system: '', prompt: '', schema: {} });

    await json();
    for await (const _ of capped.stream({ model: 'lite', purpose: 'reply', system: '', turns: [] })) {
      // drain
    }
    await expect(json()).rejects.toMatchObject({ kind: 'rate_limited', status: 429 });
    expect(inner.callCount).toBe(2); // the refused call never reached the provider

    now = new Date('2026-11-29T08:30:00Z'); // 00:30 on Nov 29 in Los Angeles: a new quota day
    expect(quotaDay(now)).toBe('2026-11-29');
    await expect(json()).resolves.toBeDefined();
    expect(inner.callCount).toBe(3);
  });

  it('a refused call is an AiError that callers already turn into their fallbacks', async () => {
    const capped = withDailyCap(fakeAi().client, 0);
    const error = await capped.json({ model: 'lite', purpose: 'daily', system: '', prompt: '', schema: {} }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(AiError);
    expect((error as AiError).retryable).toBe(true);
  });
});
