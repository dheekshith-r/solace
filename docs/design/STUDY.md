# Mobile app study (2026-11-16)

Why: Ddk judged the first fold-and-float boards as AI slop ("would you use an app like that?"). They were drawn without a real-app study. This study looks at 28 real, human-made iPhone apps first.

Method: the public App Store listing of each app (iTunes Search API), every iPhone screenshot at 600x1300, laid side by side and captured with the design-proof-kit browser (script: scratchpad `appstore-study.js`). 230 screenshots, local only in `design/web-refs/apps/` (gitignored, never published). Ratings and counts are from the listing on 2026-11-16 (US store). Store screenshots are marketing frames around real UI: they show the real screens, plus the store headline.

## The 28 apps

| App (rating, count) | 3 visible details | Principle |
|---|---|---|
| Finch (4.95, 776K) | Full illustrated scenes by a real illustrator (forest, city, confetti); white rounded cards with check circles under the scene; "30 DAY STREAK" as a giant numeral inside a drawn sun | The character and its world carry the emotion; the UI below stays plain and white |
| How We Feel (4.87, 30K) | Black ground with a serif display; a field of coloured emotion circles with words; journal entries as full-bleed photo cards with the feeling word in a coloured italic serif | Feelings get a vocabulary and a colour each; entries look like keepsakes |
| Daylio (4.77, 62K) | Five mood faces in five solid colours; a grid of activity icons in circles; "Year in Pixels" of 365 coloured dots | The check-in is two taps and every tap becomes data you can see |
| Stoic (4.82, 36K) | Pure black and white; bold lowercase titles ("good morning."); a 3-card grid with black stamp-like illustrations; a breathing ring labelled INHALE | One strong typographic voice and one illustration style can be the whole brand |
| Rosebud (4.88, 3.4K) | Purple-to-pink dusk gradient frames; white sheets with the AI's lines in blue; weekly insight cards | The category default for AI journals (gradient + blue text): avoid |
| Ash (4.78, 6.5K) | Warm neutral grounds (sand, lilac, off-white); a giant serif logotype; one-line pen drawings with character (a scribble head on walking legs); a weekly letter signed "-Ash" | A hand-drawn line and plain words make an AI feel human; the AI writes letters, not chat bubbles |
| Wysa (4.85, 24K) | Teal penguin character, soft 3D-ish; navy gradient chat; "Crisis Help" pill always in the top bar | A friendly character plus a visible safety exit |
| Headspace (4.84, 974K) | Saturated orange and yellow; a sun with a closed-eye smile; every content card has its own flat illustration; a "Start your day" timeline | One simple face in one warm colour is a brand; every card earns its own picture |
| Calm (4.77, 2M) | Real nature photography under every screen; white type on sky; content as large photo cards | The background is a real place |
| Balance (4.88, 121K) | White with one teal; single-line figure drawings with teal fills; a breathing blob; skill levels as thin bars | One accent colour and one drawing style, used everywhere, reads as designed |
| Endel (4.64, 34K) | Black; fine generative line art (circles, waves, planets); huge numerals ("7x", "71%") | Code-made art can be premium when it is precise, fine and consistent |
| Breathwrk (4.75, 18K) | Dark grey gradients; real photos of instructors; "96 out of 100" breath score as a big numeral in a ring | Big numbers, few words |
| Open (4.87, 18K) | Black with warm motion-blurred photography; tiny tracked captions; abstract 3D objects | Luxury through restraint and one rich image |
| Waking Up (4.92, 43K) | Sky-and-cloud backgrounds; navy panels; painted portraits of teachers; colourful abstract heads | Commissioned art gives each item a face |
| Bearable (4.77, 6.7K) | Blue-purple gradient; dense chips and numbers; correlations "+15%" | Dense data UI: useful, not calm; avoid for us |
| Gentler Streak (4.71, 8.9K; Apple Design Award) | Orange accent; a lively hand-drawn character (an orange blob) running across data; headline with the key words in orange | A character inside the data makes numbers kind |
| Bears Gratitude (4.85, 870; Apple Design Award) | One pastel ground per screen; hand-drawn bears; stickers as rewards; underlined handwritten-style keywords | Delight comes from small rewards drawn by hand |
| Day One (4.83, 119K) | Native iOS patterns; journal colour headers; photos, maps and calendar grids full of real life | Real content fills the screen; chrome stays native |
| Reflectly (4.57, 82K) | Purple gradient with a robot mascot; mountain photos with quotes | The 2018 AI-app look: avoid |
| Mindsera (4.78, 286) | Blue and black; AI art per entry; emotion bars | Standard, forgettable |
| Oak (4.84, 32K) | Watercolour landscapes as card art; muted sage, plum, sky and sand grounds; an ink-drawn crane as a badge | Painted art in muted colours is calm and expensive-looking |
| Medito (4.90, 4.3K) | Pink ground, heavy rounded display; gouache illustrations rich in texture and colour; dark lists | Texture-rich illustration is the warmth |
| (Not Boring) Weather (4.75, 19K; Apple Design Award) | One sculptural 3D object per screen (clay clouds, red sun); huge condensed numerals; mono data rows | One bold made object per screen beats many small decorations |
| Opal (4.72, 92K; Apple Design Award 2025) | Icy blue gradients; 3D gem and rock renders; glass panels; "1h 23m" as the hero | A precious object stands for the user's progress |
| Flighty (4.85, 163K; Apple Design Award) | Dense, precise live data; maps; Live Activities | Precision is a design language |
| Things 3 (4.82, 28K) | White, native lists; one colour icon per area; a big + button at the thumb | The list is the hero; marks only for exceptions |
| Duolingo (4.72, 5.6M) | Bold flat characters with strong expressions; a chunky progress bar; "3 day streak" with the owl | A character reacting to the user is the reward |
| Structured (4.79, 169K) | Soft pink; a vertical timeline of coloured pills with icons; light-plus-bold lowercase headlines | A day is a timeline you can see |

