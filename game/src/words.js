// The word-hoard: every word the forge knows, with clues for exact orders,
// categories for kind orders, rhyme groups and anagram sets.
// All words are plain English, 3-7 letters, A-Z only. Nothing is copied
// from any commercial word game: these lists were written for this game.

/** Exact-order words: a clue defines one word (the customer names the meaning). */
export const CLUES = [
  // FEELING
  { w: 'BRAVE', clue: 'fearless when danger comes', cat: 'FEELING' },
  { w: 'HAPPY', clue: 'full of joy', cat: 'FEELING' },
  { w: 'CALM', clue: 'at peace, untroubled', cat: 'FEELING' },
  { w: 'PROUD', clue: 'pleased with yourself', cat: 'FEELING' },
  { w: 'EAGER', clue: 'keen to begin', cat: 'FEELING' },
  { w: 'GENTLE', clue: 'soft and kind', cat: 'FEELING' },
  { w: 'LONELY', clue: 'sad from being alone', cat: 'FEELING' },
  { w: 'JOYFUL', clue: 'bursting with delight', cat: 'FEELING' },
  { w: 'KINDLY', clue: 'in a warm, caring way', cat: 'FEELING' },
  { w: 'WARMTH', clue: 'the cosy heat of kindness', cat: 'FEELING' },
  // ANIMAL
  { w: 'TIGER', clue: 'a striped big cat', cat: 'ANIMAL' },
  { w: 'EAGLE', clue: 'a bird of prey with keen eyes', cat: 'ANIMAL' },
  { w: 'HORSE', clue: 'rides in fields, loves oats', cat: 'ANIMAL' },
  { w: 'WHALE', clue: 'the largest sea mammal', cat: 'ANIMAL' },
  { w: 'SNAKE', clue: 'slides along without legs', cat: 'ANIMAL' },
  { w: 'MOUSE', clue: 'a small squeaking rodent', cat: 'ANIMAL' },
  { w: 'RABBIT', clue: 'a long-eared hopper', cat: 'ANIMAL' },
  { w: 'PANDA', clue: 'a bamboo-eating bear', cat: 'ANIMAL' },
  { w: 'WOLF', clue: 'howls at the moon', cat: 'ANIMAL' },
  { w: 'FROG', clue: 'croaks in ponds', cat: 'ANIMAL' },
  // FOOD
  { w: 'BREAD', clue: 'baked from dough', cat: 'FOOD' },
  { w: 'HONEY', clue: 'made by bees', cat: 'FOOD' },
  { w: 'APPLE', clue: 'keeps the doctor away', cat: 'FOOD' },
  { w: 'CHEESE', clue: 'aged milk, often yellow', cat: 'FOOD' },
  { w: 'PASTA', clue: 'Italian noodles', cat: 'FOOD' },
  { w: 'LEMON', clue: 'a sour yellow fruit', cat: 'FOOD' },
  { w: 'MELON', clue: 'a sweet summer fruit', cat: 'FOOD' },
  { w: 'PIZZA', clue: 'a cheesy Italian pie', cat: 'FOOD' },
  { w: 'SUGAR', clue: 'sweet white crystals', cat: 'FOOD' },
  { w: 'GRAPE', clue: 'a small fruit of the vine', cat: 'FOOD' },
  // PLACE
  { w: 'BEACH', clue: 'sand by the sea', cat: 'PLACE' },
  { w: 'FOREST', clue: 'dense with trees', cat: 'PLACE' },
  { w: 'CASTLE', clue: "a king's stone home", cat: 'PLACE' },
  { w: 'MARKET', clue: 'stalls sell goods here', cat: 'PLACE' },
  { w: 'BRIDGE', clue: 'spans a river', cat: 'PLACE' },
  { w: 'GARDEN', clue: 'flowers grow here', cat: 'PLACE' },
  { w: 'DESERT', clue: 'dry sand, little rain', cat: 'PLACE' },
  { w: 'ISLAND', clue: 'land ringed by water', cat: 'PLACE' },
  { w: 'VILLAGE', clue: 'a small cluster of homes', cat: 'PLACE' },
  { w: 'HARBOR', clue: 'where ships shelter', cat: 'PLACE' },
  // WEATHER
  { w: 'RAINY', clue: 'wet weather', cat: 'WEATHER' },
  { w: 'SUNNY', clue: 'bright and clear', cat: 'WEATHER' },
  { w: 'STORM', clue: 'wild wind and rain', cat: 'WEATHER' },
  { w: 'CLOUD', clue: 'a white puff in the sky', cat: 'WEATHER' },
  { w: 'SNOWY', clue: 'covered in snow', cat: 'WEATHER' },
  { w: 'WINDY', clue: 'a blustery day', cat: 'WEATHER' },
  { w: 'FROST', clue: 'an icy morning coating', cat: 'WEATHER' },
  { w: 'THUNDER', clue: "the sky's loud rumble", cat: 'WEATHER' },
  { w: 'BREEZE', clue: 'a gentle wind', cat: 'WEATHER' },
  { w: 'HUMID', clue: 'sticky, damp air', cat: 'WEATHER' },
  // TOOL
  { w: 'HAMMER', clue: 'drives in nails', cat: 'TOOL' },
  { w: 'CHISEL', clue: 'carves wood and stone', cat: 'TOOL' },
  { w: 'WRENCH', clue: 'grips and turns bolts', cat: 'TOOL' },
  { w: 'LADDER', clue: 'climbs to high places', cat: 'TOOL' },
  { w: 'NEEDLE', clue: 'sews with thread', cat: 'TOOL' },
  { w: 'SCREW', clue: 'twists into wood', cat: 'TOOL' },
  { w: 'PLIERS', clue: 'grips with two jaws', cat: 'TOOL' },
  { w: 'SAW', clue: 'cuts with teeth', cat: 'TOOL' },
  { w: 'ROPE', clue: 'ties things together', cat: 'TOOL' },
  { w: 'ANVIL', clue: "the smith's heavy block", cat: 'TOOL' },
  // JOB
  { w: 'BAKER', clue: 'makes bread', cat: 'JOB' },
  { w: 'SMITH', clue: 'works the forge', cat: 'JOB' },
  { w: 'SAILOR', clue: 'works aboard ships', cat: 'JOB' },
  { w: 'FARMER', clue: 'tends fields', cat: 'JOB' },
  { w: 'TEACHER', clue: 'gives lessons', cat: 'JOB' },
  { w: 'DOCTOR', clue: 'heals the sick', cat: 'JOB' },
  { w: 'SINGER', clue: 'performs songs', cat: 'JOB' },
  { w: 'WRITER', clue: 'writes books', cat: 'JOB' },
  { w: 'GUARD', clue: 'keeps watch', cat: 'JOB' },
  { w: 'PILOT', clue: 'flies planes', cat: 'JOB' },
  // NATURE
  { w: 'RIVER', clue: 'flows to the sea', cat: 'NATURE' },
  { w: 'OCEAN', clue: 'vast salty water', cat: 'NATURE' },
  { w: 'PEAK', clue: "a mountain's top", cat: 'NATURE' },
  { w: 'STONE', clue: 'a small rock', cat: 'NATURE' },
  { w: 'LEAF', clue: 'falls from trees', cat: 'NATURE' },
  { w: 'BLOOM', clue: 'a flower opening', cat: 'NATURE' },
  { w: 'SEED', clue: "a plant's beginning", cat: 'NATURE' },
  { w: 'ROOT', clue: 'anchors a plant', cat: 'NATURE' },
  { w: 'CLIFF', clue: 'a steep rock face', cat: 'NATURE' },
  { w: 'MEADOW', clue: 'a grassy field', cat: 'NATURE' },
  // MUSIC
  { w: 'MELODY', clue: 'a tune you hum', cat: 'MUSIC' },
  { w: 'RHYTHM', clue: 'the beat of a song', cat: 'MUSIC' },
  { w: 'CHORUS', clue: 'sung together', cat: 'MUSIC' },
  { w: 'GUITAR', clue: 'a six-stringed instrument', cat: 'MUSIC' },
  { w: 'PIANO', clue: 'played with keys', cat: 'MUSIC' },
  { w: 'VIOLIN', clue: 'played with a bow', cat: 'MUSIC' },
  { w: 'TRUMPET', clue: 'brass, blown loud', cat: 'MUSIC' },
  { w: 'BANJO', clue: 'twangy strings', cat: 'MUSIC' },
  { w: 'FLUTE', clue: 'blown through a tube', cat: 'MUSIC' },
  { w: 'DRUM', clue: 'beaten with sticks', cat: 'MUSIC' },
  // SPORT
  { w: 'SOCCER', clue: 'kicked on a field', cat: 'SPORT' },
  { w: 'TENNIS', clue: 'played with rackets', cat: 'SPORT' },
  { w: 'BOXING', clue: 'fought with gloves', cat: 'SPORT' },
  { w: 'SKIING', clue: 'down snowy slopes', cat: 'SPORT' },
  { w: 'SWIM', clue: 'move through water', cat: 'SPORT' },
  { w: 'RUNNER', clue: 'races on foot', cat: 'SPORT' },
  { w: 'LEAP', clue: 'a springing jump', cat: 'SPORT' },
  { w: 'GOLF', clue: 'clubs and small balls', cat: 'SPORT' },
  { w: 'CHESS', clue: 'a board of kings', cat: 'SPORT' },
  { w: 'ARCHER', clue: 'shoots arrows', cat: 'SPORT' },
  // BODY
  { w: 'HEART', clue: 'pumps your blood', cat: 'BODY' },
  { w: 'FINGER', clue: 'points and grips', cat: 'BODY' },
  { w: 'ELBOW', clue: "your arm's bend", cat: 'BODY' },
  { w: 'ARM', clue: 'a limb with a hand', cat: 'BODY' },
  { w: 'LEG', clue: 'a limb you walk on', cat: 'BODY' },
  { w: 'BRAIN', clue: 'thinks your thoughts', cat: 'BODY' },
  { w: 'TOOTH', clue: 'bites and chews', cat: 'BODY' },
  { w: 'THUMB', clue: 'a short thick finger', cat: 'BODY' },
  { w: 'ANKLE', clue: 'joins foot and leg', cat: 'BODY' },
  { w: 'WRIST', clue: 'joins hand and arm', cat: 'BODY' },
  // SKY
  { w: 'MOON', clue: 'lights the night', cat: 'SKY' },
  { w: 'STAR', clue: 'twinkles above', cat: 'SKY' },
  { w: 'COMET', clue: 'a fiery-tailed traveller', cat: 'SKY' },
  { w: 'PLANET', clue: 'orbits a sun', cat: 'SKY' },
  { w: 'METEOR', clue: 'a shooting star', cat: 'SKY' },
  { w: 'ECLIPSE', clue: 'when the sun goes dark', cat: 'SKY' },
  { w: 'GALAXY', clue: 'a swirl of stars', cat: 'SKY' },
  { w: 'COSMOS', clue: 'all of space', cat: 'SKY' },
  { w: 'ORBIT', clue: 'a circling path', cat: 'SKY' },
  { w: 'LUNAR', clue: 'of the moon', cat: 'SKY' },
];

