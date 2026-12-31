# What the dialogue changes

**The rule** — All five candidates are romantic routes. Dave helps one of them win, and she is the one he ends up with. What he says decides who gets close enough to ask for his help, and whether the two of them are close enough to pull it off. Akane is the main line and the outline’s ending.

**The tone** — Five women, one tired man with a notebook. All five take an interest, all five notice each other doing it, and he is usually the last to know. Each has her own work, her own reason to want him around and her own way of being annoyed about the others. She wins with her own words. Dave’s part is that he listened.

## How an answer counts

1. **Bond.** One point for an answer that respects what she cares about, two when it opens something between them, none for a miss. Akane wants the last word. Yumi wants people included. Rina wants company without a bill. Emiko wants somebody who will go along with it. Hikari wants to be read carefully. Points live in bonds in src/engine/game.ts and stay hidden.
2. **Memory.** The table below says where each answer returns. *Paid* names the later line that only appears for it. *Bond* means it was answered in its own scene and then counts toward her. *Now* means it was answered in its own scene and earned nothing.
3. **Access.** The Chapter 5 partner fills Chapters 6 and 7. From Chapter 9 private scenes compete for the same evening. The route is set at the fireworks in Chapter 13. Anybody at eleven points asks for his help. Akane always does.
4. **Conduct.** Signing for the cartoon in Chapter 14 and saying yes to it again in Chapter 17, both after she has said no, ends the campaign on any route.

## How the story turns

| Point | What happens |
| --- | --- |
| Chapter 3 | The clip. First Rule Eleven report, a warning. |
| Chapter 4 | Will’s map shows the station path is a covered canal. It belongs to the Bureau of Waterways, not the university. |
| Chapter 5 | One free evening, five requests. Sets the festival partner. |
| Chapters 6 and 7 | Festival and closing shift with the partner |
| Chapter 9 | Private scene with Akane or Hikari |
| Chapter 10 | Private scene with Yumi or Rina |
| Chapter 11 | Private scene with Yumi, Emiko or Hikari |
| Chapter 12 | Private scene with Akane, Rina or Emiko |
| Chapter 13 | Fireworks. Sets the route. |
| Chapter 14 | The Angry-chan cartoon. Second report, twenty votes. First chance to override Akane. |
| Chapter 15 | Tells Akane if he chose somebody else. Will becomes her manager. A full day with the woman he chose. |
| Chapter 16 | Dave hurts her. Will and Dave argue. The flight home. |
| Chapter 17 | Akane bans the cartoon. Second chance to override her. |
| Chapter 18 | The chair wrote the slip and the first report. Rule Eleven is struck from next year. |
| Chapter 19 | He makes it right |
| Chapter 22 | She confesses, live by accident, or they both say “after” |
| Chapter 23 | She wins by one vote after the twenty come off, or comes second |
| Chapter 24 | The lights, then one of six endings |

Whoever wins, Akane keeps the promise at 10-060 and is at her door with the letters. The winner’s back page decides how the lights get asked for.

**Rule Eleven** — Until the crown is awarded no contestant may be romantically involved with anybody. The first report is a warning. Each one after that costs twenty votes, on hearsay, with no investigation. It applies to all five routes, so every step closer to Dave is a risk she takes knowingly. Dave may never decide that for her. The twenty votes are a story event. They do not change bond points.

**Faculties** — Each candidate represents one. Akane is Engineering, Yumi is Nursing, Rina is Commerce, Emiko is International Studies and Hikari is Letters. Use it for loyalties, turnout and work she is good at. Engineering had not sent anybody in nine years.

**Will** — He is the friend, not a rival. He roots for Dave with whoever Dave likes, and his answers come back as friendship. See [Will.md](Will.md).

**Balance** — The winner needs 26 points, or 37 for Akane, who has had him to herself from the start. Thresholds are askAt and crownAt in src/engine/game.ts. In simulated runs a player who always goes to her scenes and usually answers well wins. One who goes but answers at random wins about a third to a half of the time, and rarely with Akane.

