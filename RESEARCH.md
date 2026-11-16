# Solace research (product flow steps 1 and 2)

Time-boxed to one session on 2026-11-15. Full report with every source: [`docs/reports/Wellness companion app market.md`](docs/reports/Wellness%20companion%20app%20market.md). Raw notes: `docs/research_notes/Wellness companion app market/`. Every figure below comes from that report, with its source and date there. Anything without a source is UNKNOWN.

## Step 1: the market

**Who buys:** adults who want to feel calmer, sleep better or understand their moods, mostly on phones. In India, Android holds about 92.9% of mobile share (StatCounter, June 2026).

**Who wins, and why** (US App Store, read 2026-11-15):

| App | Rating | What it sells | Why it wins (inference unless sourced) |
|---|---|---|---|
| Calm | 4.8 from 2M | Sleep and meditation content, about $69.99 a year | Brand and a huge content library; real nature photography as the ground |
| Headspace (+ Ebb AI) | 4.8 from 974K | Meditation content, $69.99 a year; Ebb AI companion for 18+ | Brand, one warm character face, guided programmes |
| Finch | 4.9 from 776K | Self-care pet; free, Plus $5.99 to $69.99 | Care for a pet turns self-care into a game; tiny daily actions |
| Daylio | 4.8 from 63K | Two-tap mood and activity log, about $35.99 a year | Lowest effort in the field |
| How We Feel | 4.9 from 30K | Free, nonprofit, Yale mood-meter check-in | Fast check-in with a rich word grid; no paywall; privacy promise |
| Wysa | UNKNOWN (India: 4.8 from 2.2K) | AI chat + human coaches; India INR 599 a month, INR 3,749 a year | First mover in AI wellness chat; Hindi app |
| Ash, Rosebud | UNKNOWN | AI therapy-style chat; AI journal | New; thin public data |
| Woebot | closed its consumer app 2025-06-30 | - | Regulatory cost of clinical AI claims |

**What users praise:** a small warm character ("a little friend"), quick check-ins (about two minutes), the option to go deeper or stop, no judgment, concrete coping steps.

**What users complain about:** billing traps and paywalls (strongest theme), hollow or generic AI replies ("cookie cutter"; "I'm here for you" feels false), AI that invents or forgets life events, streak and alert guilt, privacy fear.

**Evidence on AI chat:** effect sizes shrink as trials get stricter (Therabot d about 0.85, unverified; 14-RCT generative-chatbot pool 0.30; UK real-world Wysa trial found no depression benefit, March 2026). Documented failures: unsafe crisis replies, sycophancy, teen-harm lawsuits (2025 to 2026). Illinois and Nevada ban AI therapy (2025).

**Engagement cliff:** median 30-day retention of Android mental-health apps was 3.3% in a 2019 study; breathing-only apps 0.0% (old data, from a search summary).

**India:** NMHS 2015-16 found 10.6% of adults affected, treatment gap 28 to 83%; about 0.75 psychiatrists per 100,000. Fear of judgment keeps students from counsellors (2025 private survey). Tele-MANAS 14416 is free and 24/7 (47.75 lakh calls by Oct 2026). DPDP Rules main duties start 13 May 2027.

## Step 2: the winning ideas

| Idea that already works | Who proves it | Why it works |
|---|---|---|
| A warm character you care for | Finch, Headspace's face | Emotion attaches to a friend, not to a feature list |
| A check-in that costs seconds | Daylio, How We Feel | The daily action is cheap enough to repeat |
| Words for feelings, not only faces | How We Feel | Naming a feeling is itself the help |
| A place you go to (scene, sky, nature) | Calm, Apple Weather's live sky | The screen itself lowers the pulse |
| Free and honest | How We Feel, Finch's free tier | Billing tricks are the top complaint |
| AI as bounded, optional depth | Rosebud follow-ups (praised); hollow chat (criticised) | AI helps when it reflects your own words and stops when you want |

**The one idea to build on (one sentence):**
A young adult in India who feels stressed or low, and fears being seen asking for help, gets a small warm companion that turns a two-minute private check-in into a daily habit, answers with a line about what they actually said, and hands them to Tele-MANAS (14416) when it matters.

## Step 2, revised on 2026-11-16: the idea for a new product

Ddk asked for a new product from scratch. The market above still holds; the idea to build on changes to one that no winner owns:

**A young adult in India whose worries loop at night gets a ritual that helps them let go: three gentle questions from a firefly, then the worry is folded into a paper boat and floated away.**

Why it can work (lab evidence, details and limits in `DEFINE.md`): writing worries down before an exam helped anxious students (Ramirez and Beilock, *Science*, 2011); physically throwing away written thoughts reduced their use (Briñol et al., *Psychological Science*, 2013); binning or shredding a written angry thought brought anger back to baseline (Kanaya and Kawai, *Scientific Reports*, 2024). No winner from step 1 is built on letting go: they are built on caring (Finch), logging (How We Feel, Daylio), content (Calm, Headspace) or open chat (Wysa, Ash).

## Open questions (UNKNOWN)

Retention for every leader; chat versus tap preference; Indian willingness to pay; whether DPDP treats mental-health data as a special class; Tele-MANAS deep-link support; language preference data. Full list in the report.
