# kaiju-snack-bar-card-game

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/gashen0/kaiju-snack-bar-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/gashen0/kaiju-snack-bar-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Kaiju Snack Bar** — an original offline card duel. You are Chef Mochi, a
tiny cat with a night-market stall. Five rival monster-chefs (Miso Moth,
Baron Von Brine, Madame Magma, Captain Cold-Snap and Emperor Umami) want
your pitch: serve dishes from your hand to burn down their reputation
before they chomp yours.

- **24 illustrated dishes** in four flavours told apart by colour and shape
  (▲ SPICY, ● SWEET, ◆ SOUR, ■ UMAMI), each with steam cost, damage and
  effects (armour, healing, draw, bonus steam).
- **Cravings:** every turn the rival craves one flavour — craved dishes
  deal +50%.
- **Flavour chains:** serving the same flavour again in a turn adds +2
  damage, then +4, and so on; switching flavour resets the chain.
- **Readable intent:** the rival's next move (CHOMP / GOBBLE heal / SHELL)
  is always shown, so every turn is a decision you can counter.
- **Campaign + draft:** five stops on a night-market map; after each win,
  pick 1 of 3 new dishes for your deck (or skip for healing). Star-rated
  victory screen, defeat screen with retry, score and best score.
- Hand-drawn inline SVG art, synthesized WebAudio sizzles/chomps/fanfares,
  tutorial coach lines, keyboard play (1–5 serve, Space end turn, H help,
  M mute, R restart). No network, no build step, no external assets.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 — or just open game/index.html in a desktop browser
```

Source layout: `game/index.html` (stage, screens, styles),
`game/src/cards.js` (dish catalogue, flavours, rivals),
`game/src/art.js` (SVG monsters and food), `game/src/audio.js` (WebAudio),
`game/src/main.js` (state, turn loop, rendering, input).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
