# Art needed

All 95 WebP files are in `public/assets/`. The seven priority 1 backgrounds are live. The other 88 files are ready for integration. See the [generation record](ART_PROMPTS.md) for prompts and project references.

The whole script is written, so every item here is used in the story.

## Match what is already there

Look at these before drawing anything.

| Reference | Use it for |
| --- | --- |
| `public/assets/title.webp` | Overall finish, light, Akane’s cardigan and bag |
| `public/assets/board.webp`, `court.webp` | The campus. Red brick, white stone trim, clock tower, black iron lamps, cherry trees |
| `public/assets/club.webp`, `evening.webp` | The clubroom, room 204. The same room at two times of day |
| `public/assets/tea.webp` | Interiors, wood and paper screens |
| `public/assets/<Name>-neutral.webp` | Each character’s face, hair and proportions |

The style is polished modern anime. Clean dark line, soft cel shading with painted light, saturated color. Everybody in the cast is an adult university student and should look it. Outfits are ordinary clothes, never revealing.

## Technical rules

| | Backgrounds and story pictures | Portraits |
| --- | --- | --- |
| Size | 1672 × 941 | 860 × 941 |
| Format | WebP, sRGB, no transparency | WebP, transparent background, clean edges |
| File size | Under about 900 KB | Under about 350 KB |
| Location | `public/assets/` | `public/assets/` |

- **Text box** — It covers roughly the bottom third. Keep anything important above it.
- **Center** — A character portrait stands in front of the middle. Keep the center simple and put detail to the sides.
- **Phones** — Upright phones show only a tall slice from the middle of the picture. The place must still be recognizable from the central third.
- **No people** in backgrounds, no logos, no watermarks. Avoid readable text, since it often comes out as nonsense. Signs can be blurred or blank.
- **Rights** — Record the tool or artist and the license for each file in the last table here. Do not use the pictures inside the source DOCX. Their rights are unverified.

## Priority 1 · Backgrounds

These seven backgrounds replaced the stand-ins listed below.

| File | Place | What it needs | First used | Former stand-in |
| --- | --- | --- | --- | --- |
| `night.webp` | The station path at night | The narrow path running downhill behind the library. Tall lamps, **all switched off**. Lit train windows small at the bottom of the hill. Moonlight. Bushes close on both sides and a shallow ditch along one edge. Uneasy, not horror. It has to be plain why people want lights here | Chapter 5 | `board` |
| `dark.webp` | The clubroom in a blackout | Exactly the room in `club.webp`, same angle and furniture, with no power. Cold blue light from the windows and one warm pool from a flashlight standing on the table | Chapter 9 | `evening` |
| `festival.webp` | The courtyard at the spring festival | The place in `court.webp` with stalls down both sides, strings of paper lanterns and bunting. Early evening, lanterns just lit | Chapter 6 | `court` |
| `fireworks.webp` | The courtyard during fireworks | The same courtyard at night with stalls dark and two or three large bursts in the upper third. Colored light on the brick. The bursts must clear the header strip along the top | Chapter 13 | `court` |
| `beach.webp` | A beach in early May | Bright, windy and clearly **too cold to swim**. Empty sand, one leaning umbrella, a blue tarp, a watermelon. Low green hills on either side | Chapter 12 | `court` |
| `train.webp` | Inside the last local train | Empty car at night. Long bench seat, hanging straps, dark windows with a few passing lights. Warm and quiet | Chapter 10 | `evening` |
| `stage.webp` | Main hall, the final | The stage seen from the wings or front rows. Red curtain, footlights, a microphone on a stand, an orange extension cord along the floor, a small gold crown on a cushion. A slightly homemade school-hall grandeur | Chapter 22 | `club` |

## Priority 2 · One more background and three small characters

| File | What it needs |
| --- | --- |
| `library.webp` | The library desk upstairs at closing time. Lamp, sign-out ledger, rubber stamp, window looking down the hill. Akane’s own place, used in her route |
| `Chair-neutral`, `Chair-skeptical`, `Chair-shy` | The pageant committee chair. A woman in her early twenties. Severe, tidy, tired, secretly sentimental. Red committee armband. Ink on her fingers matters to the plot |
| `Ken-neutral`, `Ken-happy` | A lanky commuter student with a bicycle helmet. Earnest and polite |
| `Producer-neutral`, `Producer-skeptical` | The student radio producer. A woman, headphones around her neck, a stopwatch in each hand |

