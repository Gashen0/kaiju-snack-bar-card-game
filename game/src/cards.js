// Kaiju Snack Bar — card catalogue, flavours and rival chefs.
// Every dish is an original invention for this game. A card's flavour is told
// apart by colour AND shape (triangle / circle / diamond / square), never by
// text alone, so a hand reads at thumbnail size.

export const FLAVOURS = {
  spicy: { label: 'SPICY', shape: '▲', colour: '#ff4d3d', dark: '#a11f14', soft: '#ffe3dc' },
  sweet: { label: 'SWEET', shape: '●', colour: '#ff7ab8', dark: '#a83a72', soft: '#ffe6f2' },
  sour:  { label: 'SOUR',  shape: '◆', colour: '#b8d62e', dark: '#5f7a10', soft: '#f2f8d8' },
  umami: { label: 'UMAMI', shape: '■', colour: '#9b6bff', dark: '#5530a8', soft: '#ece4ff' },
};

// The craving wheel: a rival who craves SPICY is weak to it this turn.
export const CRAVING_ORDER = ['spicy', 'sweet', 'sour', 'umami'];

// cost = steam. dmg = flavour damage to the rival's reputation.
// block = apron armour, heal, draw, steam = bonus steam, chain = extra chain step.
export const CARDS = [
  { id: 'volcano-ramen',    name: 'Volcano Ramen',     flavour: 'spicy', cost: 2, dmg: 9,  art: 'ramen',    rarity: 'rare',   text: 'Erupts for 9. Craved? +50%.' },
  { id: 'chili-churro',     name: 'Chili Churro',      flavour: 'spicy', cost: 1, dmg: 5,  art: 'churro',   rarity: 'common', text: 'Sweet heat, 5 damage.' },
  { id: 'pepper-comet',     name: 'Pepper Comet',      flavour: 'spicy', cost: 1, dmg: 4,  art: 'pepper',   rarity: 'common', text: '4 damage. Draw 1.', draw: 1 },
  { id: 'wasabi-whirlpool', name: 'Wasabi Whirlpool',  flavour: 'spicy', cost: 3, dmg: 13, art: 'whirl',    rarity: 'epic',   text: 'A green tidal wave: 13.' },
  { id: 'ginger-snap',      name: 'Ginger Snap Trap',  flavour: 'spicy', cost: 0, dmg: 3,  art: 'cookie',   rarity: 'common', text: 'Free. Snaps for 3.' },
  { id: 'mochi-meteor',     name: 'Mochi Meteor',      flavour: 'sweet', cost: 2, dmg: 8,  art: 'mochi',    rarity: 'rare',   text: '8 damage, +4 armour.', block: 4 },
  { id: 'bubble-bomb',      name: 'Bubble-Tea Bomb',   flavour: 'sweet', cost: 1, dmg: 5,  art: 'boba',     rarity: 'common', text: 'Pearls everywhere: 5.' },
  { id: 'cotton-cloud',     name: 'Cotton-Candy Cloud',flavour: 'sweet', cost: 1, dmg: 2,  art: 'cloud',    rarity: 'common', text: '2 damage, heal 4.', heal: 4 },
  { id: 'honey-hammer',     name: 'Honey Ham Hammer',  flavour: 'sweet', cost: 3, dmg: 12, art: 'ham',      rarity: 'epic',   text: 'Sticky justice: 12.' },
  { id: 'berry-blizzard',   name: 'Berry Blizzard',    flavour: 'sweet', cost: 2, dmg: 7,  art: 'berry',    rarity: 'rare',   text: '7 damage. Draw 1.', draw: 1 },
  { id: 'pickle-lightning', name: 'Pickle Lightning',  flavour: 'sour',  cost: 1, dmg: 6,  art: 'pickle',   rarity: 'common', text: 'Zaps the tongue: 6.' },
  { id: 'lemon-laser',      name: 'Lemon Laser Tart',  flavour: 'sour',  cost: 2, dmg: 9,  art: 'lemon',    rarity: 'rare',   text: 'Sour beam, 9 damage.' },
  { id: 'yuzu-yoyo',        name: 'Yuzu Yo-Yo',        flavour: 'sour',  cost: 0, dmg: 2,  art: 'yuzu',     rarity: 'common', text: 'Free. +1 steam.', steam: 1 },
  { id: 'tamarind-tornado', name: 'Tamarind Tornado',  flavour: 'sour',  cost: 3, dmg: 11, art: 'tornado',  rarity: 'epic',   text: '11 damage, +6 armour.', block: 6 },
  { id: 'plum-punch',       name: 'Plum Punch',        flavour: 'sour',  cost: 1, dmg: 4,  art: 'plum',     rarity: 'common', text: '4 damage, heal 3.', heal: 3 },
  { id: 'truffle-torpedo',  name: 'Truffle Torpedo',   flavour: 'umami', cost: 2, dmg: 10, art: 'truffle',  rarity: 'rare',   text: 'Deep-sea flavour: 10.' },
  { id: 'soy-tsunami',      name: 'Soy Sauce Tsunami', flavour: 'umami', cost: 3, dmg: 14, art: 'wave',     rarity: 'epic',   text: 'The big wave: 14.' },
  { id: 'dumpling-trio',    name: 'Soup Dumpling Trio',flavour: 'umami', cost: 1, dmg: 4,  art: 'dumpling', rarity: 'common', text: '4 damage, heal 2.', heal: 2 },
  { id: 'mushroom-moon',    name: 'Mushroom Moon Pie', flavour: 'umami', cost: 2, dmg: 6,  art: 'mushroom', rarity: 'rare',   text: '6 damage, +8 armour.', block: 8 },
  { id: 'garlic-shield',    name: 'Garlic Bread Shield',flavour: 'umami',cost: 1, dmg: 3,  art: 'bread',    rarity: 'common', text: '3 damage, +7 armour.', block: 7 },
  { id: 'durian-drop',      name: 'Durian Drop',       flavour: 'umami', cost: 2, dmg: 8,  art: 'durian',   rarity: 'rare',   text: '8 damage. Draw 1.', draw: 1 },
  { id: 'matcha-missile',   name: 'Matcha Missile',    flavour: 'sweet', cost: 2, dmg: 8,  art: 'matcha',   rarity: 'rare',   text: 'Ceremonial strike: 8.' },
  { id: 'kimchi-kite',      name: 'Kimchi Kite',       flavour: 'spicy', cost: 2, dmg: 7,  art: 'kite',     rarity: 'rare',   text: '7 damage, +5 armour.', block: 5 },
  { id: 'vinegar-volcano',  name: 'Vinegar Volcano',   flavour: 'sour',  cost: 2, dmg: 8,  art: 'volcano',  rarity: 'rare',   text: 'Fizzes for 8. +1 steam.', steam: 1 },
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

// The 12-card starter deck: two of each flavour, cheap enough to chain early.
export const STARTER_DECK = [
  'chili-churro', 'ginger-snap', 'pepper-comet',
  'bubble-bomb', 'cotton-cloud', 'mochi-meteor',
  'pickle-lightning', 'yuzu-yoyo', 'plum-punch',
  'dumpling-trio', 'garlic-shield', 'truffle-torpedo',
];

// Draft pool after each win (the rarer dishes).
export const DRAFT_POOL = CARDS.filter((c) => c.rarity !== 'common').map((c) => c.id);

// Five rival monster-chefs, one per night-market stop. intentCycle is read
// left to right and shown to the player one turn ahead, so every rival move
// can be countered: armour up before a CHOMP, burst before a GOBBLE heal.
export const RIVALS = [
  { name: 'MISO MOTH',        title: 'Stop 1 · Lantern Lane',   hp: 24, colour: '#ffb84d', belly: '#fff1d6', horn: 'antennae',
    craves: ['umami', 'sweet', 'spicy', 'sour'],
    intents: [{ kind: 'chomp', n: 5 }, { kind: 'chomp', n: 6 }, { kind: 'gobble', n: 4 }, { kind: 'chomp', n: 7 }] },
  { name: 'BARON VON BRINE',  title: 'Stop 2 · Pickle Pier',    hp: 28, colour: '#7ed957', belly: '#eaffd6', horn: 'fins',
    craves: ['sour', 'spicy', 'umami', 'sweet'],
    intents: [{ kind: 'chomp', n: 6 }, { kind: 'shield', n: 6 }, { kind: 'chomp', n: 8 }, { kind: 'gobble', n: 5 }] },
  { name: 'MADAME MAGMA',     title: 'Stop 3 · Ember Arcade',   hp: 32, colour: '#ff6b4d', belly: '#ffe0d1', horn: 'flames',
    craves: ['spicy', 'umami', 'sweet', 'sour'],
    intents: [{ kind: 'chomp', n: 7 }, { kind: 'chomp', n: 9 }, { kind: 'shield', n: 8 }, { kind: 'chomp', n: 10 }] },
  { name: 'CAPTAIN COLD-SNAP',title: 'Stop 4 · Frostbite Dock', hp: 36, colour: '#6fd3ff', belly: '#e6f7ff', horn: 'ice',
    craves: ['sweet', 'sour', 'spicy', 'umami'],
    intents: [{ kind: 'shield', n: 8 }, { kind: 'chomp', n: 9 }, { kind: 'gobble', n: 6 }, { kind: 'chomp', n: 11 }] },
  { name: 'EMPEROR UMAMI',    title: 'Final · The Golden Stall',hp: 44, colour: '#b78bff', belly: '#f1e6ff', horn: 'crown',
    craves: ['umami', 'spicy', 'sour', 'sweet'],
    intents: [{ kind: 'chomp', n: 9 }, { kind: 'shield', n: 10 }, { kind: 'chomp', n: 12 }, { kind: 'gobble', n: 8 }, { kind: 'chomp', n: 14 }] },
];

export const INTENT_LABEL = {
  chomp: (n) => `CHOMP ${n}`,
  gobble: (n) => `GOBBLE +${n} HP`,
  shield: (n) => `SHELL +${n}`,
};
