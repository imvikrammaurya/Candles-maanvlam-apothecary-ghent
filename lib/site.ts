// SINGLE SOURCE OF TRUTH for brand + store details. Edit these for a real client.
export const site = {
  name: "Maanvlam",
  legalName: "Maanvlam Kaarsenapotheek BV",
  tagline: "Numbered candle formulas, poured after dark in Patershol, Ghent",
  description:
    "Maanvlam is a midnight candle apothecary in Patershol, Ghent. Ten numbered formulas of rapeseed and beeswax, hand-poured into smoked glass, with every batch logged by hand. Shipped across Belgium and the EU.",
  url: "https://maanvlam.example.com", // placeholder domain; replace at launch
  street: "Kraanlei 31",
  city: "Ghent",
  cityLocal: "Gent",
  district: "Patershol",
  postalCode: "9000",
  region: "Oost-Vlaanderen",
  country: "BE",
  geo: { lat: 51.0574, lng: 3.7228 },
  phone: "+32 9 000 31 31",
  phoneHref: "+3290003131",
  email: "apotheek@maanvlam.example.com",
  wholesaleEmail: "trade@maanvlam.example.com",
  instagram: "https://instagram.com/",
  currency: "EUR",
  freeShippingThreshold: 80,
  flatShipping: 6.9,
  vat: 0.21,
  founded: 2019,
  hours: [
    { days: "Wed–Fri", time: "16:00 – 22:00", schema: ["Wednesday", "Thursday", "Friday"], opens: "16:00", closes: "22:00" },
    { days: "Saturday", time: "13:00 – 23:00", schema: ["Saturday"], opens: "13:00", closes: "23:00" },
    { days: "Sunday", time: "13:00 – 18:00", schema: ["Sunday"], opens: "13:00", closes: "18:00" },
    { days: "Mon–Tue", time: "Pouring nights, closed", schema: [], opens: "", closes: "" },
  ],
  rating: { value: 4.9, count: 412 }, // sample
};

export const eur = (n: number) =>
  `€${n.toLocaleString("en-IE", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const nav = [
  { href: "/shop/", label: "Formulary" },
  { href: "/collections/", label: "Collections" },
  { href: "/gift-sets/", label: "Ritual box" },
  { href: "/scent-finder/", label: "Consultation" },
  { href: "/our-story/", label: "The Apothecary" },
  { href: "/journal/", label: "Night notes" },
];

export const footerNav = {
  Dispensary: [
    { href: "/shop/", label: "All ten formulas" },
    { href: "/collections/nocturnes/", label: "Nocturnes · Winter" },
    { href: "/collections/pharmacopoeia/", label: "The Pharmacopoeia" },
    { href: "/collections/smoke-room/", label: "The Smoke Room" },
    { href: "/gift-sets/", label: "Build a ritual box" },
    { href: "/scent-finder/", label: "Scent consultation" },
  ],
  Apothecary: [
    { href: "/our-story/", label: "Our story & lab" },
    { href: "/candle-care/", label: "Candle care" },
    { href: "/journal/", label: "Night notes journal" },
    { href: "/wholesale/", label: "Wholesale & stockists" },
  ],
  Counter: [
    { href: "/faq/", label: "FAQ" },
    { href: "/shipping-returns/", label: "Shipping & returns" },
    { href: "/contact/", label: "Contact & visit" },
    { href: "/privacy/", label: "Privacy" },
    { href: "/terms/", label: "Terms" },
  ],
};

export const faqs = [
  {
    q: "What are your candles made of?",
    a: "A blend of Belgian rapeseed wax and about 15% local beeswax from hives in the Bourgoyen nature reserve, a cotton-paper braided wick, and a fragrance load of 8 to 10%. The vessels are mouth-blown smoked glass made for us in Wallonia.",
  },
  {
    q: "Why are the candles numbered?",
    a: "Each scent is a formula, written down once and never changed: No. 01 is the same blend today as it was in 2019. Every jar also carries a batch number and pour date, so you can tell us exactly which pour you loved.",
  },
  {
    q: "How long does each size burn?",
    a: "The Vial (80 g) burns about 18 hours, the Apothecary (220 g) about 50 hours and the Cabinet (450 g) about 95 hours, if you trim the wick to 5 mm and burn for one to four hours at a time.",
  },
  {
    q: "Do you ship outside Belgium?",
    a: "Yes, to every EU country plus the UK, Norway and Switzerland. Shipping is free in Belgium, the Netherlands and Luxembourg on orders over €80. EU orders arrive in 2 to 6 working days.",
  },
  {
    q: "Why is the shop open in the evening?",
    a: "Candles are best smelled lit, and they look their best in the dark. The Kraanlei counter opens from four in the afternoon so you can try every formula burning, the way it will be at home.",
  },
  {
    q: "Can I refill my smoked-glass jar?",
    a: "Yes. Bring any clean Maanvlam vessel to the shop and we will repour it with the formula of your choice for 25% less than a new candle. Allow ten days: we pour on Monday and Tuesday nights.",
  },
  {
    q: "Are the scents safe around pets and children?",
    a: "All our materials meet IFRA standards and every allergen is listed on the label, as EU law requires. Keep any lit candle out of reach, never leave a flame unattended and ventilate small rooms. Some pets, especially birds, are sensitive to scent of any kind.",
  },
];