## Why our first boards failed (measured against these 28)

| Our board | What the real apps do | Gap |
|---|---|---|
| Paper boats made of 5 flat triangles, no shading, no texture | Finch, Medito, Oak, Ash, Headspace: art by a skilled hand, with texture or a confident line | No made asset; programmer art |
| Jugnu as a glowing dot with two ellipse wings | Finch, Duolingo, Headspace, Gentler, Wysa: a character with a face, poses and reactions | No character |
| All 9 boards on near-black navy or charcoal | 21 of 28 apps lead with light or saturated colour; black is used for sleep modes or with rich photography (Open, How We Feel) | Gloomy, not "relaxing, welcoming" (the brief's words) |
| Home = a title, a thin bar, a dark river strip, 4 buttons; half the screen empty | Headspace, Finch, Stoic, Balance, Day One homes are full: greeting, today's card with art, progress, a list of next things, a tab bar | Unfinished-looking density |
| No tab bar or native structure on the home | 26 of 28 show a tab bar or a native nav bar | Does not read as an installed app |
| Celebration absent | Finch, Duolingo, Gentler, Breathwrk: a giant numeral with the character | The brief's streak/XP have no moment |
| Never rendered or compared before showing | The to-do method: proof kit, side by side with 3 references | Process failure |

## Rules for the redo (all directions follow them)

1. **One made art system, done with care.** Pick a style that code can draw at a pro level and draw it properly: flat geometric characters with real expressions (Headspace, Gentler), or fine generative line art (Endel), or a confident single line with seeded wobble (Ash). Textured fills (grain) where Medito and Oak use paint. Never bare polygons.
2. **Jugnu is a real character made of light, not a face** (as `DEFINE.md` says). A face drawn in code was tried on 2026-11-16 and read as clip-art next to Finch and Duolingo. Light is where code is strong (Opal, Endel): Jugnu gets at least 6 distinct light behaviours (listening flicker, thinking dim, folding trail, cheering burst, sleepy ember, worried waver) and reacts to every tap.
2b. **The paper boat is the made object**, rendered in real 3D (folded planes, paper texture, ruled lines, soft shadow), one per screen at hero scale, as Opal's gem and (Not Boring)'s sun do. First render: `design/v2-proto/boat-3d.html`.
3. **Welcoming by default:** a light or saturated ground for the app; night is a mode (after 9 pm or by choice), not the only look.
4. **Full, native homes:** greeting, tonight's ritual card with art, progress with a drawn visual, the next few things, a tab bar with icons. At 390x844 the first view has no empty quarter.
5. **Celebrate:** floating a boat and the nightly count get a moment with Jugnu and a big numeral.
6. **Type:** one display face with character plus one workhorse sans; titles 28 to 34 pt, body 16 to 17 pt, captions 12 to 13 pt; never more than 2 families.
7. **Prove it before showing:** every board is rendered at 390x844, put next to 3 of these screenshots at the same width with `sheet.js`, squint-tested, and fixed until it holds up.
