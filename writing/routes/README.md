# Routes and outcomes

All five candidates are romantic routes. Dave helps one win and she is the one he ends up with. [CHOICES.md](CHOICES.md) explains how dialogue builds each bond, where the story turns and when every existing answer returns. The rules live in conditions, askAt and crownAt in src/engine/game.ts and tests/continuity.test.ts plays each ending.

The routes are [Akane](Akane.md), [Yumi](Yumi.md), [Rina](Rina.md), [Emiko](Emiko.md) and [Hikari](Hikari.md). [Friendship](Friendship.md) runs beside every route. [Will](Will.md) is Dave’s best friend throughout and has no romance.

An early departure must be explicit. Count two separate warned decisions to ignore Akane before collapse. Show the player what is at stake.

| Priority | Ending | First applicable condition |
| --- | --- | --- |
| 1 | Return Flight | Confirmed departure |
| 2 | International Incident | Two warned overrides |
| 3 | Bros Before Bows | The woman Dave helped falls short of her crownAt points |
| 4 | True Ending | Akane wins |
| 5 | The Simple Life | Yumi wins |
| 6 | Money Can't Buy Everything | Rina wins |
| 7 | Living History | Emiko wins |
| 8 | Between the Lines | Hikari wins |
