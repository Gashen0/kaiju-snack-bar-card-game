// Kaiju Snack Bar — all art is hand-drawn inline SVG, no image files.
// Bold shapes and thick outlines so dishes and monsters read at thumbnail size.

const ink = '#22303c';
const bowl = (fill, top) =>
  `<path d="M14 52 h72 l-8 26 a10 10 0 0 1 -10 7 H32 a10 10 0 0 1 -10 -7 Z" fill="${fill}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>${top}`;
const steam = (x, c = '#ffffff') =>
  `<path d="M${x} 34 q-6 -8 0 -14 q6 -6 0 -13" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;

export const FOOD_ART = {
  ramen: () => `<svg viewBox="0 0 100 100">${steam(34)}${steam(52)}${steam(68)}${bowl('#ff4d3d', '<ellipse cx="50" cy="52" rx="36" ry="8" fill="#ffd166" stroke="#22303c" stroke-width="4"/><circle cx="38" cy="50" r="7" fill="#fff"/><circle cx="38" cy="50" r="3.5" fill="#ff9f1c"/><path d="M58 44 q8 -6 14 2" stroke="#2ec4b6" stroke-width="6" fill="none" stroke-linecap="round"/>')}</svg>`,
  churro: () => `<svg viewBox="0 0 100 100"><g transform="rotate(24 50 50)"><rect x="38" y="10" width="24" height="80" rx="12" fill="#e8a24d" stroke="${ink}" stroke-width="4"/><path d="M46 14 v72 M54 14 v72" stroke="#b96f24" stroke-width="4"/></g><path d="M74 18 q14 4 8 18 q-4 10 -16 6 q6 -12 8 -24Z" fill="#ff4d3d" stroke="${ink}" stroke-width="4"/></svg>`,
  pepper: () => `<svg viewBox="0 0 100 100"><path d="M30 22 q34 -10 40 20 q5 28 -22 44 q-14 8 -24 -2 q14 -8 12 -24 q-2 -20 -6 -38Z" fill="#ff4d3d" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M30 22 q-4 -12 10 -14 q10 6 4 16Z" fill="#2ec4b6" stroke="${ink}" stroke-width="4"/><circle cx="52" cy="46" r="5" fill="#ffd166"/></svg>`,
  whirl: () => `<svg viewBox="0 0 100 100"><path d="M50 88 a38 38 0 1 1 38 -38 a30 30 0 1 0 -30 30 a21 21 0 1 1 21 -21 a13 13 0 1 0 -13 13" fill="none" stroke="#7ed957" stroke-width="11" stroke-linecap="round"/><path d="M50 88 a38 38 0 1 1 38 -38" fill="none" stroke="${ink}" stroke-width="3" opacity=".25"/></svg>`,
  cookie: () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="38" fill="#d98a3d" stroke="${ink}" stroke-width="4"/><circle cx="36" cy="40" r="5" fill="#7a4310"/><circle cx="62" cy="34" r="5" fill="#7a4310"/><circle cx="58" cy="62" r="6" fill="#7a4310"/><circle cx="34" cy="66" r="4" fill="#7a4310"/><path d="M50 14 l6 12 l-10 4 l8 10" fill="none" stroke="${ink}" stroke-width="4"/></svg>`,
  mochi: () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="34" fill="#ffb3d9" stroke="${ink}" stroke-width="4"/><ellipse cx="38" cy="44" rx="12" ry="7" fill="#fff" opacity=".8"/><path d="M50 24 q2 -14 16 -16 q0 14 -12 18Z" fill="#2ec4b6" stroke="${ink}" stroke-width="4"/><circle cx="42" cy="60" r="4" fill="${ink}"/><circle cx="60" cy="60" r="4" fill="${ink}"/><path d="M44 72 q7 6 14 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  boba: () => `<svg viewBox="0 0 100 100"><path d="M28 26 h44 l-5 62 a6 6 0 0 1 -6 5 H39 a6 6 0 0 1 -6 -5Z" fill="#f7c98b" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M58 8 L46 40" stroke="#ff7ab8" stroke-width="10" stroke-linecap="round"/><circle cx="42" cy="80" r="6" fill="#4a2c14"/><circle cx="56" cy="84" r="6" fill="#4a2c14"/><circle cx="50" cy="70" r="6" fill="#4a2c14"/><path d="M28 44 h43" stroke="#fff" stroke-width="7" opacity=".7"/></svg>`,
  cloud: () => `<svg viewBox="0 0 100 100"><path d="M28 66 a16 16 0 0 1 2 -32 a20 20 0 0 1 38 -6 a15 15 0 0 1 12 38Z" fill="#ffc7e3" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M50 66 L44 94" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="48" r="4" fill="${ink}"/><circle cx="60" cy="48" r="4" fill="${ink}"/></svg>`,
  ham: () => `<svg viewBox="0 0 100 100"><path d="M26 30 a26 24 0 1 1 30 34 l14 12 a9 9 0 1 0 12 -12 l-12 -13 a26 24 0 0 0 -44 -21Z" fill="#ff8fa3" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="42" cy="42" rx="12" ry="8" fill="#ffd166" opacity=".9"/></svg>`,
  berry: () => `<svg viewBox="0 0 100 100"><circle cx="38" cy="58" r="22" fill="#6a4cff" stroke="${ink}" stroke-width="4"/><circle cx="64" cy="44" r="18" fill="#ff4d7e" stroke="${ink}" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#4361ee" stroke="${ink}" stroke-width="4"/><path d="M50 22 l4 10 M30 16 l2 10 M72 14 l-2 10" stroke="#aee9ff" stroke-width="5" stroke-linecap="round"/></svg>`,
  pickle: () => `<svg viewBox="0 0 100 100"><g transform="rotate(28 50 50)"><rect x="34" y="8" width="32" height="84" rx="16" fill="#57a639" stroke="${ink}" stroke-width="4"/><circle cx="46" cy="30" r="4" fill="#cdeac0"/><circle cx="56" cy="52" r="4" fill="#cdeac0"/><circle cx="45" cy="72" r="4" fill="#cdeac0"/></g><path d="M78 8 L62 38 h12 L58 66 L86 30 H72Z" fill="#ffd60a" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/></svg>`,
  lemon: () => `<svg viewBox="0 0 100 100"><path d="M18 58 a34 30 0 0 1 64 0 Z" fill="#ffd60a" stroke="${ink}" stroke-width="4"/><path d="M14 58 h72 l-6 16 H20Z" fill="#e8a24d" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M50 12 L40 34 h10 L38 52 L62 28 H50Z" fill="#fff3b0" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/></svg>`,
  yuzu: () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="32" fill="#f4d35e" stroke="${ink}" stroke-width="4"/><circle cx="50" cy="58" r="22" fill="#fdf0b3"/><path d="M50 36 v44 M28 58 h44 M35 43 l30 30 M65 43 L35 73" stroke="#e0aa3e" stroke-width="4"/><path d="M50 26 q0 -14 14 -16 q2 14 -10 18Z" fill="#2ec4b6" stroke="${ink}" stroke-width="4"/></svg>`,
  tornado: () => `<svg viewBox="0 0 100 100"><path d="M16 16 h68 q-6 14 -20 18 q10 8 2 16 q-16 4 -24 14 q6 8 -2 14 q-8 8 -2 14 l-8 2 q-6 -12 4 -20 q-12 -6 -6 -16 q14 -6 22 -14 q-16 -4 -20 -14 q-12 -2 -14 -14Z" fill="#c98a4b" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/></svg>`,
  plum: () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="34" fill="#7b2d8b" stroke="${ink}" stroke-width="4"/><path d="M50 26 q-4 30 0 64" stroke="#5a1f68" stroke-width="5" fill="none"/><ellipse cx="36" cy="44" rx="10" ry="14" fill="#c77dff" opacity=".8"/><path d="M50 24 q4 -14 18 -14 q-2 14 -14 16Z" fill="#2ec4b6" stroke="${ink}" stroke-width="4"/></svg>`,
  truffle: () => `<svg viewBox="0 0 100 100"><path d="M22 62 a30 26 0 0 1 56 0 l6 18 H16Z" fill="#5a3a22" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="52" r="6" fill="#8a5a33"/><circle cx="62" cy="46" r="5" fill="#8a5a33"/><path d="M78 30 l12 -12 M84 44 h12" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/></svg>`,
  wave: () => `<svg viewBox="0 0 100 100"><path d="M8 78 q14 -34 38 -40 q26 -6 34 14 q6 16 -8 20 q-12 3 -14 -8 q-1 -9 8 -10" fill="none" stroke="#4361ee" stroke-width="13" stroke-linecap="round"/><path d="M8 90 q14 -10 28 0 q14 10 28 0 q14 -10 28 0" fill="none" stroke="#6fd3ff" stroke-width="8" stroke-linecap="round"/></svg>`,
  dumpling: () => `<svg viewBox="0 0 100 100">${steam(38)}${steam(60)}<path d="M14 66 a36 26 0 0 1 72 0 q-10 10 -18 2 q-8 10 -18 2 q-10 8 -18 -2 q-8 8 -18 -2Z" fill="#fff3d6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M34 50 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0" fill="none" stroke="#e0aa3e" stroke-width="5" stroke-linecap="round"/></svg>`,
  mushroom: () => `<svg viewBox="0 0 100 100"><path d="M12 52 a38 32 0 0 1 76 0Z" fill="#9b6bff" stroke="${ink}" stroke-width="4"/><circle cx="36" cy="36" r="7" fill="#fff"/><circle cx="62" cy="28" r="5" fill="#fff"/><path d="M38 52 h24 l5 34 H33Z" fill="#fff3d6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="46" cy="68" r="3.5" fill="${ink}"/><circle cx="58" cy="68" r="3.5" fill="${ink}"/></svg>`,
  bread: () => `<svg viewBox="0 0 100 100"><path d="M50 10 l34 10 v30 q0 30 -34 42 q-34 -12 -34 -42 V20Z" fill="#e8a24d" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M50 22 l22 7 v21 q0 20 -22 29 q-22 -9 -22 -29 V29Z" fill="#ffd166"/><path d="M38 44 h24 M38 58 h24" stroke="#b96f24" stroke-width="6" stroke-linecap="round"/></svg>`,
  durian: () => `<svg viewBox="0 0 100 100"><path d="M50 14 l7 12 l14 -6 l2 15 l15 2 l-6 13 l13 8 l-12 9 l8 13 l-15 2 l2 15 l-14 -5 l-6 13 l-8 -12 l-14 6 l-1 -15 l-15 -3 l7 -13 l-12 -9 l13 -8 l-7 -13 l15 -1 l-1 -15 l14 6Z" fill="#7a9a2e" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="52" r="4" fill="${ink}"/><circle cx="60" cy="52" r="4" fill="${ink}"/></svg>`,
  matcha: () => `<svg viewBox="0 0 100 100">${steam(50)}${bowl('#57a639', '<ellipse cx="50" cy="52" rx="36" ry="8" fill="#a7d46f" stroke="#22303c" stroke-width="4"/><path d="M38 50 q12 -8 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>')}</svg>`,
  kite: () => `<svg viewBox="0 0 100 100"><path d="M50 6 L84 42 L50 84 L16 42Z" fill="#ff4d3d" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M50 6 v78 M16 42 h68" stroke="#ffd166" stroke-width="5"/><path d="M50 84 q-10 10 2 14" stroke="${ink}" stroke-width="4" fill="none"/></svg>`,
  volcano: () => `<svg viewBox="0 0 100 100"><path d="M28 90 L42 40 h16 L72 90Z" fill="#8a5a33" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M42 40 q8 14 16 0 q-2 18 -8 24 q-6 -6 -8 -24Z" fill="#b8d62e"/><circle cx="50" cy="24" r="9" fill="#d9ed92" stroke="${ink}" stroke-width="4"/><circle cx="34" cy="14" r="6" fill="#d9ed92" stroke="${ink}" stroke-width="3"/><circle cx="68" cy="12" r="5" fill="#d9ed92" stroke="${ink}" stroke-width="3"/></svg>`,
};