These characters speak without a portrait today. Same rules and bust framing as the main cast.

## Priority 3 · Special outfits

Same person, same framing and scale as the existing portraits, so they can swap in place. Name them `<Name>-<outfit>-<expression>.webp`, for example `Akane-festival-happy.webp`. For each outfit make four expressions, which are neutral, happy, surprised and shy.

| Outfit | Who | Notes |
| --- | --- | --- |
| `festival` | All five women and Will | Cotton yukata. Akane cream with red. Yumi sage. Rina pink. Emiko yellow. Hikari navy, worn very correctly. Will’s is blue and tied wrong |
| `beach` | All five women and Will | Cold-weather beach clothes, so windbreakers, sweaters, scarves and sun hats. No swimwear. Will alone is dressed for August, in a loud short-sleeved shirt |
| `final` | All five women and Will | Formal, floor length and modest. Akane dark red with her crooked red ribbon. Yumi pale green. Rina shell pink with cheap canvas shoes. Emiko yellow. Hikari midnight blue, with an open back we never see. Will in a suit |

That is 24 of each. Do `final` first if time is short.

## Priority 4 · Story pictures

One full-screen picture for the big moment of each route. Dave is off camera for the whole game, so show his view. A hand or sleeve at the edge is allowed. He owns a green corduroy jacket with suede elbows. Leave the bottom third quiet.

| File | Moment |
| --- | --- |
| `cg-akane.webp` | On the station path under the ninth lamp, lit, with a train passing below. She is laughing and has her crown in her bag |
| `cg-yumi.webp` | Early morning on the front steps. A grilled fish between two plates, the crown nowhere in sight, Yumi in her nursing uniform, tired and happy |
| `cg-rina.webp` | In an ordinary line that goes around a corner, delighted, with a gray rabbit asleep in her handbag |
| `cg-emiko.webp` | Under the sign on the station steps at dusk, a pair of spare shoes set side by side on the bottom step, her umbrella folded |
| `cg-hikari.webp` | In light rain under a roof edge, leaning in close over an open book with full margins, red pencil behind her ear |
| `cg-will.webp` | Will on the front steps at night with a bag of croquettes, moving over to make room. The lamps are lit down the hill behind him |
| `cg-hats.webp` | Everybody at the fireworks in terrible animal hats. Akane a carp, Rina an octopus, Hikari a rabbit, Emiko three at once, Yumi a baby’s bonnet, Will a mushroom. Leave a gap in the middle for Dave |
| `cg-angrychan.webp` | The cartoon itself, drawn in a cheap sticker style. Red ribbon, huge eyebrows, a fire extinguisher, smoke from the ears |

## App icon

`build/icon.png` in the project root, 1024 × 1024 PNG. The packager finds it by that name. It has to read at 16 pixels, so use one bold shape, such as the slightly crushed gold paper crown with Akane’s red ribbon. No lettering.

## Props that must stay consistent

Akane’s red ribbon and purple marker. Dave’s small green notebook. Yumi’s thermos. Rina’s pearl earrings. Emiko’s closed umbrella. Hikari’s pencil. Will’s cardboard map tube. Small gold paper crowns, slightly crushed.

## Installing a file

1. **Backgrounds in priority 1** — Save the file in `public/assets/`, then delete its line from `standins` in `src/engine/game.ts`. Nothing else changes.
2. **Everything else** — Save the file and note it below. The game does not read the priority 2 to 4 files yet. A story or code session will connect them once they exist.
3. Run `npm run build && npm test`, then look at it on a phone-sized and a desktop-sized window.

| File | Made by | License or source | Installed |
| --- | --- | --- | --- |
| `night.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `dark.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `festival.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `fireworks.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `beach.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `train.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `stage.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | In game |
| `library.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Chair-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Ken-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Producer-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Chair-skeptical.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Chair-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Ken-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Producer-skeptical.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-final-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-final-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-final-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-final-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-festival-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-festival-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-festival-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-festival-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Akane-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Yumi-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Rina-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Emiko-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Hikari-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-beach-neutral.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-beach-happy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-beach-surprised.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `Will-beach-shy.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-akane.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-yumi.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-rina.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-emiko.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-hikari.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-will.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-hats.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
| `cg-angrychan.webp` | OpenAI ImageGen | [Generation record](ART_PROMPTS.md) | File only |