/** Kind orders: any word of this category, of the asked length, fills the order. */
export const KINDS = {
  ANIMAL: ['BEAR', 'WOLF', 'FOX', 'DEER', 'GOAT', 'SHEEP', 'HORSE', 'TIGER', 'EAGLE', 'SNAKE', 'MOUSE', 'FROG', 'PANDA', 'RABBIT', 'OTTER', 'BADGER', 'COBRA', 'LLAMA', 'CAMEL', 'ZEBRA', 'SHARK', 'WHALE', 'CRAB', 'OWL', 'BAT', 'RAT', 'DOG', 'CAT', 'PIG', 'COW', 'HEN', 'DUCK', 'GOOSE'],
  FOOD: ['BREAD', 'HONEY', 'APPLE', 'CHEESE', 'PASTA', 'LEMON', 'MELON', 'PIZZA', 'SUGAR', 'GRAPE', 'RICE', 'BEAN', 'CORN', 'PEAR', 'PLUM', 'FIG', 'NUT', 'MILK', 'EGG', 'SOUP', 'CAKE', 'PIE', 'JAM', 'TEA', 'MEAT', 'FISH', 'SALT', 'PEPPER', 'BUTTER', 'CARROT', 'ONION', 'POTATO'],
  FEELING: ['BRAVE', 'HAPPY', 'CALM', 'PROUD', 'EAGER', 'GENTLE', 'LONELY', 'JOYFUL', 'KINDLY', 'WARMTH', 'GLAD', 'SAD', 'MAD', 'SHY', 'BOLD', 'FREE', 'HOPE', 'LOVE', 'KIND', 'SORRY', 'GRIEF', 'BLISS'],
  PLACE: ['BEACH', 'FOREST', 'CASTLE', 'MARKET', 'BRIDGE', 'GARDEN', 'DESERT', 'ISLAND', 'VILLAGE', 'HARBOR', 'TOWN', 'CITY', 'PARK', 'SHOP', 'FARM', 'BARN', 'CAVE', 'HILL', 'LAKE', 'POND', 'ROAD', 'STREET', 'ALLEY', 'TUNNEL'],
  WEATHER: ['RAINY', 'SUNNY', 'STORM', 'CLOUD', 'SNOWY', 'WINDY', 'FROST', 'BREEZE', 'HUMID', 'HAIL', 'SLEET', 'FOGGY', 'MISTY', 'DRIZZLE', 'THUNDER', 'RAIN', 'SNOW', 'WIND', 'FOG', 'MIST'],
  TOOL: ['HAMMER', 'CHISEL', 'WRENCH', 'LADDER', 'NEEDLE', 'SCREW', 'PLIERS', 'SAW', 'ROPE', 'ANVIL', 'AXE', 'NAIL', 'DRILL', 'SPADE', 'TONGS', 'MALLET', 'BRUSH', 'SCOOP', 'HOOK', 'CHAIN'],
  JOB: ['BAKER', 'SMITH', 'SAILOR', 'FARMER', 'TEACHER', 'DOCTOR', 'SINGER', 'WRITER', 'GUARD', 'PILOT', 'COOK', 'MAID', 'KING', 'QUEEN', 'CLERK', 'NURSE', 'POET', 'JUDGE', 'PRIEST', 'MONK', 'THIEF', 'HUNTER'],
  NATURE: ['RIVER', 'OCEAN', 'PEAK', 'STONE', 'LEAF', 'BLOOM', 'SEED', 'ROOT', 'CLIFF', 'MEADOW', 'STREAM', 'TREE', 'BUSH', 'SAND', 'ROCK', 'MOSS', 'FERN', 'VINE', 'PETAL', 'SPROUT'],
  MUSIC: ['MELODY', 'RHYTHM', 'CHORUS', 'GUITAR', 'PIANO', 'VIOLIN', 'TRUMPET', 'BANJO', 'FLUTE', 'DRUM', 'SONG', 'TUNE', 'HARP', 'BELL', 'LYRE', 'HYMN', 'OPERA', 'WALTZ', 'JAZZ', 'CHOIR'],
  SPORT: ['SOCCER', 'TENNIS', 'BOXING', 'SKIING', 'SWIM', 'RUNNER', 'LEAP', 'GOLF', 'CHESS', 'ARCHER', 'SPRINT', 'RACE', 'BALL', 'GOAL', 'TEAM', 'COACH', 'SKATE', 'SURF', 'ROW', 'DIVE'],
  BODY: ['HEART', 'FINGER', 'ELBOW', 'ARM', 'LEG', 'BRAIN', 'TOOTH', 'THUMB', 'ANKLE', 'WRIST', 'HAND', 'FOOT', 'NOSE', 'EAR', 'EYE', 'LIP', 'NECK', 'CHIN', 'KNEE', 'HAIR', 'SKIN', 'BONE'],
  SKY: ['MOON', 'STAR', 'COMET', 'PLANET', 'METEOR', 'ECLIPSE', 'GALAXY', 'COSMOS', 'ORBIT', 'LUNAR', 'SUN', 'NIGHT', 'DAWN', 'DUSK', 'CLOUD', 'RAINBOW', 'AURORA', 'NOVA', 'ASTRO', 'SOLAR'],
  HOUSE: ['TABLE', 'CHAIR', 'BED', 'LAMP', 'DOOR', 'ROOF', 'WALL', 'FLOOR', 'STAIR', 'WINDOW', 'MIRROR', 'CLOCK', 'SHELF', 'CURTAIN', 'CARPET', 'CANDLE', 'KEY', 'LOCK', 'HEARTH', 'ATTIC'],
  CLOTHES: ['SHIRT', 'DRESS', 'COAT', 'HAT', 'SCARF', 'GLOVE', 'BOOT', 'SHOE', 'BELT', 'ROBE', 'CAPE', 'VEST', 'SKIRT', 'PANTS', 'SOCK', 'MITTEN', 'HOOD', 'TUNIC'],
  VEHICLE: ['TRAIN', 'PLANE', 'BOAT', 'SHIP', 'CART', 'WAGON', 'CYCLE', 'TRUCK', 'ROCKET', 'SLEIGH', 'CANOE', 'FERRY', 'RAFT', 'SLED', 'COACH', 'KEEL'],
  TIME: ['MORNING', 'NOON', 'NIGHT', 'DAWN', 'DUSK', 'TODAY', 'WEEK', 'MONTH', 'YEAR', 'HOUR', 'MINUTE', 'SECOND', 'SPRING', 'SUMMER', 'AUTUMN', 'WINTER', 'MONDAY', 'SUNDAY', 'PAST', 'FUTURE'],
  SEA: ['WAVE', 'TIDE', 'SHORE', 'CORAL', 'PEARL', 'SHELL', 'SHARK', 'WHALE', 'CRAB', 'OCTOPUS', 'SQUID', 'ANCHOR', 'SAILOR', 'PIRATE', 'LAGOON', 'REEF', 'FOAM', 'SALT', 'DEEP'],
  MAGIC: ['SPELL', 'CHARM', 'WAND', 'POTION', 'WIZARD', 'WITCH', 'ELVES', 'FAIRY', 'DRAGON', 'PHOENIX', 'RUNE', 'CURSE', 'HEX', 'MYSTIC', 'ORACLE', 'ENCHANT'],
  COLOR: ['CRIMSON', 'SCARLET', 'GOLDEN', 'SILVER', 'PURPLE', 'ORANGE', 'YELLOW', 'VIOLET', 'AMBER', 'IVORY', 'EBONY', 'PINK', 'GREY', 'BLACK', 'WHITE', 'BROWN', 'BEIGE', 'CORAL'],
  SCHOOL: ['LESSON', 'PENCIL', 'ERASER', 'RULER', 'BOOK', 'PAGE', 'DESK', 'CHALK', 'MAP', 'GLOBE', 'ATLAS', 'ESSAY', 'QUIZ', 'POEM', 'MATH', 'READ', 'WRITE', 'CLASS', 'PUPIL'],
};

