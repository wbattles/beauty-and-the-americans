# Beauty and the Americans

All 24 chapters are playable, from Narita to eight endings. The Gallery lists the endings found so far.

## Run locally

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. For a production preview run `npm run build` and `npm run preview`. Serve the contents of dist at a site's root over HTTP. All game assets are local.

For tests, install Chromium with `npx playwright install chromium`, build, then run `npm test`. Browser tests use the production preview on port 4173. Close any unrelated server on that port first.

## Play

Click or tap the scene, or press the right arrow. One press completes a partially revealed line. The next advances. Select replies by number, click, or Tab and Enter. Escape opens settings during play. Skip is available on previously read lines only.

Autosaves capture scene entries, responses, the ending and exits via Title. Use Save for an exact manual bookmark. Loading a slot replaces the autosave. Saves, read status, preferences and portrait unlocks use separate local storage keys on the current browser origin. Clearing site data removes them.

## Downloadable version

The game also runs as a desktop app through Electron. It shows the same build as the browser version.

- `npm run app` builds and opens it from the project folder.
- `npm run package` makes the files to hand out, in `release/`, for the system you are on. Add `-- --linux --win --x64` for both Linux and Windows. On a Mac it makes one `.dmg` for Apple Silicon and one for Intel. Build those on a Mac. They carry a free ad-hoc signature, which newer Macs need to open the app at all.
- `npm run check:app` starts the packaged Linux game (on a Mac, add the path to the program inside the `.app`), loads art and music, saves, restarts and looks for the save.

F11 toggles full screen. Saves live in the app’s own data folder, separate from the browser’s. Keep the game://app address and the product name, because changing either loses players’ saves. There is no paid developer certificate, so Windows and Mac warn on first launch. On a Mac, choose Open Anyway under System Settings, Privacy & Security. `release/` is not committed. The files are too large for git, so share them through itch.io or a GitHub release.

## Story map

| Scene | Decision or event | Result |
| --- | --- | --- |
| 01 Arrivals | window, then arrival = quiet / adventure / together | Will recalls it in 03 |
| 02 The rankings board | reply = apology / honest / restart | Akane recalls it in 06 |
| 03 Two new managers | volunteer | Fifth of five. Will remembers Dave’s response in 06 |
| 04 Meet the competition | tourist, portrait, then task = intro / tea / booth / walk / paper | Chooses the afternoon |
| 05 One afternoon | wording, shift, favor, guide or fiftieth | A line for the interview, Ken's question or Rina's favor |
| 06 The first result | Updated standings, callbacks and mic | Fourth for booth, fifth with progress otherwise |
| 07 Before nine | breakfast, pencil, thermos, gap or edition | One opening per afternoon, plus practice on rehearse |
| 08 Six nice pictures | picture | Akane turns down all six |
| 09 Sound check | opening | Dave’s introduction. Akane picks her portrait |
| 10 Live at ten | slip | The full answer about winning |
| 11 Eight seconds | visitors, then clip | Akane sees the clip and decides who answers |
| 12 Stand there | signal | Earlier answers return |
| 13 Rule Eleven | hearing | One warning on file |
| 14 All of it, please | answer | Akane corrects the clip herself |
| 15 Five messages | message | Dave answers one of the five |

Scenes 16 to 72 are listed by chapter in [writing/chapters/INDEX.md](writing/chapters/INDEX.md), with every decision in its sheet.

Answers add hidden bond points toward the five candidates, each a romantic route. At the fireworks in Chapter 13 Dave picks one of the women who ask for his help. If they are close enough by the final, she wins and they end up together. Two warned choices end the campaign early and another sends Dave home. Finished chapters offer the next one. Replay restarts the current chapter with its earlier answers.

Edit numbered files under src/story. Each dialogue line begins with a permanent numeric ID unique within its scene. Keep IDs when moving lines. Use an optional [option] condition, or [one&two] when a line needs both, then speaker|text or plain Dave narration. A line containing !board renders current standings. A line reading !end and an ending name closes the game. Directives beginning with @ select background, portrait (or -) and optional expression. @board Photos all, or Photos and a first name, shows the contestants’ photographs. A saved game resting on a deleted line reopens at the start of its scene. A ?decision follows the prompt and +option lines provide choices. Option IDs are globally unique. Maintain compatibility or migrate the save schema and key namespace before breaking existing IDs. Scoring and transitions live in src/engine/game.ts.

## Art and release checks

The source DOCX is unchanged. Its word/media references, listed by the following character entry in document order, are image3.jpg (Akane), image1.jpg (Emiko), image2.png (Yumi), image4.png (Hikari) and image5.png (Rina). Rights are unverified. None are bundled. ImageGen supplied the demo art including a separate Will design. Sound supplied airport ambience, a page sound and an instrumental campus theme with a comic passage. The other music was written for the game and rendered with the GeneralUser GS soundfont, whose license allows use in released music. Its author notes that the origin of some samples is not fully documented. Font and package notices are in public/licenses.txt.

A complete run is about 45,000 words, or roughly five hours at 150 words per minute before pauses. Chapter 1 is about 3,650–4,000 words, Chapter 2 about 2,000–2,600 and most later chapters 450–900. Before public release, time a first-time reader, verify asset permissions, and check audio balance and layout on physical phones. Ask the reader what made Dave stay, where Akane placed and which decisions changed the evening.

## Portraits and audio

Gallery previews the everyday expressions of six characters (eight each, and an angry one for Akane), plus their festival, beach and final outfits once the player has reached those scenes. It also shows the pageant chair, Ken and the producer. Mrs. Ito unlocks after 65-025. Endings the player has reached show their picture. The five afternoon memories still unlock separately. Story cues use neutral, talking, happy, thinking, skeptical, surprised, determined or shy. Portraits are transparent 860 × 941 WebP images. Locations and story pictures are 1672 × 941. The board photographs are 900 × 1125. See [writing/ART_NEEDED.md](writing/ART_NEEDED.md). The player preloads upcoming art in small batches.

Ten pieces of background audio play by place, set by `music` in src/engine/game.ts. A ~ line in a script file overrides the place. Changing piece cross-fades, and so does changing background. The campus theme repeats every 48 seconds. originals/score.mjs writes the eight other pieces and lists how to run it. Each music file includes 480 ms of extra music on either side to keep encoder boundaries out of the loop. Keep these margins and the Web Audio loop points in src/ui/audio.ts in sync when replacing the track. The airport ambience blends its last second with the first.

## Continuing the story

Follow [AGENTS.md](AGENTS.md) and the [writers’ room guide](writing/README.md). [Current progress](writing/CURRENT_PROGRESS.md) is the entry point after a session reset. Run `npm run writing:brief -- 15 route=helpyumi` for one chapter on one path. The generated decision ledger and evidence excerpts are checked by `npm run writing:check`. Planning files do not change saved runs or ship in the browser.
