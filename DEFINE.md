# Solace: DEFINE (a new product, from scratch)

Status: **approved by Ddk on 2026-11-16**, with the defaults listed under Unknowns.
Replaces the v1-redesign DEFINE (archived in `docs/archive/`). Ddk asked for a new wellness app with its own idea, not a variation of v1. Kept from before: the hackathon brief, the market research (`RESEARCH.md`), and the tech stack.

## The idea in one line

**Solace is a monsoon-night ritual: you tell Sola what is weighing on you, Sola helps you fold it into a paper boat with three gentle questions, and you float it away.**

```mermaid
flowchart LR
  A["Check in<br/>How is the water tonight?"] --> B["Fold<br/>Sola asks up to 3 questions;<br/>each answer creases the paper"]
  B --> C["Float<br/>drag the boat into the river;<br/>it drifts away"]
  C --> D["One small step<br/>breathe, sleep, text a friend"]
  B -.good moment.-> E["Keep<br/>the boat stays in your harbour"]
  D --> F["The river<br/>tonight's boats, nights you showed up"]
  E --> F
```

## Customer

A young adult in India (18 to 30), student or in a first job, on a mid-range Android phone. Often stressed or low; afraid of being seen asking for help.
**Scene:** 11:40 pm, two days before an exam or after a hard day at work. The same worry loops. Phone in hand, about to scroll for an hour.

## Pain

- At night the worry loops and sleep does not come.
- Telling a person feels exposing; therapy costs INR 800 to 3,500 a session and carries stigma.
- Chat apps keep you talking, often with hollow replies. Journals feel like homework. Meditation content is passive and generic.
- Streak apps make a missed night feel like failure.

## Outcome

In about 2 minutes the loop gets quieter: the worry is named, shrunk to one line, set down, and one small step for tomorrow is chosen.
Number: before and after a float, the user rates "How heavy does it feel?" (0 to 10). Target: a median drop of 2 points. This is a target to measure, not a claim (no user data yet).

## Mechanism

1. **Check in.** "How is the water tonight?" Five water states, still to stormy, plus one optional feeling word. One tap.
2. **Fold.** Sola asks up to 3 short questions, written by the AI from your own words: what happened, what you are afraid of, what is in your hands. Each answer creases the paper on screen. This is a conversation with an end, not a chat thread.
3. **Float.** Your worry becomes one line on a paper boat. You drag it into the river with your thumb; the phone gives a soft haptic; the boat drifts out of sight. Sola offers one small step (breathe now, sleep, message a friend, or nothing).
4. **Keep.** A good moment can be folded too. It does not float away: it stays in your harbour.
5. **The river.** Home shows tonight's water, your floated boats downstream and your kept boats in the harbour. Nights without a boat are quiet water, not a broken streak.

Also: **Breathe** with the swell (the boat rises and falls; 4 rounds). **Talk** to Sola freely when you want more than three folds; past talks live in the logbook. **Harbour** for short guides and "Get help now" (Tele-MANAS 14416, 112). **Reminders** in Sola's voice.
**Safety:** any typed word passes the server-side crisis check. Crisis language stops the fold: no boat, no "let it go". A calm, plain screen shows Tele-MANAS 14416, 112, and "Keep talking with Sola".

## Difference (kill gate)

| Winner | What it does | What only Solace does |
|---|---|---|
| Finch | Daily care for a pet | Nothing to keep alive: no pet to feed, no guilt |
| How We Feel | Log and name feelings | Turns the feeling into an act: fold it, let it go |
| Calm, Headspace | Content libraries | Your own words are the content |
| Wysa, Ash, ChatGPT | Open-ended chat | A conversation that ends: 3 folds, then a release |
| Daylio, Rosebud | Journals that grow | What you float leaves your view (a private log you can delete keeps it) |

**Only-ours line:** the only companion that helps you let go instead of keeping you talking.
**Kill gate:** passed.

## Proof