/** Rhyme orders: a word that rhymes with the given word fills the order. */
export const RHYMES = [
  { word: 'NIGHT', mates: ['LIGHT', 'BRIGHT', 'FLIGHT', 'RIGHT', 'TIGHT', 'SIGHT'] },
  { word: 'RAIN', mates: ['TRAIN', 'PLAIN', 'BRAIN', 'GRAIN', 'CHAIN'] },
  { word: 'STAR', mates: ['FAR', 'CAR', 'BAR', 'JAR', 'SCAR'] },
  { word: 'MOON', mates: ['SPOON', 'SOON', 'NOON', 'BOON'] },
  { word: 'CAKE', mates: ['LAKE', 'MAKE', 'TAKE', 'SAKE', 'FAKE'] },
  { word: 'FIRE', mates: ['TIRE', 'WIRE', 'HIRE'] },
  { word: 'STONE', mates: ['BONE', 'LONE', 'TONE', 'PHONE'] },
  { word: 'SING', mates: ['RING', 'KING', 'WING', 'THING'] },
  { word: 'DAY', mates: ['WAY', 'SAY', 'PAY', 'LAY', 'MAY'] },
  { word: 'HEART', mates: ['PART', 'SMART', 'START', 'CHART'] },
  { word: 'BOOK', mates: ['LOOK', 'COOK', 'TOOK', 'HOOK'] },
  { word: 'SEA', mates: ['TEA', 'FLEA', 'PLEA'] },
];