export function foodArt(key) {
  return (FOOD_ART[key] || FOOD_ART.dumpling)();
}

// A rival monster-chef: round body, belly, chef hat, horns by kind, big eyes,
// toothy grin. `mood` = idle | hurt | happy | dizzy.
export function monsterArt(rival, mood = 'idle') {
  const eye = mood === 'dizzy'
    ? '<path d="M62 78 l14 14 M76 78 L62 92 M124 78 l14 14 M138 78 l-14 14" stroke="#22303c" stroke-width="6" stroke-linecap="round"/>'
    : `<circle cx="69" cy="85" r="13" fill="#fff"/><circle cx="131" cy="85" r="13" fill="#fff"/><circle cx="${mood === 'hurt' ? 69 : 72}" cy="${mood === 'hurt' ? 82 : 87}" r="6.5" fill="#22303c"/><circle cx="${mood === 'hurt' ? 131 : 134}" cy="${mood === 'hurt' ? 82 : 87}" r="6.5" fill="#22303c"/>`;
  const mouth = mood === 'happy'
    ? '<path d="M74 118 q26 24 52 0 q-6 26 -26 26 q-20 0 -26 -26Z" fill="#7a2e2e" stroke="#22303c" stroke-width="4"/><path d="M86 122 l6 10 l6 -10 M104 124 l6 10 l6 -10" fill="#fff"/>'
    : mood === 'hurt'
      ? '<ellipse cx="100" cy="128" rx="15" ry="11" fill="#7a2e2e" stroke="#22303c" stroke-width="4"/>'
      : '<path d="M72 120 q28 16 56 0" fill="none" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M84 126 l5 11 l6 -9 M108 128 l5 11 l6 -10" fill="#fff" stroke="#22303c" stroke-width="2.5"/>';
  const horns = {
    antennae: '<path d="M64 44 q-18 -26 -34 -28 M136 44 q18 -26 34 -28" fill="none" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="15" r="10" fill="#ffd166" stroke="#22303c" stroke-width="4"/><circle cx="172" cy="15" r="10" fill="#ffd166" stroke="#22303c" stroke-width="4"/>',
    fins: '<path d="M38 66 q-30 -6 -34 -34 q26 2 38 22Z M162 66 q30 -6 34 -34 q-26 2 -38 22Z" fill="#2ec4b6" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/>',
    flames: '<path d="M52 42 q-8 -26 10 -38 q2 16 12 22 q10 -14 6 -30 q20 16 12 42Z M148 42 q8 -26 -10 -38 q-2 16 -12 22 q-10 -14 -6 -30 q-20 16 -12 42Z" fill="#ff9f1c" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/>',
    ice: '<path d="M54 44 L40 6 l26 22 L76 2 l14 36Z M146 44 L160 6 l-26 22 L124 2 l-14 36Z" fill="#c9f2ff" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/>',
    crown: '<path d="M62 40 L56 6 l24 18 L100 0 l20 24 L144 6 l-6 34Z" fill="#ffd60a" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="30" r="7" fill="#ff4d7e"/>',
  }[rival.horn] || '';
  return `<svg viewBox="0 0 200 200" class="monster-svg" aria-hidden="true">
    ${horns}
    <ellipse cx="100" cy="118" rx="76" ry="74" fill="${rival.colour}" stroke="#22303c" stroke-width="5"/>
    <ellipse cx="100" cy="146" rx="42" ry="40" fill="${rival.belly}"/>
    <path d="M58 58 a24 20 0 0 1 20 -26 a26 22 0 0 1 44 0 a24 20 0 0 1 20 26 q2 14 -12 14 H70 q-14 0 -12 -14Z" fill="#ffffff" stroke="#22303c" stroke-width="4"/>
    <rect x="66" y="66" width="68" height="13" rx="6" fill="#ffffff" stroke="#22303c" stroke-width="4"/>
    ${eye}${mouth}
    <circle cx="48" cy="112" r="10" fill="#ff8fa3" opacity=".75"/><circle cx="152" cy="112" r="10" fill="#ff8fa3" opacity=".75"/>
    <path d="M30 140 q-18 8 -14 26 M170 140 q18 8 14 26" fill="none" stroke="#22303c" stroke-width="9" stroke-linecap="round"/>
  </svg>`;
}

