# CLOCKWORK GARDEN — 120 differences, 12 glasshouse wings, 3 pawprint tells a wing, combo x2.0, 1 lying brass cat

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/goodghost1/best-spot-the-difference-game-20261216-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/goodghost1/best-spot-the-difference-game-20261216-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Pip, the brass cat automaton, rewound the moonlit glasshouse at midnight and
changed **10 things in each of 12 wings — 120 differences in all**: orchid
vault, fern grotto, cactus dome, lily pond, aviary, mushroom cellar, rose
maze, clock tower, tea pavilion, seed library, firefly terrace and the grand
conservatory finale. The left picture is BEFORE, the right is AFTER PIP.
Click a change in either picture to ring it, numbered, on both — and every
find names what Pip did ("Orchid turned violet", "A gear appeared from
nowhere", "Pip shrank. He denies it"). He sits in the centre spine the whole
hunt, smug, then nervous, then caught, as the big REMAINING counter falls.

**Three modes** (keys 1/2/3 or the mode pills): STROLL has no clock and
3 hints; BLITZ gives 120 seconds, double score, 1 hint and -5s for a wrong
click; HARDCORE gives 90 seconds, triple score, no hints and -10s a mistake.
Finds chained inside the 8-second combo window raise a multiplier up to
**COMBO x2.0**, hints swing the keeper's lantern toward a hiding change for
-150, leftover time pays 5 a second (times the mode multiplier), and
accuracy is tracked live. Pip also leaves a tell: a glowing brass
**pawprint stamped beside 3 of his 10 changes in every wing** (AFTER picture
only, 36 tells in all) — ring a pawprint tell for a +50 bonus and the print
turns green, while the PAW TELLS counter tracks how many he has given away. Clearing a wing earns up to 3 stars (**36 in all**)
and unlocks one of **12 keeper's notes** in the casebook (G). Your best score
is kept between visits. Every wing is dressed with a seeded ambient layer —
glass arches, a rose window, brass standpipes, hanging planters, festoon
lights, vines, fireflies, flower drifts and a flower bed — identical in
both pictures, so the hunt stays fair while the garden glows.

## Play

Static files, no network, keyboard and mouse. Serve the folder and open the
game:

```
node serve.ts        # then open http://localhost:8080
```

Click either picture to ring a change. 1/2/3 switch mode, H hint,
G casebook, P pause, R retry wing, N next wing, M mute, ? help.
Arrows + Enter hunt by keyboard, Tab switches the picture your cursor rings.

## Layout

- `game/js/scenes-a.js` — wings I–VI, 10 changes and 6 decoys each
- `game/js/scenes-b.js` — wings VII–XII, ending at the grand conservatory
- `game/js/scenes.js` — the 12-wing roster, 120 differences, 36 stars
- `game/js/props.js` — orchids, gears, lanterns, teapots and Pip himself
- `game/js/detail.js` — seeded glasshouse backdrop, identical in both pictures
- `game/js/state.js` — rules: 3 modes, combo window, hints, stars, notes
- `game/js/render.js` — HUD counters, both pictures, numbered rings, casebook
- `game/js/input.js`, `audio.js`, `autopilot.js`, `main.js` — controls, brass
  bells, screenshot staging, loop
- `main.ts` hands `game/` and `screenshots/` in with the dossier

## Local verification

Screenshots are staged by the game's own autopilot (`?shot=cover` and
friends) and rendered in headless Chromium at 1280x720; each shows the two
pictures side by side, numbered rings on found differences, several still
unfound, and the FOUND / REMAINING / SCORE / TIME / COMBO / PAW TELLS / ACCURACY / STARS
counters, with HINTS on the centre spine.
Wing, difference, mode, note and star counts are verified from the code
itself (12 wings x 10 = 120, 3 modes, 12 notes, 36 stars).
