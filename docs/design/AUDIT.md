# Solace v1 audit (release APK, Nov 15 2026)

Source: 30 phone screenshots from Ddk, dark appearance at 9:26 pm, in `design/screens/v1-final-2026-11-15/` (local only, gitignored: screen 11 shows a real email address).
Measured against: the Solace hackathon brief (task video and task document), `SOLACE_BUILD_SPEC.md`, `design/NOTES.md` and `~/.claude/taste.md`.

Speed and code findings are in `docs/design/PERF-AUDIT.md` (separate pass).

## What already works (keep)

1. **Today is the best screen.** The painted Fuji scene that follows the real clock is a made asset no other wellness app has. Sola glows in it. It passes the slop test ("could another company ship this exact thing?": no).
2. **Sola is a real character.** One face, one glow, the same on every screen. The brief asks for a mascot or character; this is one.
3. **Safety is handled with care.** Tele-MANAS 14416 is one tap away in Resources and Reflect results; "not a diagnosis" copy is warm, not legal.
4. **The loop exists:** mood before Breathe, mood after, "Nicely done" with before and after faces, +15 XP. The brief's core flow is all there.
5. **Copy is calm and specific** ("How are you arriving?", "Here, no rush", "Say it however it comes out. Sola listens first.").

## Problems, worst first

| # | Screen(s) | Problem | Why it matters |
|---|---|---|---|
| 1 | 09, 11-17, 22-25, 27-28, 30 | **The world ends at Today.** Every other screen sits on flat pure black (#000) like an Android settings page. Onboarding, chat and Reflect use a navy gradient instead. Two dark systems, and neither is the sky. | The brief's first word is "relaxing". The calm place lasts one screen. Judges watch a video: 80% of it is black settings pages. |
| 2 | 22-25, 27-28, 30 | **Breathe is the weakest screen.** A flat blue disc with a blur ring on black, a small grey count, "Round 1 of 4". No Sola, no place, no shape of the breath (you cannot see how long is left in this phase). | Breathing is one of the 4 features the brief names. It is the moment the app should feel most calming, and it looks like a placeholder. |
| 3 | 29, 21 | **Waiting is visible.** Sola's first chat line sits as faded ghost text; the Reflect result shows "Sola is thinking about what might help..." in an empty card. | Response time is part of the feel. A faded line reads as "disabled", not "Sola is talking". |
| 4 | 05, 03, 22, 27, 17 | **Disabled buttons look broken.** Dark navy fill with dark text (Create account, Continue, Save, Delete my account). Contrast is far below 3:1. | Users cannot tell "not yet" from "broken". Fails WCAG 1.4.11 for the control boundary. |
| 5 | 09, 14 | **The floating tab bar covers content.** It hides the bottom of the stats card (09) and the first Settings row (14). The spec says "the tab bar never overlaps content". | Looks unfinished on the most-visited tab. |
| 6 | 09, 14 | **You leads with zeros and a big calendar.** "0 day streak, 1 level, 0 XP" and a month grid fill the first view. A new user sees a report card of nothing. | Brief: "self-love level", "you showed up today". Progress should feel like a gift, not a score sheet. Streak guilt is a known complaint (see RESEARCH.md). |
| 7 | 26 | **The AI's best output is cut off.** Reflect's personal moves end in "..." ("Take two minutes of slow breath...", "Tell Sola what has been weighin..."). | The personal line is the product's difference; truncating it hides it. |
| 8 | 02 | **Splash is clipped.** Sola sits inside a hard-edged navy disc on black (the Android 12 splash icon mask), with "Solace" in a different font below. | First frame of the demo video. |
| 9 | 07, 08, 29 | **Sola tab is a plain chat app.** Big blue "New conversation" button, an empty card with a chat-bubble icon, then a standard message list. | Brief: "try to keep it not a chat interface... a bit conversational". This is the most generic part of the app. |
| 10 | 12 | **Reminder day chips are loud.** "Every day" plus 7 filled blue pills, twice. 16 filled pills on one screen. | Noise on a settings page; the eye has nowhere to rest. |
| 11 | 16 | **Resources is a text list.** Five identical book icons, two-line truncated subtitles, no picture. | Brief mentions stress relief resources and "therapist near you"; none of that has a face. |
| 12 | 03 vs 01, 04, 06 | **Onboarding step 3 drops Sola** and leaves the top half empty; Sola also jumps 60 px between steps 1 and 2 (MONDAY.md). Only one onboarding question is asked. | Brief: "think what questions you should ask in onboarding". |
| 13 | all | **Accent is stock iOS system blue** (#5CB8FF dark, #1E6EF4 light) next to a warm orange mascot. Blue buttons with black text. | Reads as a template; the warm character and the cold accent fight. |
| 14 | 22, 27 | **Mood faces are tiny line glyphs** in grey circles, the same on every screen; selection is the only feedback. | The mood tap is the most frequent action. It should feel good to do. |

## Gaps against the brief

| Brief item | Status in v1 |
|---|---|
| Splash, onboarding with questions | Splash clipped; onboarding asks 1 question (goal) |
| Sign up / log in; Google or Apple optional | Email and password only (Google left out on purpose in the spec) |
| Home like the reference: self-love level, XP, streak, "you showed up today", quick start (talk, check-in, breathe, resources) | Present, but level and XP live on You with zeros; Today shows a streak badge "0" |
| AI companion with a character, natural conversation, understands mood, personalised over time, chat history | Present; personalisation exists behind a toggle. Shown as a plain chat list |
| AI wellness activities from the AI side | Suggestion cards and Reflect moves (cut off) |
| Notifications and reminders | Present, with Sola's voice and a test button |
| Resources, therapist near you | 5 guides plus Get help now; no "near you" |
| Calm, uncluttered, not AI-generated look | Today yes; the other screens no (problem 1) |

## Not judged from stills

Motion, frame rate, start time and memory. See `PERF-AUDIT.md` and the phone measurements (phone was not connected on Nov 15).
