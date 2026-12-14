import type { ImageName } from "./images";

export type Family = "Resinous" | "Floral" | "Smoky" | "Green" | "Fruity";
export type CollectionId = "nocturnes" | "pharmacopoeia" | "smoke-room";
export type Variant = { id: string; label: string; weight: string; burn: string; price: number };
/** [name, glow colour of the ingredient vial] */
export type Note = [string, string];

export type Product = {
  slug: string;
  no: string;
  name: string;
  latin: string;
  short: string;
  story: string;
  /** perfumer's lab note, shown in mono */
  lab: string;
  family: Family;
  collection: CollectionId;
  notes: { top: Note[]; heart: Note[]; base: Note[] };
  glass: string;
  /** 1–5 */
  throw: number;
  hour: string;
  batch: string;
  poured: string;
  mood: ("still" | "deep" | "bright" | "sensual")[];
  rooms: ("living" | "bedroom" | "study" | "bath")[];
  seasons: ("winter" | "spring" | "summer" | "autumn")[];
  images: ImageName[];
  pairs: string[];
  base: number;
  bestseller?: boolean;
  isNew?: boolean;
  reviews: { name: string; city: string; rating: number; text: string }[];
};

export const sizes = (base: number): Variant[] => [
  { id: "vial", label: "Vial", weight: "80 g", burn: "~18 hours", price: 24 },
  { id: "apothecary", label: "Apothecary", weight: "220 g", burn: "~50 hours", price: base },
  { id: "cabinet", label: "Cabinet", weight: "450 g", burn: "~95 hours", price: base + 34 },
];

