# Beauty and the Americans

> All 24 chapters are now written and playable. This plan is kept for its reasoning. For current facts use [the handoff](writing/CURRENT_PROGRESS.md).
## Visual novel development plan

**First release goal** — A 20–30 minute browser demo of Chapter 1, *The Unlikely Campaign Managers*. A player should finish knowing why Dave agreed to help Akane, how badly she's trailing, and which of his decisions made a difference.

**Source** — [Original story outline and five embedded character references](../../../Downloads/beauty_and_the_americans.docx). This plan adapts the four acts for one player. The source document stays unchanged.

## Player experience

Dave wanted six quiet months in Japan. His best friend Will volunteers them both to run a university pageant campaign for the contestant in last place. Dave can help Akane win, fall for her, or discover that someone else shares his idea of a good life.

- Tell every playable scene in Dave's first person. Give him a dry, specific observation before a choice and let the player decide what he actually says or does.
- Will is Dave’s fun, supportive best friend. He has no romance of his own. Show him through conversations, messages and encounters Dave witnesses.
- Use **Hikari Yoshida** throughout. The outline also calls her Hina. Treat those references as the same character.
- All five candidates are romantic routes. Dave helps one win and ends up with her. Dialogue decides who gets close enough to ask and whether they succeed. Akane is the main line. Give Akane final say over how her campaign represents her.

## Chapter 1 production brief

Target 3,000–4,000 words on one playthrough. Time a first read before expanding the script.

| Scene | Minutes | What the player sees and does |
| --- | ---: | --- |
| 01 · Arrivals | 2–3 | Open at Narita with Dave's three goals and the punchline about bringing Will. Let the player choose how Dave responds to Will's optimism. Echo that line later. |
| 02 · The rankings board | 3–4 | Dave mistakes Akane for an event volunteer and asks why the last-place contestant looks furious in her photo. She's standing beside him. Choose an apology or an honest critique. |
| 03 · Two new managers | 4–5 | Will offers their help. Akane explains why she entered. Give Dave a reason to stay when he sees students mocking her campaign. Show the first standings. |
| 04 · Meet the competition | 4–6 | Emiko draws Will into a history debate and Hikari corrects them both. Yumi helps Dave recover from the encounter. Rina offers access to better publicity. |
| 05 · One afternoon | 5–7 | Choose one of three campaign tasks below. Write a distinct short scene for each, then return to the same evening meeting. |
| 06 · The first result | 2–3 | Reveal the changed standings and a callback to Dave's choice. Akane hands him tomorrow's schedule. He's listed as the host of a live campus interview. End on his reaction. |

### First consequential choice

Dave has one free hour before the campaign board closes for the day.

| Action | Immediate consequence | Later callback |
| --- | --- | --- |
| Help Akane rewrite her introduction in her own words | Akane +2, Act I rank +1 | She repeats a line they wrote during the live interview. |
| Join Yumi at the tea club to hear what students think | Yumi +2, Act I rank +1 | A student they met asks the first question. |
| Hand out flyers on Emiko's walking route | Emiko +2, Act I rank +1 | She calls Dave to fix a hole in her tour. |
| Fill two inches of the student paper with Hikari | Hikari +2, Act I rank +1 | She wants him to see it before anybody else. |
| Ask Rina to secure a better booth location | Rina +2, Act I rank +2 | Rina arrives to collect the favor Dave promised. |

Save the task as a named decision. Show the new rank and a character reaction while keeping affection scores hidden. The numerical values are starting points for playtesting.

**Demo acceptance test** — Finish all three paths from a fresh start. Each has unique dialogue, an accurate standings update and a distinct evening callback. Reloading a save before the choice allows a different outcome without carrying over points. The ending offers replay and return to title.

## Full story map

| Act | Shared events | Branching work |
| --- | --- | --- |
| I · What Did I Just Agree To? | Chapter 1, the interview and the first campaign setback | Establish each relationship and pay off the demo choice. |
| II · Campaign Mismanagement | University festival, study session, blackout, beach trip and fireworks | Offer each love interest two substantial optional scenes. |
| III · This Wasn't Part of the Deal | A campaign crisis forces Dave to make time for one person or focus on the team. | Write five romance branches and a friendship path. Each gets a private conversation, a disagreement and a decision that resolves it. |
| IV · Beauty and the American | Final push, a night with Will, confession, results and epilogue | Reuse the stage sequence with variations for the campaign outcome. Resolve the relationship before the winner is announced. |

### Route promises

- **Akane Ito** wants recognition on her own terms. Let Dave earn her trust during the blackout. At the crisis, he must decide whether to defend a popular campaign gimmick she hates.
- **Yumi Takahashi** offers the quiet life Dave says he wants. Give her ambitions of her own. Ask whether Dave will make room for them when they disrupt his plans.
- **Rina Suzuki** can open doors, but she wants someone who enjoys her company without the perks. Let the player plan an ordinary date and navigate the consequences of the earlier favor.
- **Emiko Tanaka** makes everything an expedition. Let Dave see how much work the cheerfulness takes.
- **Hikari Yoshida** corrects everybody and hides a romantic in the margins. Let Dave ask to read them.
- **Friendship** gives Dave and Will a chance to repair a disagreement over who keeps volunteering whom. It runs on every route and carries the ending where the woman Dave helped falls short.