/** Anagram orders: use ALL of these letters to make a word. */
export const ANAGRAMS = [
  { letters: 'LISTEN', answers: ['LISTEN', 'SILENT', 'ENLIST'] },
  { letters: 'EARTH', answers: ['EARTH', 'HEART'] },
  { letters: 'ACT', answers: ['ACT', 'CAT'] },
  { letters: 'DOG', answers: ['DOG', 'GOD'] },
  { letters: 'STOP', answers: ['STOP', 'POST', 'POTS', 'SPOT', 'TOPS'] },
  { letters: 'CARE', answers: ['CARE', 'RACE'] },
  { letters: 'EAST', answers: ['EAST', 'SEAT', 'TEAS'] },
  { letters: 'LIVE', answers: ['LIVE', 'EVIL', 'VEIL', 'VILE'] },
  { letters: 'NOTE', answers: ['NOTE', 'TONE'] },
  { letters: 'STEAL', answers: ['STEAL', 'LEAST', 'STALE'] },
  { letters: 'TEAM', answers: ['TEAM', 'MATE', 'MEAT', 'TAME'] },
  { letters: 'ANGEL', answers: ['ANGEL', 'GLEAN'] },
];

/** The whole dictionary: every word the forge accepts, as a Set. */
export const DICTIONARY = new Set();
for (const entry of CLUES) DICTIONARY.add(entry.w);
for (const list of Object.values(KINDS)) for (const w of list) DICTIONARY.add(w);
for (const group of RHYMES) {
  DICTIONARY.add(group.word);
  for (const w of group.mates) DICTIONARY.add(w);
}
for (const set of ANAGRAMS) for (const w of set.answers) DICTIONARY.add(w);

export function isWord(word) {
  return DICTIONARY.has(word);
}

export function wordsOfCategory(cat) {
  return KINDS[cat] ?? [];
}

export function rhymeGroupFor(word) {
  return RHYMES.find((g) => g.word === word) ?? null;
}

export function anagramSetFor(letters) {
  const sorted = [...letters].sort().join('');
  return ANAGRAMS.find((s) => [...s.letters].sort().join('') === sorted) ?? null;
}

/** Any dictionary word starting with `letter`, at least `minLen` long. */
export function wordsStartingWith(letter, minLen) {
  const out = [];
  for (const w of DICTIONARY) if (w.startsWith(letter) && w.length >= minLen) out.push(w);
  return out;
}