export const products: Product[] = [
  {
    slug: "oxblood-oud",
    no: "01",
    name: "Oxblood & Oud",
    latin: "Tinctura sanguinis",
    short: "Dark plum, saffron leather and smoked oud.",
    story:
      "The first formula, written on a winter night in 2019 in the upstairs room on Kraanlei. We wanted the colour of the old Ghent tannery walls in a scent: deep red fruit, a thread of saffron, and an oud that smoulders rather than shouts.",
    lab: "Saffron at 0.4% only. More and it turns metallic. Oud accord rested 6 weeks before pouring.",
    family: "Resinous",
    collection: "smoke-room",
    notes: {
      top: [["Black plum", "#7a1f35"], ["Saffron", "#e0882c"]],
      heart: [["Leather", "#8a5a3a"], ["Damask rose", "#b8345a"]],
      base: [["Oud", "#4a2a20"], ["Labdanum", "#a8661e"]],
    },
    glass: "Oxblood glass",
    throw: 5,
    hour: "22:00",
    batch: "B-26/141",
    poured: "17 Nov 2026",
    mood: ["deep", "sensual"],
    rooms: ["living", "study"],
    seasons: ["autumn", "winter"],
    images: ["red-candle", "dark-pillar", "amber-smoke"],
    pairs: ["smoked-tea-leather", "amber-resin-labdanum"],
    base: 56,
    bestseller: true,
    reviews: [
      { name: "Lotte V.", city: "Gent", rating: 5, text: "Fills our whole ground floor within twenty minutes. Rich without being sweet. My third jar." },
      { name: "Amir K.", city: "Brussels", rating: 5, text: "The oud is properly smoky, not the usual cheap vanilla-oud. The red glass is beautiful lit." },
    ],
  },
  {
    slug: "night-blooming-jasmine",
    no: "02",
    name: "Night-Blooming Jasmine",
    latin: "Flos nocturnus",
    short: "Jasmine sambac, tuberose and warm skin musk.",
    story:
      "Some flowers only open after dark. This is the scent of a garden at midnight in late July: jasmine and tuberose giving everything away to moths, cooled by a little green fig leaf and warmed by musk.",
    lab: "Indolic, on purpose. A trace of fig leaf keeps it from turning heady in small rooms.",
    family: "Floral",
    collection: "pharmacopoeia",
    notes: {
      top: [["Fig leaf", "#6f8b46"], ["Neroli", "#f0c66a"]],
      heart: [["Jasmine sambac", "#f3e3b5"], ["Tuberose", "#e9d7c0"]],
      base: [["Skin musk", "#c9a98e"], ["Sandalwood", "#a77c4f"]],
    },
    glass: "Smoked grey glass",
    throw: 4,
    hour: "23:30",
    batch: "B-26/138",
    poured: "10 Nov 2026",
    mood: ["sensual", "still"],
    rooms: ["bedroom", "bath"],
    seasons: ["spring", "summer"],
    images: ["twisted-pillar", "tealight-mirror", "petal-oil"],
    pairs: ["black-fig-cassis", "amber-resin-labdanum"],
    base: 52,
    bestseller: true,
    reviews: [
      { name: "Sofie D.", city: "Antwerp", rating: 5, text: "Light it in the bathroom before a bath and it feels like a hotel in Marrakech." },
      { name: "Clara M.", city: "Lille", rating: 4, text: "Gorgeous jasmine. A little strong for my tiny bedroom, perfect in the living room." },
    ],
  },
  {
    slug: "smoked-tea-leather",
    no: "03",
    name: "Smoked Tea & Leather",
    latin: "Fumus theae",
    short: "Lapsang souchong, birch tar and old bookbinding leather.",
    story:
      "Written for the reading room of an imaginary library in the Patershol: a pot of lapsang going cold on the desk, the leather spines of a pharmacopoeia, a fire in the next room. Our most requested scent from men and from writers.",
    lab: "Birch tar under 0.1%. Bergamot added in 2021 to lift the opening; formula otherwise unchanged.",
    family: "Smoky",
    collection: "smoke-room",
    notes: {
      top: [["Bergamot", "#c7b54a"], ["Black pepper", "#5a4a3a"]],
      heart: [["Lapsang souchong", "#7a4a22"], ["Leather", "#8a5a3a"]],
      base: [["Birch tar", "#2f2420"], ["Guaiac wood", "#6b4a30"]],
    },
    glass: "Smoked grey glass",
    throw: 4,
    hour: "21:00",
    batch: "B-26/136",
    poured: "3 Nov 2026",
    mood: ["deep", "still"],
    rooms: ["study", "living"],
    seasons: ["autumn", "winter"],
    images: ["bottle-candle", "smoke-wax", "brown-bottles"],
    pairs: ["oxblood-oud", "tobacco-flower"],
    base: 52,
    bestseller: true,
    reviews: [
      { name: "Pieter J.", city: "Gent", rating: 5, text: "My study smells like the best antiquarian bookshop in Europe. Never without one." },
      { name: "Hannah R.", city: "Cologne", rating: 5, text: "Smoky but soft, not like a campfire. Bought three as gifts." },
    ],
  },
  {
    slug: "beeswax-myrrh",
    no: "04",
    name: "Beeswax & Myrrh",
    latin: "Cera et myrrha",
    short: "Raw beeswax, myrrh and a hush of cold church stone.",
    story:
      "Every December the Saint Bavo's Cathedral is lit by beeswax. This is that air: honeyed wax, a resinous breath of myrrh, and the cool mineral stillness of stone under a high roof. A quiet candle for long evenings.",
    lab: "25% beeswax in this formula only (others 15%). Burns slower, glows more golden.",
    family: "Resinous",
    collection: "nocturnes",
    notes: {
      top: [["Honeycomb", "#e6a63a"], ["Elemi", "#d9d48a"]],
      heart: [["Myrrh", "#9a5a28"], ["Cold stone", "#8d8a86"]],
      base: [["Beeswax", "#d89a3a"], ["Benzoin", "#b0743a"]],
    },
    glass: "Amber glass",
    throw: 3,
    hour: "20:00",
    batch: "B-26/144",
    poured: "24 Nov 2026",
    mood: ["still"],
    rooms: ["living", "bedroom"],
    seasons: ["winter", "autumn"],
    images: ["melted-wax", "tapers-glow", "amber-bowl"],
    pairs: ["incense-wet-stone", "amber-resin-labdanum"],
    base: 48,
    isNew: true,
    reviews: [
      { name: "Marie-Jo L.", city: "Bruges", rating: 5, text: "Calm and golden. The one I light on Sunday evenings." },
      { name: "Tom W.", city: "London", rating: 4, text: "Subtle, so not for a big open-plan room, but lovely in a bedroom." },
    ],
  },
  {
    slug: "black-fig-cassis",
    no: "05",
    name: "Black Fig & Cassis",
    latin: "Ficus nigra",
    short: "Ripe black fig, blackcurrant bud and cedar.",
    story:
      "A fig tree grows against a south wall in the Prinsenhof, and in September its fruit splits in the sun. We paired it with the green, almost catty bite of blackcurrant bud and a dry cedar base, so it stays juicy rather than jammy.",
    lab: "Cassis bud absolute is sharp alone. Balanced with milky fig lactones; no added vanilla.",
    family: "Fruity",
    collection: "pharmacopoeia",
    notes: {
      top: [["Cassis bud", "#4a2048"], ["Pink pepper", "#d0607a"]],
      heart: [["Black fig", "#5a2a4a"], ["Fig milk", "#e6d2b0"]],
      base: [["Cedar", "#a0703f"], ["Orris", "#b9a0c8"]],
    },
    glass: "Aubergine glass",
    throw: 4,
    hour: "19:30",
    batch: "B-26/139",
    poured: "12 Nov 2026",
    mood: ["bright", "sensual"],
    rooms: ["living", "bath"],
    seasons: ["autumn", "summer"],
    images: ["hero-jar", "window-pillar", "petal-oil"],
    pairs: ["night-blooming-jasmine", "bitter-orange-tincture"],
    base: 52,
    reviews: [
      { name: "Elise B.", city: "Ghent", rating: 5, text: "Juicy, dark and grown-up. Guests always ask what it is." },
      { name: "Jonas P.", city: "Rotterdam", rating: 5, text: "Best fig candle I have tried, and I have tried a lot." },
    ],
  },
  {
    slug: "bitter-orange-tincture",
    no: "06",
    name: "Bitter Orange Tincture",
    latin: "Tinctura aurantii",
    short: "Seville orange peel, petitgrain and clove.",
    story:
      "Every old pharmacy kept a bottle of bitter orange tincture for the digestion. Ours is for the mood: the sharp oil of Seville peel, the green twig of petitgrain and a single clove, like a winter orange studded for the windowsill.",
    lab: "Cold-pressed bitter orange; distilled would lose the bitterness. One clove per kilo, literally.",
    family: "Fruity",
    collection: "nocturnes",
    notes: {
      top: [["Bitter orange", "#e5782a"], ["Mandarin", "#f0a040"]],
      heart: [["Petitgrain", "#9aa84a"], ["Clove", "#7a3a20"]],
      base: [["Tonka", "#b0804a"], ["Oakmoss", "#5a6a3a"]],
    },
    glass: "Amber glass",
    throw: 4,
    hour: "18:00",
    batch: "B-26/145",
    poured: "24 Nov 2026",
    mood: ["bright"],
    rooms: ["living", "study"],
    seasons: ["winter"],
    images: ["orange-taper", "amber-bottle", "vials"],
    pairs: ["black-fig-cassis", "beeswax-myrrh"],
    base: 48,
    isNew: true,
    reviews: [
      { name: "Nina S.", city: "Leuven", rating: 5, text: "Bright and bitter, never sugary. Perfect for December afternoons." },
      { name: "Ruth A.", city: "Amsterdam", rating: 4, text: "Wish it were all year round." },
    ],
  },
  {
    slug: "incense-wet-stone",
    no: "07",
    name: "Incense & Wet Stone",
    latin: "Lapis pluvialis",
    short: "Frankincense, rain on cobbles and grey iris.",
    story:
      "Patershol after rain: wet cobbles, moss in the gutters, incense drifting from an open church door on Oudburg. Cool, mineral and clean, with a frankincense that feels like breathing out.",
    lab: "Mineral accord built from aldehydes plus a trace of geosmin-like note. Iris butter for softness.",
    family: "Green",
    collection: "smoke-room",
    notes: {
      top: [["Aldehydes", "#c8d0d8"], ["Juniper", "#5a7a6a"]],
      heart: [["Frankincense", "#d0c090"], ["Grey iris", "#9a98b0"]],
      base: [["Wet stone", "#7a7c80"], ["Vetiver", "#6a5a3a"]],
    },
    glass: "Smoked grey glass",
    throw: 3,
    hour: "06:00",
    batch: "B-26/131",
    poured: "20 Oct 2026",
    mood: ["still"],
    rooms: ["bath", "bedroom", "study"],
    seasons: ["spring", "autumn", "winter"],
    images: ["many-tapers", "smoke-wax", "candlestick"],
    pairs: ["beeswax-myrrh", "absinthe-vetiver"],
    base: 52,
    reviews: [
      { name: "Ines F.", city: "Ghent", rating: 5, text: "Smells like my street after a downpour. I meditate with it every morning." },
      { name: "Daniel H.", city: "Paris", rating: 5, text: "Clean and quiet. The incense is airy, never dusty." },
    ],
  },
  {
    slug: "absinthe-vetiver",
    no: "08",
    name: "Absinthe & Vetiver",
    latin: "Artemisia viridis",
    short: "Wormwood, green anise and smoky Haitian vetiver.",
    story:
      "A nod to the belle-époque cafés on the Korenmarkt: the green fairy, poured over a sugar cube by gaslight. Bitter wormwood and anise, cooled by mint, settling into a dry, earthy vetiver.",
    lab: "Wormwood oil is thujone-heavy and banned in high doses; we use a safe artemisia accord instead.",
    family: "Green",
    collection: "pharmacopoeia",
    notes: {
      top: [["Wormwood", "#8ab04a"], ["Green anise", "#c8d88a"]],
      heart: [["Spearmint", "#6ac09a"], ["Angelica", "#a0b070"]],
      base: [["Vetiver", "#6a5a3a"], ["Sugar cube", "#efe8da"]],
    },
    glass: "Bottle-green glass",
    throw: 4,
    hour: "01:00",
    batch: "B-26/133",
    poured: "27 Oct 2026",
    mood: ["bright", "deep"],
    rooms: ["study", "living"],
    seasons: ["spring", "summer"],
    images: ["blue-flame", "vials", "jar-shelf"],
    pairs: ["incense-wet-stone", "bitter-orange-tincture"],
    base: 52,
    reviews: [
      { name: "Bram C.", city: "Ghent", rating: 5, text: "Weird in the best way. Green, bitter and addictive." },
      { name: "Mila T.", city: "Berlin", rating: 4, text: "Strong anise at first, then the vetiver comes in and it is wonderful." },
    ],
  },
  {
    slug: "tobacco-flower",
    no: "09",
    name: "Tobacco Flower",
    latin: "Nicotiana nocturna",
    short: "Nicotiana blossom, hay and cured tobacco leaf.",
    story:
      "Nicotiana is a garden flower that saves its scent for nightfall, sweet and spicy over the border. We set it against honeyed tobacco leaf drying in a Flemish barn and a soft bed of hay. Warm, not smoky.",
    lab: "No smoke notes at all: the warmth comes from tobacco absolute and coumarin-rich hay.",
    family: "Floral",
    collection: "nocturnes",
    notes: {
      top: [["Nicotiana", "#f0e0b0"], ["Cardamom", "#a8b080"]],
      heart: [["Tobacco leaf", "#a0602a"], ["Hay", "#d8b86a"]],
      base: [["Tonka", "#b0804a"], ["Benzoin", "#b0743a"]],
    },
    glass: "Amber glass",
    throw: 4,
    hour: "21:30",
    batch: "B-26/142",
    poured: "18 Nov 2026",
    mood: ["deep", "sensual"],
    rooms: ["living", "bedroom"],
    seasons: ["autumn", "winter"],
    images: ["tall-pillar", "match-stand", "amber-smoke"],
    pairs: ["smoked-tea-leather", "amber-resin-labdanum"],
    base: 52,
    reviews: [
      { name: "Frederik G.", city: "Ghent", rating: 5, text: "Sweet, spicy and cosy. My husband stole it for his office." },
      { name: "Alice N.", city: "Luxembourg", rating: 5, text: "No ashtray smell at all, just warm honeyed tobacco. Lovely." },
    ],
  },
  {
    slug: "amber-resin-labdanum",
    no: "10",
    name: "Amber Resin & Labdanum",
    latin: "Resina ambrae",
    short: "Labdanum, vanilla bean and warm amber resin.",
    story:
      "The bottom shelf of the apothecary, where the resins live in brown jars: labdanum, benzoin, styrax. Melted together into a glowing amber that clings to wool and cushions long after the flame is out.",
    lab: "Highest resin load of the range: we pour this one 2°C hotter so the surface sets smooth.",
    family: "Resinous",
    collection: "pharmacopoeia",
    notes: {
      top: [["Bergamot", "#c7b54a"], ["Pink pepper", "#d0607a"]],
      heart: [["Labdanum", "#a8661e"], ["Styrax", "#8a4a22"]],
      base: [["Vanilla bean", "#e6c890"], ["Amber resin", "#e9a54c"]],
    },
    glass: "Amber glass",
    throw: 5,
    hour: "22:30",
    batch: "B-26/140",
    poured: "14 Nov 2026",
    mood: ["deep", "still"],
    rooms: ["living", "bedroom"],
    seasons: ["winter", "autumn"],
    images: ["amber-bowl", "pillar-close", "hand-tealight"],
    pairs: ["oxblood-oud", "beeswax-myrrh"],
    base: 56,
    bestseller: true,
    reviews: [
      { name: "Kaat D.", city: "Ghent", rating: 5, text: "Warm, golden, enveloping. The house smells of it the next morning." },
      { name: "Sven L.", city: "Stockholm", rating: 5, text: "The best amber candle I have owned. Not cloying at all." },
    ],
  },
];