Real evidence for the mechanism (not user proof):
1. Students who wrote about their exam worries for about 10 minutes before an exam scored better; the most anxious gained most. Ramirez and Beilock, *Science* 331:211-213, January 2011. [UChicago news](https://news.uchicago.edu/story/writing-about-worries-eases-anxiety-and-improves-test-performance)
2. People who physically threw away paper with their thoughts used those thoughts less; only imagining it had no effect. Briñol, Gascó, Petty and Horcajo, *Psychological Science* 24(1):41-47, 2013. [APS release](https://www.psychologicalscience.org/news/releases/bothered-by-negative-unwanted-thoughts-just-throw-them-away.html)
3. Writing down an angry thought and then binning or shredding the paper brought anger back to baseline; keeping the paper did not. Kanaya and Kawai, *Scientific Reports*, April 2024. [Paper](https://www.nature.com/articles/s41598-024-57916-z.pdf)

Limits: these are lab studies with students. Whether a **digital** release works like paper is untested (the 2024 team planned to test it). So the release must be a real physical gesture (drag plus haptic), and Solace must measure the before-and-after rating.
User proof: none yet (UNKNOWN). Step 7 collects it.

Cultural fit (inference, no statistic): paper boats in monsoon rain ("kaagaz ki kashti") are a childhood memory across India.

## Pricing

Free. Reason: hackathon prototype, and billing traps are the top complaint in this market (`RESEARCH.md`).

## Alternatives and competitors

Scrolling; calling a friend; a paper diary; the Tele-MANAS app; ChatGPT or Gemini; Finch; How We Feel; Wysa; Amaha.

## The one main action

**Float tonight's worry:** check in, fold, float.

## The hackathon brief, mapped

| Brief item | In this product |
|---|---|
| Splash | A sheet of paper folds itself into a boat; Sola peeks over it |
| Onboarding with questions | 3 questions: what keeps you up, when nights get heavy, what usually helps |
| Sign up / log in; Google or Apple optional | Email and password, plus Google sign-in |
| Home: self-love level, XP, streak, "you showed up today", quick start | The river: "lighter" level from boats floated and kept, XP, nights you showed up (no streak loss), quick start: Fold, Check in, Breathe, Harbour |
| AI companion with a character; natural talk; understands mood; personal over time; chat history | Sola, the round orange character from v1, with a face; Talk mode; mood from the check-in and words; remembers what you kept (only with your consent); the logbook |
| AI wellness activities | Sola's fold questions and the one small step |
| Notifications and reminders | In Sola's voice, at the time you choose |
| Resources, therapist near you (optional) | Harbour: short guides, Get help now; "near you" stays out (UNKNOWN data source) |
| Calm, uncluttered, not AI-looking | A clean white real-app look (one blue, Sola, chunky buttons), one action per screen |
| React Native / Expo, Node.js, database; demo video and APK | See stack below |

## Stack

Expo SDK (latest stable; React Native 0.88+, New Architecture, Hermes), TypeScript strict, expo-router, Reanimated and Skia for paper and water. Node.js API (Fastify) with Postgres, Gemini from the API only.
Reused from v1 because they are proven and tested: email auth, the crisis pre-check, the AI client and streaming, and today's speed fixes. Everything the user sees is new.

## Risks

1. "Let it go" can feel like dismissing a real problem. Mitigation: the third fold asks what is in your hands; crisis language never becomes a boat.
2. The AI asks an intrusive or invented question. Mitigation: grounding rules and an eval set before the demo.
3. A digital release may not work like paper (see Proof). Mitigation: physical gesture, haptic, and measuring.
4. The metaphor may feel childish. Mitigation: adult copy and restrained art.
5. Water and paper animation on low-RAM phones. Mitigation: one Skia canvas, lite mode, measured budgets.
6. The test database is gone, so API tests cannot run until it is back.

## Unknowns (defaults I will use unless Ddk says otherwise)

1. Keep the name **Solace**? Default: yes (the brief's name).
2. Same GitHub repo, new branch? Default: yes; v1 stays on `app-build`.
3. Add Google sign-in? Default: yes.
4. Postgres or MongoDB? Default: Postgres (already built and tested).
5. What v2 is for, and by when: still open.

## Magic moment (step 4)

**You drag your folded worry into the river, feel it leave your thumb, and watch it drift away under Sola's light.**
Targets: Sola's first question appears at most 1.0 s after the check-in tap (p95, warm API); a new user's first boat floats within 90 s of opening Today; the drag and drift hold 60 fps on a mid-range Android phone. An automated test checks the first two before launch.


