# Solace: DEFINE (product flow step 3)

Status: **approved by Ddk on 2026-11-16, and back in force the same day.** Ddk set aside the fold-and-float idea (archived in `docs/archive/`): "my past design was good, make slight change to that". v2 is a calm polish of v1 with slight changes only. Written from `RESEARCH.md`, `SOLACE_BUILD_SPEC.md`, the hackathon brief and the v1 audit (`docs/design/AUDIT.md`). Gaps are marked UNKNOWN.

## Customer

A young adult in India (18 to 30), student or in a first job, on a mid-range Android phone. Often stressed or low; does not want to be seen asking for help.

**Scene:** 11 pm, in a hostel room or at home after a long day. Cannot switch off. Phone in hand, about to scroll. Does not want "therapy" or a long form; wants to feel a little lighter before sleep.

## Pain

- Today they scroll, or use nothing. A therapist costs INR 800 to 3,500 a session and carries stigma; many do not know where to go.
- Meditation apps feel like homework or hit a paywall. AI chat apps feel hollow or generic, and some invent things.
- Streak apps make a missed day feel like failure.

## Outcome

In under 2 minutes the user has named how they feel, got one small step that fits what they said, done it, and feels a little calmer.
Number: the app's own before and after mood rating after a Breathe session. Target improvement rate: UNKNOWN until measured on real users (v1 has no user data).

## Mechanism

1. **One tap on Today:** pick a mood face (and, new in v2, one feeling word).
2. **Sola answers in the scene** with one grounded line about that tap and recent check-ins, plus one suggestion (Breathe, Reflect or Talk). The line never invents details and never quotes scores.
3. **The activity happens in the same world** (Breathe by the lake, Reflect under the sky), then a quick after-mood.
4. **Each check-in adds a star to your sky**, so history is a picture you fill, not a streak you lose.
5. **Safety:** every typed word passes a server-side crisis check; crisis language opens a warm Tele-MANAS 14416 card. AI is disclosed at sign-up.

## Difference (kill gate)

Against the winners from step 2:

| Winner | What it does | What only Solace does |
|---|---|---|
| Finch | Pet care with canned lines; cartoon scenes | Sola answers with a line about **what you just told it** (grounded AI), not canned text |
| How We Feel | Fast word-grid check-in; no character, no AI | A character and a next step after the check-in, in the same tap |
| Calm, Headspace | Content libraries, static photos, paywall | A **living scene of your real sky right now** (time of day, sun and moon on the real clock), free |
| Wysa, Ash | Chat-first AI, therapy flavour, paywall (Wysa) | Tap-first; AI is optional depth, never a therapist; India crisis hand-off built in |

**Difference in one line:** the only free companion where a warm character answers your own one-tap check-in with a grounded line, inside a living scene of your real sky, with India's helpline one tap away.
**Kill gate:** passed, with one weakness: the difference depends on the scene and Sola reaching every screen. In v1 they stop at Today (audit problem 1). v2 must fix that, or the difference shrinks to "Today only".

## Proof

- No user proof yet. No real users, quotes or retention data exist. UNKNOWN.
- What exists (maker-side, not user proof): a working release APK (Nov 9); a demo video (Nov 9); two full phone runs on a real release build (Nov 7); Sola's replies checked by hand against 12 test messages.
- Proof to collect in step 7: the 5-second stranger test, before and after mood data, 7-day return.

## Pricing

Free. Reason: it is a hackathon prototype, and billing traps are the top complaint in the market. Costs stay on free tiers (Gemini free tier, Render free, Supabase free).
After the prototype: UNKNOWN (Ddk to decide). Research ceiling for an AI tier in India: at or below Wysa's INR 3,749 a year.

## Alternatives and competitors

Doing nothing or scrolling; Tele-MANAS app (Asmi chatbot); ChatGPT or Gemini directly; Finch; How We Feel; Daylio; Calm; Headspace; Wysa; Amaha.

## The one main action

**The mood tap on Today.** Everything else is reached from Sola's answer to it.

## Must keep from the hackathon brief

Splash; onboarding with questions; sign up and log in; home with self-love level, XP, streak, "you showed up today" and quick start (talk, check-in, breathe, resources); AI companion with character, mood understanding, personalisation over time and chat history; AI wellness activities; notifications and reminders; resources (therapist-near-you optional); calm, uncluttered, not AI-generated look; React Native / Expo + Node.js + database; demo video and APK.

## Risks

1. AI says something wrong in a crisis (mitigation: server pre-check, fixed helpline card, no method details).
2. Hollow or invented AI lines (mitigation: grounding rules, eval set; one invented detail was found on Nov 7).
3. Slow first reply: Render free sleeps after 15 minutes; Gemini free-tier quota and 503s.
4. Memory on low-RAM phones: Today uses about 366 MB (target 350 MB).
5. Legal: must stay "wellness and self-care", not therapy. DPDP duties from 13 May 2027.
6. The hackathon deadline (Nov 10, 12 pm IST) has passed.

## Unknowns (Ddk to answer)

1. **What is v2 for, and by when?** (Final-stage demo after a shortlist, portfolio, or a public Play Store release.) This sets the scope.
2. Add Google sign-in? (The brief calls it optional "to test your skillset".)
3. Languages beyond English (Hindi, Hinglish, Tamil)?
4. Real user data for the outcome number.

## Magic moment (step 4, proposed with this file)

**You tap how you feel, and Sola, glowing in your own sky, answers right away with a line about what you just told it and one small thing to try.**
Target: mood tap to Sola's line on screen in **at most 1.0 s** (p95, warm API, mid-range Android release build); first check-in possible **within 10 s** of opening the app. An automated test checks both before launch.

