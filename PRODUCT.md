# Product

<!-- impeccable:product-schema 1 -->

Source: `DEFINE.md`, approved by Ddk on 2026-11-16 (a new product from scratch); `RESEARCH.md`; the Solace hackathon brief. Open items are marked.

## Platform

android

## Users

A young adult in India (18 to 30), student or in a first job, on a mid-range Android phone. Often stressed or low; afraid of being seen asking for help. Typical scene: 11:40 pm, two days before an exam or after a hard day at work; the same worry loops; about to scroll for an hour instead of sleeping.

Second audience: the hackathon judges, who decide from a 3 to 4 minute demo video and the APK.

## Product Purpose

Solace helps the user let go of a looping worry at night. In about 2 minutes the worry is named, shrunk to one line, set down, and one small step for tomorrow is chosen. Success: the user rates the worry lighter afterwards (target: median drop of 2 points on a 0 to 10 scale; not yet measured), Sola's first question appears at most 1.0 s after the check-in tap, and a new user's first boat floats within 90 s of opening Today.

## Positioning

The only companion that helps you let go instead of keeping you talking: Sola asks up to three gentle questions about your own words, each answer folds the paper, and you float the worry away as a paper boat. Winners are built on caring for a pet (Finch), logging (How We Feel, Daylio), content (Calm, Headspace) or open chat (Wysa, Ash); none is built on letting go.

## Operating Context

- Mostly at night, one-handed, tired, often in a shared room.
- The loop: check in ("How is the water tonight?") → fold (up to 3 questions) → float (drag the boat into the river) → one small step. Good moments are folded and kept in the harbour instead.
- Home is the river: tonight's water, floated boats downstream, kept boats in the harbour, nights the user showed up.
- Reminders in Sola's voice bring the user back; notifications deep-link to the right screen.
- The API runs on Render's free plan and sleeps after 15 minutes idle; the app wakes it on open and on resume.

## Capabilities and Constraints

- Screens: splash; onboarding (3 questions: what keeps you up, when nights get heavy, what usually helps); sign up and log in (email and password, Google sign-in, 18+ confirmation, AI notice); Today (the river); Check in; Fold; Float; Keep; Breathe (with the swell, 4 rounds); Talk (open conversation with Sola) and the logbook (past talks and boats); Harbour (short guides, Get help now); Reminders; Privacy and data; Appearance.
- Brief items that must stay visible: a self-love level ("lighter" level), XP, nights you showed up (no streak loss), "you showed up tonight", quick start (Fold, Check in, Breathe, Harbour).
- Stack: Expo SDK 58 / React Native 0.88 / expo-router / Reanimated 4 / Skia; Fastify + Drizzle + Postgres; Gemini from the API only. Reused from v1: email auth, the crisis pre-check, the AI client and streaming.
- Safety: every typed word passes the server-side crisis check; crisis language stops the fold (no boat, no "let it go") and shows Tele-MANAS 14416, 112 and "Keep talking with Sola"; never method details; "not a substitute for professional help" in the crisis flow, Harbour and settings.
- What you float leaves your view; a private log keeps it until you delete it. Personal memory is used only with the user's consent.
- Memory stays low (target under about 350 MB on a mid-range phone); lite mode below about 4 GB RAM; reduce-motion respected.
- Open: the purpose and deadline of v2; "therapist near you" (no data source).

## Brand Commitments

- Name: Solace (the brief's name). Companion: Sola, the round orange character from v1 (orange body, leaf, blush, glow), with a face. Ddk chose Sola over a new firefly on 2026-11-16.
- Core ritual words, used the same everywhere: Check in, Fold, Float, Keep, the river, the harbour, the logbook.
- Voice: sentence case, plain verbs, warm but adult; Sola reflects the user's own words, never generic motivation, never invents details, never quotes scores.

## Evidence on Hand

- Lab evidence for the mechanism (cited in `DEFINE.md`): Ramirez and Beilock, Science 2011; Briñol et al., Psychological Science 2013; Kanaya and Kawai, Scientific Reports 2024. Limit: paper, not phones; a digital release is untested.
- Market research with sources: `RESEARCH.md` and `docs/reports/`.
- No users, testimonials, ratings or retention data exist. Never fabricate any.

## Product Principles

1. Help the user put the worry down; never keep them talking for its own sake.
2. Every AI line is about what the user actually said; nothing invented.
3. The release is a real physical gesture, and its effect is measured.
4. Progress is a gift, never a debt: quiet water, not a broken streak.
5. Safety and honesty over engagement: free, disclosed AI, a human helpline one tap away.

## Accessibility & Inclusion

WCAG AA contrast; every gesture (drag to float) has a button alternative; reduce-motion respected; text scaling to 1.3x; 48 dp touch targets; Hindi and Tamil are future languages (type must support Devanagari and Tamil scripts).