## Decisions and endings

Proposed rules for the first playable full draft. Keep these in one configuration file and revise them after playtests.

1. Start each bond at zero. Score answers with the bonds table in src/engine/game.ts and keep the totals hidden. In Act I Akane’s rank still follows the first task alone. From Chapter 13 the board shows the woman he chose climbing.
2. At the fireworks in Chapter 13, everyone with a bond of eight asks Dave to help her win. Akane always can. He picks one. She confesses before the result. At twenty she wins and they are together. Below twenty she loses and he stays single.
3. Will is the friend on every route. He cheers Dave on, tells him the truth and never competes with him.
4. Resolve the first applicable ending below. An early departure requires a clearly labeled confirmation. Campaign collapse requires two deliberate, warned decisions to ignore Akane's objections.

| Priority | Ending | Condition |
| ---: | --- | --- |
| 1 | Return Flight | Dave confirms early departure. |
| 2 | International Incident | The campaign collapses after two warned overrides. |
| 3 | Bros Before Bows | The woman Dave helped falls short. He stays single. |
| 4 | True Ending | Akane wins with Dave. |
| 5 | The Simple Life | Yumi wins with Dave. |
| 6 | Money Can't Buy Everything | Rina wins with Dave. |
| 7 | Living History | Emiko wins with Dave. |
| 8 | Between the Lines | Hikari wins with Dave. |

Those where Dave stays single cover the remaining combinations so every completed run has an ending. Record the winner in the gallery. Every answer’s later payoff is assigned in [CHOICES.md](writing/routes/CHOICES.md).

## Implementation

Use **Vite, React and TypeScript** for a static browser game. Support keyboard, mouse and touch. Keep the script and artwork separate from the interface so writers can add scenes without changing the player.

| Proposed location | Responsibility |
| --- | --- |
| `src/story/` | One file per scene with stable IDs, speaker, text, background, expressions, choices, conditions, effects and next scene. |
| `src/engine/` | Advance dialogue, apply decisions once, calculate standings, resolve routes and endings, validate story links. |
| `src/ui/` | Title, dialogue, choices, history, standings, save slots, settings and gallery. |
| `public/assets/` | Backgrounds, transparent sprites, special illustrations, sound effects and original music. |
| `tests/` | Story validation, ending simulations, save round trips and browser playthroughs. |

Save the scene and line IDs, story version, scores, flags, route and dialogue history locally. Autosave at scene changes and provide manual slots before choices. Keep settings and gallery unlocks separate from individual runs. Explain that saves are local to the browser. Provide adjustable text speed, readable contrast, reduced motion, separate volume controls and a skip mode that stops at unread lines and choices.

## Art and sound

- Inventory the five embedded references and confirm usage rights before release. Create a consistent character sheet before producing the full cast.
- For the demo, prepare six visible characters including Will. Start with neutral, happy and irritated or surprised expressions for each. Dave stays off camera. Prioritize Akane's reactions.
- Prepare five reusable backgrounds covering the airport, campus board, clubroom, tea room and courtyard. Reuse the clubroom with evening lighting. Build the rankings board as live text.
- Start with temporary art and a silent build. Add original campus and comedy cues, airport ambience and interface sounds once scene timing works. Leave voice acting out of the initial scope.
- Expand to festival, beach, blackout, fireworks and stage art after testing the demo. Reserve special illustrations for major relationship moments.

## Build order

| Milestone | Work | Ready when |
| --- | --- | --- |
| 1 · Paper prototype | Write the opening, all three tasks and callbacks. Map every scene ID and decision. | A reader can follow each path and explain why Dave stays. |
| 2 · Playable foundation | Build the title screen, dialogue player, one choice, standings and save/load with placeholder assets. | A reload restores the exact line and scores on desktop and phone. |
| 3 · Chapter 1 demo | Integrate all six scenes, art, sound, settings and ending screen. | All demo acceptance tests pass. Time a blind read and adjust pacing. |
| 4 · Complete shared story | Finish Acts I and II. Implement the route decision. | Each romance and the friendship path can be selected from a fresh run. |
| 5 · Routes and finale | Complete Acts III and IV, illustrations, ending resolver and gallery. | Automated runs reach all eight endings and verify campaign variations. |
| 6 · Release | Check mobile layouts, keyboard navigation, audio, credits, asset permissions and save compatibility. | A clean production build passes browser tests and a fresh player can finish without assistance. |

**First implementation task** — Make the airport opening playable through the rankings-board encounter. Save before Dave responds to Akane, try both replies and verify that the evening callback can read the chosen response. Use this small build to settle the voice, reading speed and interface before commissioning the remaining art.