export const bySlug = (s: string) => products.find((p) => p.slug === s)!;
export const midPrice = (slug: string) => bySlug(slug).base;

export const collections: {
  id: CollectionId;
  name: string;
  sub: string;
  season: string;
  kicker: string;
  intro: string;
  long: string;
  image: ImageName;
}[] = [
  {
    id: "nocturnes",
    name: "Nocturnes",
    sub: "Winter 2026",
    season: "Seasonal · November to February",
    kicker: "Poured in small batches until Candlemas",
    intro: "Three formulas for the longest nights of a Flemish winter: beeswax and myrrh, bitter orange, and tobacco flower.",
    long:
      "In Ghent the sun sets before half past four in December, and the city answers with light: the Winter Festival on the Korenmarkt, beeswax in Saint Bavo's, oranges studded with cloves on windowsills. Nocturnes bottles those evenings. Each formula is poured only from November to February, and each batch is smaller than the last.",
    image: "tapers-glow",
  },
  {
    id: "pharmacopoeia",
    name: "The Pharmacopoeia",
    sub: "Core formulary",
    season: "All year",
    kicker: "Always on the shelf",
    intro: "Flowers, fruit and resins: the four formulas we would save first if the shop caught fire (it will not; we are careful).",
    long:
      "Named after the great reference books every apothecary kept behind the counter, the Pharmacopoeia is our core range: jasmine that opens at night, black fig, absinthe green and the deepest amber. Each formula is fixed and numbered, so the candle you love in 2026 will smell the same in 2036.",
    image: "jar-shelf",
  },
  {
    id: "smoke-room",
    name: "The Smoke Room",
    sub: "Core formulary",
    season: "All year",
    kicker: "Leather, smoke and stone",
    intro: "Our darkest shelf: oud, smoked tea and incense. Made for studies, libraries and late conversations.",
    long:
      "Every old Ghent house had a room for smoking, reading and arguing until the small hours. The Smoke Room collection is that room without the ashtrays: leather bindings, lapsang going cold, oud and incense drifting through after rain. Strong throw, best in larger rooms.",
    image: "smoke-wax",
  },
];

export const families: Family[] = ["Resinous", "Smoky", "Floral", "Green", "Fruity"];

export const allNotes = Array.from(
  new Map(products.flatMap((p) => [...p.notes.top, ...p.notes.heart, ...p.notes.base]).map((n) => [n[0], n])).values()
);
