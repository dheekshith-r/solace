# Product

<!-- impeccable:product-schema 1 -->

> **Superseded on 2026-11-16.** Ddk asked for a new product from scratch. This file still describes v1 and will be rewritten from the new `DEFINE.md` once Ddk approves it.

Source: `DEFINE.md`, approved by Ddk on 2026-11-16; `SOLACE_BUILD_SPEC.md`; the Solace hackathon brief. No fact here is new; open items are marked.

## Platform

android

## Users

A young adult in India (18 to 30), student or in a first job, on a mid-range Android phone. Often stressed or low; does not want to be seen asking for help. Typical scene: 11 pm, hostel room or home, cannot switch off, about to scroll; wants to feel a little lighter before sleep, not to start "therapy" or fill a form.

Second audience: the hackathon judges, who decide from a 3 to 4 minute demo video and the APK.

## Product Purpose

Solace is an AI wellness companion. In under 2 minutes the user names how they feel, gets one small step that fits what they said, does it, and feels a little calmer. Success: the first check-in happens within 10 s of opening the app, and Sola's line answers the mood tap within 1.0 s (p95, warm API, mid-range Android release build).

## Positioning

The only free companion where a warm character (Sola) answers your own one-tap check-in with a grounded line about what you told it, inside a living scene of your real sky right now, with India's Tele-MANAS helpline (14416) one tap away. Tap-first; AI is optional depth, never a therapist.

## Operating Context

- Used at night more than by day; one hand; often tired.
- Daily loop: mood tap on Today, Sola's line and suggestion, an activity (Breathe, Reflect, talk to Sola), an after-mood.
- Reminders in Sola's voice bring the user back; notifications deep-link to the right screen.
- The API sleeps on Render's free plan after 15 minutes idle; the first request can be slow.

## Capabilities and Constraints

- Screens: splash; onboarding (what Solace is, meet Sola, pick a goal, reminder times); sign up and log in (email and password, 18+ confirmation, Gemini notice); Today (locked as the main page); Sola (personal line, conversation history, conversation); You (progress, mood trend, streak, level, XP, settings); Breathe (Calm 4-4-6, Box 4-4-4-4, Sleep 4-7-8; 4 rounds; before and after mood); Reflect (Mood, Anxiety relief, Self-talk; 4 questions each; results with moves); Resources (5 guides, Get help now); Reminders; Privacy and data; Appearance (Sky, Follow system, Always light, Always dark).
- Stack: Expo SDK 58 / React Native 0.88 / expo-router / Reanimated / Skia; Fastify + Drizzle + Postgres (Supabase); Gemini from the API only.
- Terminology: "mood check-in" is the quick tap on Today; "Reflect" is the hub of three check-ins. They are "friendly check-ins, not diagnoses".
- Today is locked as the main page: no new features or clutter on it.
- Safety: server-side crisis pre-check on all typed text; Tele-MANAS 14416 card; never method details; "Not a substitute for professional help" in crisis flow, resources and settings.
- Personal history is used only when the personalize toggle is on.
- Memory stays low (target under about 350 MB); APK size may grow to about 120 MB for visible quality.
- Open: the purpose and deadline of v2 (UNKNOWN); Google sign-in (UNKNOWN); languages beyond English (UNKNOWN).

## Brand Commitments

- Name: Solace. Companion: Sola, a round glowing orange character with blush; the signature element.
- The painted Today scene (Mt Fuji, sakura branches, stream, sun and moon on the real clock) is the existing made asset and stays.
- Voice: sentence case, plain verbs, warm but not syrupy; Sola reflects what the user said, never generic motivation, never preachy.
- Owner-pinned in the project rules: the Apple HIG palette is locked; new colours need Ddk's approval first.

## Evidence on Hand

- A working release APK (Nov 9) and a demo video (`C:\Users\dheek\Desktop\video\solace\`, local).
- Two full phone runs on a release build (Nov 7) with screenshots in `apps/mobile/.maestro/out/` (local only).
- Ddk's 30 screenshots of the latest build (`design/screens/v1-final-2026-11-15/`, local only).
- No users, testimonials, ratings or retention data exist. Never fabricate any.

## Product Principles

1. One tap first; depth is optional and can stop at any time.
2. Sola answers what the user actually said; nothing invented, nothing generic.
3. The calm place is the product: the sky and Sola reach every screen.
4. Progress is a gift, never a debt: no streak guilt.
5. Safety and honesty over engagement: free, disclosed AI, a human helpline one tap away.

## Accessibility & Inclusion

WCAG AA contrast; reduce-motion respected; lite mode for phones under about 4 GB RAM; text scaling to 1.3x tested; 48 dp touch targets on Android.
