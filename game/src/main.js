// Kaiju Snack Bar — game state, turn loop, rendering and input.
// A complete offline card duel: 5 rival monster-chefs, flavour chains,
// readable intent, cravings, draft picks between stops, win and loss screens.

import { CARDS, CARD_BY_ID, DRAFT_POOL, FLAVOURS, INTENT_LABEL, RIVALS, STARTER_DECK } from './cards.js';
import { cardBackArt, foodArt, mascotArt, monsterArt } from './art.js';
import { isMuted, setMuted, sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// Deterministic RNG so ?seed= replays a run and screenshots are stable.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rng = mulberry32(Number(params.get('seed')) || 20261218);
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (arr) => arr[Math.floor(rng() * arr.length)];

const S = {
  screen: 'title',
  rivalIdx: 0,
  playerHp: 30, playerMax: 30, hpAtBattleStart: 30,
  deck: [...STARTER_DECK],
  drawPile: [], hand: [], discard: [],
  rivalHp: 24, shell: 0, armour: 0,
  steam: 3, turn: 1, intentIdx: 0, cravingIdx: 0,
  chainFlavour: null, chainStep: 0,
  servedId: null, log: '', coach: 0, busy: false,
  score: 0, cardsPlayed: 0, biggestChain: 1, turnsTotal: 0,
  draft: [], draftPicked: null, won: false,
};

const rival = () => RIVALS[S.rivalIdx];
const craving = () => rival().craves[S.cravingIdx % rival().craves.length];
const intent = () => rival().intents[S.intentIdx % rival().intents.length];

// ---------- shared bits ----------
function showScreen(name) {
  S.screen = name;
  for (const n of ['title', 'battle', 'end']) {
    $(`screen-${n}`).classList.toggle('on', n === name);
  }
}

function mapNodes(el, current, doneUpTo) {
  el.innerHTML = RIVALS.map((r, i) => {
    const cls = i <= doneUpTo ? 'done' : i === current ? 'now' : '';
    const mark = i <= doneUpTo ? '✓' : i === RIVALS.length - 1 ? '♛' : String(i + 1);
    return `${i ? '<span class="node-link"></span>' : ''}<span class="node ${cls}" title="${r.name}">${mark}</span>`;
  }).join('');
}

function cardHTML(card, craved) {
  const f = FLAVOURS[card.flavour];
  return `
    <span class="cost"><span>${card.cost}</span></span>
    <span class="flavour" style="background:${f.colour}">${f.shape} ${f.label}</span>
    <span class="art" style="background:${f.soft}">${foodArt(card.art)}</span>
    <span class="cname">${card.name}</span>
    <span class="ctext">${card.text}</span>
    <span class="rarity">${card.rarity.toUpperCase()}</span>
    <span class="dmg">${card.dmg}</span>`;
}

function cardButton(card, opts = {}) {
  const b = document.createElement('button');
  b.className = 'card' + (opts.craved ? ' craved' : '') + (opts.cls ? ' ' + opts.cls : '');
  b.innerHTML = cardHTML(card, opts.craved);
  b.setAttribute('aria-label', `${card.name}, cost ${card.cost}, ${card.dmg} damage. ${card.text}`);
  if (opts.onClick) b.addEventListener('click', opts.onClick);
  return b;
}

function floatNum(x, y, text, colour) {
  const el = document.createElement('div');
  el.className = 'float-num';
  el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.color = colour;
  $('stage').appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function burst(x, y, colours, n = 16) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 6 + rng() * 9;
    p.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${pick(colours)}`;
    $('stage').appendChild(p);
    const ang = rng() * Math.PI * 2, dist = 46 + rng() * 110;
    p.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 42}px) scale(.2)`, opacity: 0 },
    ], { duration: 620 + rng() * 380, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => p.remove();
  }
}

function shakeStage() {
  const st = $('stage');
  st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake');
}