**Length** — A complete run is about 20,000 words. Chapter 1 is far longer than any other. See the review notes in [CURRENT_PROGRESS.md](../CURRENT_PROGRESS.md).

## Every answer and where it returns

| Answer | Due | Later change |
| --- | --- | --- |
| clock | paid | 16-004. You’re an hour late. |
| thanks | paid | 50-008. You thanked me for the middle seat. First day. I’ve thought about… |
| ocean | paid | 38-008. I was asleep against the window when somebody took hold of my… |
| quiet | paid | 11-006. He dug around in his hoodie and came up with a sandwich in plastic… |
| adventure | paid | 11-008. So? You want the receipt? |
| together | paid | 11-010. You said ask again at the stairs. I forgot. Still glad we came… |
| apology | paid | 8-009. Is he with you? |
| honest | paid | 8-005. You’re the second opinion. |
| restart | paid | 8-012. And you are? |
| parts | paid | 11-025. Somebody wants a comment from her managers. I didn’t say a word. I… |
| ask | paid | 11-024. Somebody wants a comment from her managers. I had one ready. Then I… |
| pitch | paid | 11-026. Somebody wants a comment from her managers. Better find out what… |
| lost | paid | 17-006. And now our pathfinder, who gets lost for a living, will take the… |
| footnotes | paid | 17-017. I like to read every sign, so I was the last one out of the first… |
| bench | paid | 18-003. I tried all three while he unwrapped the sandwiches. The first one… |
| profound | paid | 33-004. There was a poster of all five candidates over the door. Somebody… |
| pretty | paid | 40-014. I’ve got it now. The joke. You said mine was the first face you… |
| trick | paid | 35-004. Her lips were moving. I listened. It was long division. |
| intro | paid | 7-035. I went by way of the information board. The purple letters looked… |
| tea | paid | 7-044. The tea room door slid open at a touch. Somebody had fixed the… |
| booth | paid | 7-004. Rina was on the bench facing the fountain with a paper bag in her… |
| walk | paid | 7-077. Emiko was pacing off the paving stones by the fountain with the… |
| paper | paid | 7-097. Hikari was at the information board with a stack of newspapers… |
| said | paid | 43-006. I laughed. I’d laughed twice before I noticed that there wasn’t a… |
| voice | paid | 43-005. I knew it wasn’t her before I’d finished reading it. When Akane’s… |
| edit | paid | 56-006. You gave me the marker once. On the introduction. Here. |
| fan | paid | 7-045. The fan was asking about you. I told it not to get attached. |
| company | paid | 7-047. You’re about nine hours early for the evening shift. |
| schedule | paid | 7-049. One timetable. I distinctly asked for two. |
| shoes | paid | 7-009. She looked at my green corduroy jacket, the one with the suede… |
| date | paid | 7-011. Just so I know. Is this the date, or the interview for the date? |
| limits | paid | 7-013. Please note that the bench was already here. |
| lead | paid | 7-082. You’re my department. What does the department think? |
| drainpipe | paid | 7-083. He left his shoes at the bottom. Side by side. |
| tired | paid | 7-085. She’d started to put the big smile on for me, and then she didn’t… |
| lastword | paid | 7-098. Still, she put it back up.” It was strange seeing it in the paper… |
| poem | paid | 7-099. I called the poet. He can have his comma. He cried, which I thought… |
| weather | paid | 7-100. Two inches down, the forecast said “Cloudy, still.” There wasn’t a… |
| rehearse | paid | 7-065. At eight thirty Akane had two chairs facing each other in room 204… |
| first | paid | 9-014. What’s your first question? |
| feedback | paid | 9-011. Give me some level. Say anything you like. |
| morning | paid | 33-035. You asked me what I’d do with a free morning. This is it. It’s even… |
| bread | paid | 25-013. There’s one melon roll left. |
| cord | paid | 38-033. Do you want something, darling? You’re standing there like somebody… |
| photo | paid | 12-025. Send me that picture again. The one with all the numbers on it. I… |
| find | paid | 31-011. Give me that flashlight. |
| count | paid | 19-008. And I’ve got this. Dave copied it down. It’s the most useful thing… |
| credit | paid | 22-016. Akane came across the grass to the tea stall with Yumi’s thermos… |
| invite | paid | 22-020. The first place Akane went on her break was Yumi’s. She put her bag… |
| label | paid | 22-024. Yumi had a folded piece of paper tucked in her apron. It was her own… |
| hush | paid | 35-016. They went out a dozen at a time and came back whispering. She’d kept… |
| invent | paid | 17-010. A man in a fishing vest folded his arms and said that couldn’t be… |
| asking | paid | 24-003. She’d hung a string of cards along the edge of the station path… |
| signed | paid | 56-010. You do not still have that copy of the paper. With my initials. |
| sequel | paid | 21-010. You did ask what we were writing next. |
| byline | paid | 43-012. I wrote something about it. It is on page one. I signed it. My whole… |
| yours | paid | 43-008. I didn’t give it to them. I ask her now, about everything. I asked… |
| laugh | paid | 43-009. I’d have been glad to give them the pigeon. |
| job | paid | 19-023. These posters. Would you stop walking? Be honest. I’ll know. |
| dry | paid | 12-034. Somebody at the very bottom had written, “Her manager told us she… |
| hers | paid | 12-035. Somebody at the very bottom had written, “She said she’d like to win… |
| story | paid | 12-036. Somebody’s found out what you said about my first picture. They’ve… |
| exact | paid | 19-014. The chair stopped beside me on her way to the door. |
| pass | paid | 43-020. Here’s a hard one. I’ll slide it over, and you read it just the way… |
| soften | paid | 43-016. I think some of them mean it as a compliment. |
| saturday | paid | 16-016. Your Majesty! And your other Majesty! |
| corrections | paid | 28-028. She slid a book across the table to me. It was the one from the… |
| stay | paid | 12-022. Emiko says you told her you had to get back to me. Don’t say things… |
| show | paid | 12-016. You walked it over yourself. ...Fine. Thanks. I’d have hated to hear… |
| source | paid | 12-017. I’d found the cherry blossom account on my own phone. There was a… |
| correct | paid | 12-018. You were typing something before you came over. I saw your thumbs. |
| myhand | paid | 30-006. I’m on your left. I’m going to stand up now, and I’m going to walk… |
| orders | paid | 30-012. I’ve got a flashlight on my phone. It’s on six percent. |
| whatnow | paid | 30-009. What do you want me to do? |
| fortrain | bond | Answered in its own scene, then counts toward her. |
| leaveup | now | Answered in its own scene. |
| whatsee | bond | Answered in its own scene, then counts toward her. |
| twodays | paid | 40-019. Fifty-three days. You told the committee we’d met yesterday, so I’ve… |
| askher | paid | 65-015. I told the committee that if anything ever changed I’d fill out the… |
| strictly | paid | 38-012. I had the cooler, the tarp, the umbrella, five bags and a folding… |
| tape | paid | 56-004. The producer came by with her cassette. Somebody had put out a new… |
| aloud | paid | 60-005. She went into the wind tunnel and told them the rest of it herself… |
| printed | paid | 19-021. The page Akane had written out by hand was still up on the board… |
| toakane | paid | 19-026. I’ve got something of yours. I was told to do this in public. |
| toyumi | paid | 22-043. There’s a quiet side behind the screen. I kept it empty for an hour… |
| torina | paid | 20-018. You said you hadn’t said anything. In front of the committee. You… |
| toemiko | paid | 16-018. I fixed the drawing! I had to! It was bothering me! |
| tohikari | paid | 16-020. Until the crown is awarded, no contestant shall love.” No commas at… |
| sawturn | bond | Answered in its own scene, then counts toward her. |
| keepquiet | bond | Answered in its own scene, then counts toward her. |
| rightway | now | Answered in its own scene. |
| frontseat | bond | Answered in its own scene, then counts toward her. |
| midseat | bond | Answered in its own scene, then counts toward her. |
| backseat | paid | 24-017. Dave! I found the OTHER MITTEN! |
| whytours | bond | Answered in its own scene, then counts toward her. |
| whyfix | paid | 60-017. I asked my mother about the letters. She had kept the real ones… |
| whymap | now | Answered in its own scene. It costs him the points. |
| callnow | now | Answered in its own scene. It costs him the points. |
| bringmap | bond | Answered in its own scene, then counts toward her. |
| drawit | bond | Answered in its own scene, then counts toward her. |
| withakane | paid | 22-005. Ready? |
| withyumi | paid | 22-008. You’re with me. Apron’s on the hook. If anybody faints, step over… |
| withrina | paid | 22-010. Walk with me, darling. Look at people’s feet. |
| withemiko | paid | 22-012. They’re following it, Dave! They’re following the SIGN! |
| withhikari | paid | 22-014. Page forty-one. Watch. |
| lookakane | bond | Answered in its own scene, then counts toward her. |
| lookyumi | bond | Answered in its own scene, then counts toward her. |
| lookrina | bond | Answered in its own scene, then counts toward her. |
| lookemiko | bond | Answered in its own scene, then counts toward her. |
| lookhikari | bond | Answered in its own scene, then counts toward her. |
| sleepthen | bond | Answered in its own scene, then counts toward her. |
| samepile | bond | Answered in its own scene, then counts toward her. |
| nearly | now | Answered in its own scene. It costs him the points. |
| trade | bond | Answered in its own scene, then counts toward her. |
| toldme | bond | Answered in its own scene, then counts toward her. |
| amazing | now | Answered in its own scene. It costs him the points. |
| useless | bond | Answered in its own scene, then counts toward her. |
| justthanks | bond | Answered in its own scene, then counts toward her. |
| topten | now | Answered in its own scene. It costs him the points. |
| turnoff | bond | Answered in its own scene, then counts toward her. |
| showme | bond | Answered in its own scene, then counts toward her. |
| cheerup | now | Answered in its own scene. It costs him the points. |
| keepone | bond | Answered in its own scene, then counts toward her. |
| noticed | bond | Answered in its own scene, then counts toward her. |
| typo | now | Answered in its own scene. It costs him the points. |
| good | paid | 64-015. You said “really good” at the study thing. I saw you check. |
| scared | paid | 64-016. Scared? |
| askback | paid | 64-013. Can I ask you the other one? How are you? You never answered it. You… |
| thrakane | bond | Answered in its own scene, then counts toward her. |
| thryumi | bond | Answered in its own scene, then counts toward her. |
| thrrina | bond | Answered in its own scene, then counts toward her. |
| thremiko | bond | Answered in its own scene, then counts toward her. |
| thrhikari | bond | Answered in its own scene, then counts toward her. |
| chargeakane | bond | Answered in its own scene, then counts toward her. |
| chargefive | now | Answered in its own scene. |
| chargeheld | now | Answered in its own scene. |
| darkakane | bond | Answered in its own scene, then counts toward her. |
| darkhikari | bond | Answered in its own scene, then counts toward her. |
| bothtrue | bond | Answered in its own scene, then counts toward her. |
| hand | bond | Answered in its own scene, then counts toward her. |
| fixit | now | Answered in its own scene. It costs him the points. |
| tellstory | bond | Answered in its own scene, then counts toward her. |
| nojudge | bond | Answered in its own scene, then counts toward her. |
| teasehorse | now | Answered in its own scene. It costs him the points. |
| rideyumi | bond | Answered in its own scene, then counts toward her. |
| linerina | bond | Answered in its own scene, then counts toward her. |
| dinner | paid | 47-019. You said you would. You said you liked fish. |
| tiredtoo | bond | Answered in its own scene, then counts toward her. |
| shouldsleep | now | Answered in its own scene. It costs him the points. |
| rabbit | paid | 60-014. I’ve got something to show you. She’s gray. She’s extremely… |
| holdspot | bond | Answered in its own scene, then counts toward her. |
| buyone | now | Answered in its own scene. It costs him the points. |
| yumisroom | bond | Answered in its own scene, then counts toward her. |
| rinasroom | bond | Answered in its own scene, then counts toward her. |
| splitroom | now | Answered in its own scene. |
| afteryumi | bond | Answered in its own scene, then counts toward her. |
| afteremiko | bond | Answered in its own scene, then counts toward her. |
| afterhikari | bond | Answered in its own scene, then counts toward her. |
| comeanyway | bond | Answered in its own scene, then counts toward her. |
| buildshelf | bond | Answered in its own scene, then counts toward her. |
| anytime | now | Answered in its own scene. It costs him the points. |
| keepshoes | paid | 60-016. Twelve minutes, Dave! I got the whole hill down to twelve minutes! I… |
| whofor | bond | Answered in its own scene, then counts toward her. |
| allgreat | now | Answered in its own scene. It costs him the points. |
| readmargins | bond | Answered in its own scene, then counts toward her. |
| gowith | bond | Answered in its own scene, then counts toward her. |
| surefine | now | Answered in its own scene. It costs him the points. |
| swing | now | Answered in its own scene. It costs him the points. |
| listen | now | Answered in its own scene. It costs him the points. |
| handstick | now | Answered in its own scene. It costs him the points. |
| shoreakane | bond | Answered in its own scene, then counts toward her. |
| shorerina | bond | Answered in its own scene, then counts toward her. |
| shoreemiko | bond | Answered in its own scene, then counts toward her. |
| onlypage | paid | 60-018. It’s one page. I wrote it at five in the morning. It’s only a page… |
| throwone | bond | Answered in its own scene, then counts toward her. |
| youllwin | now | Answered in its own scene. It costs him the points. |
| ownname | bond | Answered in its own scene, then counts toward her. |
| colder | bond | Answered in its own scene, then counts toward her. |
| gooddesk | now | Answered in its own scene. It costs him the points. |
| firsttour | bond | Answered in its own scene, then counts toward her. |
| digdrain | bond | Answered in its own scene, then counts toward her. |
| askphone | now | Answered in its own scene. It costs him the points. |
| atakane | bond | Answered in its own scene, then counts toward her. |
| atyumi | bond | Answered in its own scene, then counts toward her. |
| atrina | bond | Answered in its own scene, then counts toward her. |
| atemiko | bond | Answered in its own scene, then counts toward her. |
| athikari | bond | Answered in its own scene, then counts toward her. |
| helpakane | paid | 45-003. It’s for me. It says “Report Two. |
| helpyumi | paid | 45-004. It’s for me. “Contestant Four and Mr. Dave.” I didn’t know I was up… |
| helprina | paid | 45-005. It’s for me. How exciting. I’ve never been in trouble before. |
| helpemiko | paid | 45-006. It’s got my name on it! They’ve spelled it right and everything! |
| helphikari | paid | 45-007. It is addressed to me. There are no errors in it. I have looked. |
| waitforher | paid | 52-005. The bowlers sent me a thank-you card. It’s on the refrigerator. It’s… |
| runtoher | paid | 52-006. I found that shirt you had in your lap. I’m using it to clean my… |
| overrule | paid | 46-014. Nearly every rule. |
| herdecide | bond | Answered in its own scene, then counts toward her. |
| hidebetter | bond | Answered in its own scene, then counts toward her. |
| stayaway | now | Answered in its own scene. It costs him the points. |
| stopakane | bond | Answered in its own scene, then counts toward her. |
| goakane | bond | Answered in its own scene, then counts toward her. |
| stopyumi | bond | Answered in its own scene, then counts toward her. |
| goyumi | bond | Answered in its own scene, then counts toward her. |
| stoprina | bond | Answered in its own scene, then counts toward her. |
| gorina | bond | Answered in its own scene, then counts toward her. |
| stopemiko | bond | Answered in its own scene, then counts toward her. |
| goemiko | bond | Answered in its own scene, then counts toward her. |
| stophikari | bond | Answered in its own scene, then counts toward her. |
| gohikari | bond | Answered in its own scene, then counts toward her. |
| wantedto | bond | Answered in its own scene, then counts toward her. |
| bridges | bond | Answered in its own scene, then counts toward her. |
| onenote | now | Answered in its own scene. It costs him the points. |
| fumi | bond | Answered in its own scene, then counts toward her. |
| eatfirst | bond | Answered in its own scene, then counts toward her. |
| toohard | now | Answered in its own scene. It costs him the points. |
| pushcart | bond | Answered in its own scene, then counts toward her. |
| cheaptofu | bond | Answered in its own scene, then counts toward her. |
| buyboth | now | Answered in its own scene. It costs him the points. |
| laststop | bond | Answered in its own scene, then counts toward her. |
| mustard | bond | Answered in its own scene, then counts toward her. |
| howdidido | now | Answered in its own scene. It costs him the points. |
| fromseat | bond | Answered in its own scene, then counts toward her. |
| holdglasses | bond | Answered in its own scene, then counts toward her. |
| applaud | now | Answered in its own scene. It costs him the points. |
| ownit | bond | Answered in its own scene, then counts toward her. |
| explain | bond | Answered in its own scene, then counts toward her. |
| defend | now | Answered in its own scene. It costs him the points. |
| gladcame | paid | 59-052. I signed us up for something! I mean, I signed ME up. There’s a… |
| askedme | paid | 59-053. Rule Twelve. I’d like to volunteer you for something. You wanna hear… |
| quietafter | paid | 59-054. I’m going to the arcade so you can have the place to yourself. Back… |
| lethercome | now | Answered in its own scene. |
| whatyouwant | now | Answered in its own scene. |
| tellherno | now | Answered in its own scene. |
| staying | now | Answered in its own scene. It costs him the points. |
| packs | now | Answered in its own scene. It costs him the points. |
| turnback | now | Answered in its own scene. It costs him the points. |
| boarding | now | Answered in its own scene. It costs him the points. |
| blankcover | bond | Answered in its own scene, then counts toward her. |
| owncover | paid | 65-009. I’ve signed about ninety of those covers. “I do care.” It’s the only… |
| overruleagain | now | Answered in its own scene. It costs him the points. |
| herwords | bond | Answered in its own scene, then counts toward her. |
| costher | bond | Answered in its own scene, then counts toward her. |
| askchair | now | Answered in its own scene. It costs him the points. |
| hercall | bond | Answered in its own scene, then counts toward her. |
| airit | bond | Answered in its own scene, then counts toward her. |
| evenfunny | now | Answered in its own scene. It costs him the points. |
| whitesquare | bond | Answered in its own scene, then counts toward her. |
| coversession | bond | Answered in its own scene, then counts toward her. |
| onesquare | now | Answered in its own scene. It costs him the points. |
| uncount | bond | Answered in its own scene, then counts toward her. |
| dinnerout | bond | Answered in its own scene, then counts toward her. |
| repay | now | Answered in its own scene. It costs him the points. |
| nothingto | bond | Answered in its own scene, then counts toward her. |
| wrongme | bond | Answered in its own scene, then counts toward her. |
| backon | now | Answered in its own scene. It costs him the points. |
| rewrite | bond | Answered in its own scene, then counts toward her. |
| whathorse | bond | Answered in its own scene, then counts toward her. |
| grade | now | Answered in its own scene. It costs him the points. |
| takehalf | bond | Answered in its own scene, then counts toward her. |
| sendhome | bond | Answered in its own scene, then counts toward her. |
| onemore | now | Answered in its own scene. It costs him the points. |
| wanther | now | Answered in its own scene. It costs him the points. |
| wantstay | paid | 71-016. I’d filled in the form. It had room for a reason. I put “see… |
| wantthis | now | Answered in its own scene. It costs him the points. |
| eatakane | bond | Answered in its own scene, then counts toward her. |
| eatyumi | bond | Answered in its own scene, then counts toward her. |
| eatrina | bond | Answered in its own scene, then counts toward her. |
| eatemiko | bond | Answered in its own scene, then counts toward her. |
| eathikari | bond | Answered in its own scene, then counts toward her. |
| sayso | paid | 56-037. Yumi told me what you said on Sunday. You could have said it while I… |
| goafter | paid | 56-039. You sat on that step with me until the car came. I told the driver I… |
| saynothing | now | Answered in its own scene. |