// The player's mascot: a tiny round chef-cat who runs the stall.
export function mascotArt(mood = 'idle') {
  return `<svg viewBox="0 0 200 200" class="monster-svg" aria-hidden="true">
    <path d="M52 62 L40 22 l36 22 M148 62 l12 -40 l-36 22" fill="#ffb84d" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="118" rx="72" ry="70" fill="#ffb84d" stroke="#22303c" stroke-width="5"/>
    <ellipse cx="100" cy="148" rx="38" ry="36" fill="#fff1d6"/>
    <path d="M60 58 a22 18 0 0 1 18 -24 a24 20 0 0 1 44 0 a22 18 0 0 1 18 24 q2 12 -10 12 H70 q-12 0 -10 -12Z" fill="#fff" stroke="#22303c" stroke-width="4"/>
    <rect x="68" y="64" width="64" height="12" rx="6" fill="#fff" stroke="#22303c" stroke-width="4"/>
    <circle cx="72" cy="104" r="7" fill="#22303c"/><circle cx="128" cy="104" r="7" fill="#22303c"/>
    <path d="M92 118 h16 l-8 9Z" fill="#ff7ab8" stroke="#22303c" stroke-width="3" stroke-linejoin="round"/>
    <path d="${mood === 'happy' ? 'M78 134 q22 18 44 0' : 'M84 134 q16 10 32 0'}" fill="none" stroke="#22303c" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 116 h26 M36 130 l24 -4 M166 116 h-26 M164 130 l-24 -4" stroke="#22303c" stroke-width="4" stroke-linecap="round"/>
    <circle cx="52" cy="126" r="9" fill="#ff8fa3" opacity=".8"/><circle cx="148" cy="126" r="9" fill="#ff8fa3" opacity=".8"/>
  </svg>`;
}

export function cardBackArt() {
  return `<svg viewBox="0 0 100 140" aria-hidden="true">
    <rect x="4" y="4" width="92" height="132" rx="12" fill="#173f4d" stroke="#ffd166" stroke-width="4"/>
    <circle cx="50" cy="62" r="26" fill="none" stroke="#ffd166" stroke-width="4"/>
    <path d="M32 66 a18 14 0 0 1 36 0Z" fill="#ffd166"/>
    <path d="M26 82 h48" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 40 q-5 -8 0 -13 M58 40 q-5 -8 0 -13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <text x="50" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#ffd166" font-family="Arial Black, Arial">KAIJU</text>
  </svg>`;
}