// ---------- title ----------
function renderTitle() {
  $('title-mascot').innerHTML = mascotArt('happy');
  const fan = ['volcano-ramen', 'mochi-meteor', 'soy-tsunami'];
  const fanEl = $('title-fan');
  fanEl.innerHTML = '';
  fan.forEach((id, i) => {
    const c = document.createElement('div');
    c.className = 'card';
    c.style.cssText = `left:${i * 132}px;top:${i === 1 ? 0 : 26}px;transform:rotate(${(i - 1) * 11}deg);z-index:${i === 1 ? 3 : 2}`;
    c.innerHTML = cardHTML(CARD_BY_ID[id], false);
    fanEl.appendChild(c);
  });
  $('rivals-strip').innerHTML = RIVALS.map((r) => `
    <div class="rival-chip"><span class="mini">${monsterArt(r)}</span>
      <span><span class="rname">${r.name}</span><br><span class="rstop">${r.title} · ${r.hp} HP</span></span>
    </div>`).join('');
  let best = 0;
  try { best = Number(localStorage.getItem('kaiju-snack-best') || 0); } catch { /* offline file */ }
  $('best-line').textContent = best ? `BEST SCORE ${best}` : '';
  showScreen('title');
}

// ---------- battle flow ----------
function startRun() {
  rng = mulberry32(Number(params.get('seed')) || Math.floor(Math.random() * 1e9));
  S.deck = [...STARTER_DECK];
  S.playerHp = S.playerMax;
  S.rivalIdx = 0;
  S.score = 0; S.cardsPlayed = 0; S.biggestChain = 1; S.turnsTotal = 0;
  S.coach = 0;
  startBattle();
}

function startBattle() {
  S.hpAtBattleStart = S.playerHp;
  S.rivalHp = rival().hp;
  S.shell = 0; S.armour = 0;
  S.drawPile = shuffle(S.deck);
  S.hand = []; S.discard = [];
  S.turn = 1; S.intentIdx = 0; S.cravingIdx = 0;
  S.steam = 3; S.chainFlavour = null; S.chainStep = 0;
  S.servedId = null; S.busy = false;
  S.log = `${rival().name} wants ${FLAVOURS[craving()].label} tonight. Serve it for +50%!`;
  drawCards(5, true);
  showScreen('battle');
  renderBattle(true);
  sfx.deal();
}

function drawCards(n, dealing = false) {
  for (let i = 0; i < n; i++) {
    if (!S.drawPile.length) {
      if (!S.discard.length) return;
      S.drawPile = shuffle(S.discard);
      S.discard = [];
      S.log = 'Discard shuffled back into the deck.';
    }
    S.hand.push(S.drawPile.pop());
  }
  if (!dealing) sfx.deal();
}

function playCard(index) {
  if (S.screen !== 'battle' || S.busy) return;
  const id = S.hand[index];
  if (!id) return;
  const card = CARD_BY_ID[id];
  if (card.cost > S.steam) {
    sfx.denied();
    S.log = `Not enough steam for ${card.name} — it costs ${card.cost}.`;
    renderBattle();
    return;
  }
  S.hand.splice(index, 1);
  S.discard.push(id);
  S.steam -= card.cost;
  S.cardsPlayed++;
  S.servedId = id;

  // Chain: same flavour again this turn stacks bonus damage.
  S.chainStep = S.chainFlavour === card.flavour ? S.chainStep + 1 : 1;
  S.chainFlavour = card.flavour;
  S.biggestChain = Math.max(S.biggestChain, S.chainStep);
  const chainBonus = (S.chainStep - 1) * 2;
  const craved = card.flavour === craving();
  let dmg = card.dmg + chainBonus;
  if (craved) dmg = Math.round(dmg * 1.5);

  const absorbed = Math.min(S.shell, dmg);
  S.shell -= absorbed;
  const dealt = dmg - absorbed;
  S.rivalHp = Math.max(0, S.rivalHp - dealt);
  S.score += dealt * 10 + (craved ? 25 : 0) + chainBonus * 5;

  if (card.block) { S.armour += card.block; }
  if (card.heal) { S.playerHp = Math.min(S.playerMax, S.playerHp + card.heal); }
  if (card.steam) { S.steam += card.steam; }
  if (card.draw) { drawCards(card.draw); }

  const f = FLAVOURS[card.flavour];
  S.log = `${card.name} hits for ${dealt}${absorbed ? ` (${absorbed} soaked by shell)` : ''}` +
    `${craved ? ' — CRAVED +50%!' : ''}${chainBonus ? ` Chain ×${S.chainStep} +${chainBonus}!` : ''}`;
  if (S.coach === 0) S.coach = 1;
  else if (S.coach === 1 && S.chainStep >= 2) S.coach = 2;

  sfx.play();
  if (S.chainStep >= 2) sfx.chain(S.chainStep);
  if (craved) sfx.craved();
  if (card.heal) sfx.heal();
  if (card.block) sfx.block();
  floatNum(118, 196, `-${dealt}`, craved ? '#ffd60a' : '#ffffff');
  burst(170, 250, [f.colour, '#ffd166', '#ffffff'], craved ? 26 : 15);
  const art = $('rival-art');
  art.classList.remove('hurt'); void art.offsetWidth; art.classList.add('hurt');
  renderBattle();

  if (S.rivalHp <= 0) {
    S.busy = true;
    setTimeout(() => endBattle(true), 750);
  }
}

function endTurn() {
  if (S.screen !== 'battle' || S.busy) return;
  S.busy = true;
  const move = intent();
  S.discard.push(...S.hand);
  S.hand = [];
  renderBattle();

  setTimeout(() => {
    if (move.kind === 'chomp') {
      const absorbed = Math.min(S.armour, move.n);
      S.armour -= absorbed;
      const dealt = move.n - absorbed;
      S.playerHp = Math.max(0, S.playerHp - dealt);
      S.log = `${rival().name} CHOMPS for ${dealt}${absorbed ? ` — your apron soaked ${absorbed}` : ''}!`;
      sfx.chomp();
      if (dealt) { sfx.hurt(); shakeStage(); floatNum(104, 500, `-${dealt}`, '#ff8fa3'); burst(150, 560, ['#ff4d3d', '#ffd166'], 18); }
      else floatNum(104, 500, 'BLOCKED', '#aee9ff');
    } else if (move.kind === 'gobble') {
      S.rivalHp = Math.min(rival().hp, S.rivalHp + move.n);
      S.log = `${rival().name} gobbles a snack and heals ${move.n}. Burst it down!`;
      sfx.gobble();
      floatNum(118, 196, `+${move.n}`, '#b8d62e');
    } else {
      S.shell += move.n;
      S.log = `${rival().name} grows a shell (+${move.n}). Craved dishes crack it fastest.`;
      sfx.block();
      floatNum(118, 196, `SHELL +${move.n}`, '#aee9ff');
    }
    renderBattle();

    if (S.playerHp <= 0) { setTimeout(() => endBattle(false), 800); return; }

    setTimeout(() => {
      S.turn++; S.turnsTotal++;
      S.intentIdx++; S.cravingIdx++;
      S.steam = 3; S.armour = 0;
      S.chainFlavour = null; S.chainStep = 0;
      S.servedId = null;
      if (S.coach === 1) S.coach = 2;
      else if (S.coach === 2) S.coach = 3;
      drawCards(5);
      S.log += ` Turn ${S.turn}: craving ${FLAVOURS[craving()].label} now.`;
      S.busy = false;
      renderBattle(true);
      sfx.deal();
    }, 650);
  }, 420);
}

function renderBattle(dealing = false) {
  const r = rival();
  mapNodes($('map-nodes'), S.rivalIdx, S.rivalIdx - 1);
  $('turn-pill').innerHTML = `TURN <b>${S.turn}</b>`;
  $('score-pill').innerHTML = `SCORE <b>${S.score}</b>`;
  $('rival-art').innerHTML = monsterArt(r, S.rivalHp <= r.hp * 0.3 ? 'hurt' : 'idle');
  $('rival-name').textContent = r.name;
  $('rival-hp-fill').style.width = `${(S.rivalHp / r.hp) * 100}%`;
  $('rival-hp-text').textContent = `♥ ${S.rivalHp} / ${r.hp}`;
  const move = intent();
  const ib = $('intent-badge');
  ib.textContent = `NEXT: ${INTENT_LABEL[move.kind](move.n)}`;
  ib.className = 'badge intent' + (move.kind === 'chomp' ? '' : ' safe');
  const f = FLAVOURS[craving()];
  const cb = $('craving-badge');
  cb.textContent = `CRAVES ${f.shape} ${f.label} +50%`;
  cb.style.background = f.colour;
  const sb = $('shell-badge');
  sb.style.display = S.shell ? '' : 'none';
  sb.textContent = `SHELL ${S.shell}`;

  $('opp-hand').innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="back" style="transform:rotate(${(i - 2) * 7}deg) translateY(${Math.abs(i - 2) * 7}px)">${cardBackArt()}</span>`).join('');

  $('served').innerHTML = S.servedId
    ? `<div class="card">${cardHTML(CARD_BY_ID[S.servedId], CARD_BY_ID[S.servedId].flavour === craving())}</div>` : '';
  const flames = '●'.repeat(Math.min(4, S.chainStep)) + '○'.repeat(Math.max(0, 4 - S.chainStep));
  $('chain-flames').textContent = flames;
  $('chain-text').textContent = S.chainStep >= 2
    ? `CHAIN ×${S.chainStep} ${FLAVOURS[S.chainFlavour].label} — next one +${S.chainStep * 2} dmg!`
    : S.chainStep === 1
      ? `CHAIN ×1 ${FLAVOURS[S.chainFlavour].label} — same flavour again = +2 dmg`
      : 'CHAIN ×1 — same flavour again = +2 dmg';
  $('chain-meter').className = 'chain-meter' + (S.chainStep >= 3 ? ' hot' : '');
  $('log-line').textContent = S.log;

  $('player-art').innerHTML = mascotArt(S.playerHp <= 8 ? 'idle' : 'happy');
  $('player-hp-fill').style.width = `${(S.playerHp / S.playerMax) * 100}%`;
  $('player-hp-text').textContent = `♥ ${S.playerHp} / ${S.playerMax}`;
  $('steam-pips').innerHTML = Array.from({ length: Math.max(3, S.steam) }, (_, i) =>
    `<span class="pip${i < S.steam ? ' full' : ''}"></span>`).join('');
  $('armour-line').textContent = S.armour ? `APRON ${S.armour}` : '';

  const hand = $('hand');
  hand.innerHTML = '';
  S.hand.forEach((id, i) => {
    const card = CARD_BY_ID[id];
    const playable = card.cost <= S.steam && !S.busy;
    const b = cardButton(card, {
      craved: card.flavour === craving(),
      cls: (playable ? 'playable' : 'unaffordable') + (dealing ? ' dealing' : ''),
      onClick: () => playCard(i),
    });
    if (dealing) b.style.animationDelay = `${i * 0.07}s`;
    b.title = `Press ${i + 1}`;
    hand.appendChild(b);
  });
  $('deck-count').textContent = S.drawPile.length;
  $('discard-count').textContent = S.discard.length;
  $('end-turn').disabled = S.busy;

  const coach = $('coach');
  const coachLines = [
    'Serve a dish! The rival <b>CRAVES</b> the flavour on its badge — craved dishes deal <b>+50%</b>.',
    'Now serve the <b>same flavour again</b> to build a <b>CHAIN</b> for bonus damage.',
    'Watch the red <b>NEXT</b> badge: armour up before a CHOMP, then press <b>END TURN</b>.',
  ];
  if (S.rivalIdx === 0 && S.coach < 3 && S.screen === 'battle') {
    coach.innerHTML = coachLines[S.coach];
    coach.style.display = '';
  } else {
    coach.style.display = 'none';
  }
}

// ---------- end of battle ----------
function endBattle(won) {
  S.won = won;
  S.busy = false;
  if (won) {
    S.score += 300 + S.playerHp * 10 + (S.rivalIdx === RIVALS.length - 1 ? 1000 : 0);
    sfx.win();
    burst(640, 220, ['#ffd60a', '#ff7ab8', '#6fd3ff', '#b8d62e'], 42);
  } else {
    sfx.lose();
  }
  try {
    const best = Number(localStorage.getItem('kaiju-snack-best') || 0);
    if (S.score > best) localStorage.setItem('kaiju-snack-best', String(S.score));
  } catch { /* offline file */ }

  const final = S.rivalIdx === RIVALS.length - 1;
  S.draft = won && !final ? shuffle(DRAFT_POOL).slice(0, 3) : [];
  S.draftPicked = null;
  renderEnd();
  showScreen('end');
}

function renderEnd() {
  const r = rival();
  const final = S.rivalIdx === RIVALS.length - 1;
  $('end-art').innerHTML = S.won ? monsterArt(r, 'dizzy') : mascotArt('idle');
  const title = $('end-title');
  title.textContent = S.won ? (final ? 'CHAMPION!' : 'YOU WIN!') : 'STALL CLOSED…';
  title.className = 'end-title' + (S.won ? '' : ' defeat');
  const stars = S.won ? (S.playerHp >= 22 ? 3 : S.playerHp >= 12 ? 2 : 1) : 0;
  $('end-stars').innerHTML = S.won
    ? '★'.repeat(stars) + `<span class="dim">${'★'.repeat(3 - stars)}</span>` : '';
  $('end-sub').textContent = S.won
    ? final
      ? 'Emperor Umami bows to your cooking. The Golden Stall — and the whole night market — is yours!'
      : `${r.name} is stuffed, dizzy and delighted. Stop ${S.rivalIdx + 1} of 5 is yours.`
    : `${r.name} chomped your reputation to zero. The stall shutters rattle down… but a good chef always reopens.`;
  $('end-stats').innerHTML = `
    <div class="stat"><div class="v">${S.score}</div><div class="k">SCORE</div></div>
    <div class="stat"><div class="v">${S.cardsPlayed}</div><div class="k">DISHES SERVED</div></div>
    <div class="stat"><div class="v">×${S.biggestChain}</div><div class="k">BIGGEST CHAIN</div></div>
    <div class="stat"><div class="v">${S.deck.length}</div><div class="k">DECK SIZE</div></div>`;
  mapNodes($('end-map-nodes'), S.won ? S.rivalIdx + 1 : S.rivalIdx, S.won ? S.rivalIdx : S.rivalIdx - 1);

  const zone = $('draft-zone');
  const cardsEl = $('draft-cards');
  const actions = $('end-actions');
  cardsEl.innerHTML = '';
  actions.innerHTML = '';

  if (S.won && !final) {
    $('draft-title').textContent = 'PICK 1 DISH FOR YOUR DECK';
    $('draft-sub').textContent = `It joins your deck for ${RIVALS[S.rivalIdx + 1].name}. Or skip for +6 reputation.`;
    S.draft.forEach((id) => {
      const b = cardButton(CARD_BY_ID[id], {
        cls: S.draftPicked === id ? 'picked' : '',
        onClick: () => { S.draftPicked = id; sfx.click(); renderEnd(); },
      });
      cardsEl.appendChild(b);
    });
    const skip = document.createElement('button');
    skip.className = 'btn ghost';
    skip.textContent = 'SKIP · +6 ♥';
    skip.onclick = () => { S.draftPicked = 'skip'; sfx.heal(); renderEnd(); };
    actions.appendChild(skip);
    const next = document.createElement('button');
    next.className = 'btn primary';
    next.textContent = `NEXT: ${RIVALS[S.rivalIdx + 1].name} ▸`;
    next.disabled = !S.draftPicked;
    next.onclick = () => {
      if (S.draftPicked === 'skip') S.playerHp = Math.min(S.playerMax, S.playerHp + 6);
      else { S.deck.push(S.draftPicked); S.playerHp = Math.min(S.playerMax, S.playerHp + 4); }
      S.rivalIdx++;
      sfx.deal();
      startBattle();
    };
    actions.appendChild(next);
  } else if (S.won && final) {
    $('draft-title').textContent = 'THE GOLDEN STALL IS YOURS';
    $('draft-sub').textContent = 'Five rivals fed, five stops conquered. Run it again for a higher score.';
    const again = document.createElement('button');
    again.className = 'btn primary';
    again.textContent = '↻ NEW RUN';
    again.onclick = startRun;
    actions.appendChild(again);
    const home = document.createElement('button');
    home.className = 'btn ghost';
    home.textContent = 'TITLE';
    home.onclick = renderTitle;
    actions.appendChild(home);
  } else {
    cardsEl.innerHTML = `<div style="width:252px;margin:0 auto">${monsterArt(r, 'happy')}</div>
      <div class="name-plate" style="margin-top:2px">${r.name} WINS THIS STOP</div>`;
    $('draft-title').textContent = 'THE MONSTER IS STILL HUNGRY';
    $('draft-sub').textContent = 'Retry this stop with your deck intact, or restart the whole market run.';
    const retry = document.createElement('button');
    retry.className = 'btn primary';
    retry.textContent = `↻ RETRY ${r.name}`;
    retry.onclick = () => { S.playerHp = Math.max(18, S.hpAtBattleStart); startBattle(); };
    actions.appendChild(retry);
    const restart = document.createElement('button');
    restart.className = 'btn ghost';
    restart.textContent = 'RESTART RUN';
    restart.onclick = startRun;
    actions.appendChild(restart);
    const home = document.createElement('button');
    home.className = 'btn ghost';
    home.textContent = 'TITLE';
    home.onclick = renderTitle;
    actions.appendChild(home);
  }
  zone.style.display = '';
}

// ---------- screenshot staging (real states of the real game) ----------
function stageShot(name) {
  if (name === 'battle') {
    S.rivalIdx = 2; S.playerHp = 22; S.rivalHp = 17; S.shell = 0; S.armour = 6;
    S.turn = 4; S.steam = 2; S.intentIdx = 1; S.cravingIdx = 0; // CHOMP 9, craves SPICY
    S.chainFlavour = 'spicy'; S.chainStep = 3; S.biggestChain = 3;
    S.hand = ['volcano-ramen', 'chili-churro', 'mochi-meteor', 'pickle-lightning', 'garlic-shield'];
    S.drawPile = new Array(7).fill('bubble-bomb');
    S.discard = new Array(6).fill('ginger-snap');
    S.servedId = 'kimchi-kite';
    S.score = 1240; S.cardsPlayed = 11; S.coach = 3;
    S.log = 'Chain ×3! Volcano Ramen is CRAVED — serve it for +50% before the CHOMP 9!';
    showScreen('battle');
    renderBattle();
  } else if (name === 'victory') {
    S.rivalIdx = 1; S.won = true; S.playerHp = 24; S.score = 2180;
    S.cardsPlayed = 19; S.biggestChain = 4;
    S.deck = [...STARTER_DECK, 'berry-blizzard'];
    S.draft = ['soy-tsunami', 'honey-hammer', 'tamarind-tornado'];
    S.draftPicked = 'soy-tsunami';
    renderEnd();
    showScreen('end');
  } else if (name === 'defeat') {
    S.rivalIdx = 3; S.won = false; S.playerHp = 0; S.score = 1640;
    S.cardsPlayed = 26; S.biggestChain = 3;
    S.deck = [...STARTER_DECK, 'berry-blizzard', 'durian-drop', 'lemon-laser'];
    renderEnd();
    showScreen('end');
  } else {
    renderTitle();
  }
}

// ---------- wiring ----------
$('btn-start').addEventListener('click', () => { sfx.click(); startRun(); });
$('end-turn').addEventListener('click', endTurn);
const toggleHelp = (on) => $('help').classList.toggle('on', on);
$('btn-help').addEventListener('click', () => toggleHelp(true));
$('btn-help2').addEventListener('click', () => toggleHelp(true));
$('btn-close-help').addEventListener('click', () => toggleHelp(false));
$('btn-mute').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btn-mute').textContent = isMuted() ? '✕' : '♪';
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') toggleHelp(!$('help').classList.contains('on'));
  else if (e.key === 'm' || e.key === 'M') $('btn-mute').click();
  else if (e.key === 'Escape') toggleHelp(false);
  else if (S.screen === 'battle' && /^[1-9]$/.test(e.key)) playCard(Number(e.key) - 1);
  else if (S.screen === 'battle' && e.key === ' ') { e.preventDefault(); endTurn(); }
  else if (e.key === 'r' || e.key === 'R') startRun();
  else if (S.screen === 'title' && e.key === 'Enter') startRun();
});

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  $('stage').style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

stageShot(params.get('shot') || 'title');
