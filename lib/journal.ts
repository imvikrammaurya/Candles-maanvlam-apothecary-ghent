import type { ImageName } from "./images";

export type Block = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "list"; items: string[] } | { type: "quote"; text: string };
export type Post = { slug: string; title: string; description: string; date: string; readMins: number; author: string; category: string; image: ImageName; body: Block[] };

export const posts: Post[] = [
  {
    slug: "why-candles-tunnel",
    title: "Why candles tunnel, and the first-burn rule that prevents it",
    description: "What candle tunnelling is, why the first burn decides the life of a candle, and how long to burn a 220 g jar so it melts edge to edge.",
    date: "2026-11-04",
    readMins: 5,
    author: "Wannes De Cock, head pourer",
    category: "Candle care",
    image: "melted-wax",
    body: [
      { type: "p", text: "Most of the candles people bring back to our counter on Kraanlei are not faulty. They have tunnelled: the flame has burned a narrow well down the middle, leaving a thick wall of unused wax around the sides. Tunnelling wastes up to a third of a candle, and it almost always starts on the first night." },
      { type: "h2", text: "What is tunnelling?" },
      { type: "p", text: "Wax has memory. The first time you light a candle, the melt pool spreads outwards until you blow it out. Every later burn tends to stop at that same edge. If the first burn lasted twenty minutes, the candle will spend the rest of its life trying to melt a twenty-minute circle." },
      { type: "h2", text: "How long should the first burn be?" },
      { type: "p", text: "Long enough for the melt pool to reach the glass all the way round. A useful rule is one hour for every 2.5 cm of diameter. Our Apothecary jar is 8 cm across, so plan on about three hours the first time you light it. The Vial needs a little under two hours; the Cabinet, with two wicks, about three." },
      { type: "list", items: ["Light it when you are home for the evening, not before you go out.", "Keep it away from open windows, fans and radiators: drafts push the pool to one side.", "Trim the wick to 5 mm before every burn.", "Never burn for more than four hours at once: the glass gets hot and the wick mushrooms."] },
      { type: "h2", text: "Can you rescue a tunnelled candle?" },
      { type: "p", text: "Often, yes. Wrap a loose collar of aluminium foil around the top of the jar, leaving a hole in the middle the size of the melt pool, and light the candle. The foil reflects heat onto the wall of wax and melts it level within an hour or two. Watch it the whole time and remove the foil with tongs once it is even." },
      { type: "quote", text: "The first night sets the shape of every night after it. Give it the whole evening." },
      { type: "p", text: "If a Maanvlam candle tunnels even after a proper first burn, bring it in with its batch number. We keep a pour log for every batch, and we will repour it." },
    ],
  },
  {
    slug: "patershol-after-dark",
    title: "Patershol after dark: an evening walk through Ghent's oldest quarter",
    description: "A slow evening route through Patershol in Ghent, from the Gravensteen to the Kraanlei, with where to eat, what to look for and when the city lights up.",
    date: "2026-10-15",
    readMins: 7,
    author: "Ilse Verhaegen, founder",
    category: "Ghent",
    image: "window-pillar",
    body: [
      { type: "p", text: "Patershol is the knot of lanes between the Gravensteen castle and the River Leie, and it is at its best after the day-trippers have gone. In the Middle Ages this was where the tanners and the Carmelite friars lived; by the 1970s it was nearly derelict. Today it is a quiet tangle of brick, cobbles and very good restaurants, and it is where Maanvlam lives." },
      { type: "h2", text: "When to go" },
      { type: "p", text: "Come at blue hour, the twenty minutes after sunset when the sky turns ink blue and the streetlights come on. Ghent has a celebrated lighting plan: more than a thousand fittings light the towers, bridges and façades in warm white, designed so the city glows rather than glares." },
      { type: "h2", text: "A slow route" },
      { type: "list", items: ["Start at the Gravensteen and walk the Kraanlei along the water: look up for the carved façades of the old houses.", "Turn into Oudburg and the lanes behind it: Plotersgracht, Vrouwebroersstraat, Corduwaniersstraat (named for the leather workers).", "Stop at the Kraanlei counter if it is Wednesday to Sunday: every formula is lit on the shelf.", "Cross to the Vrijdagmarkt and end on the Graslei, where the guild houses are lit up across the water."] },
      { type: "h2", text: "Where to eat" },
      { type: "p", text: "Patershol has more restaurants per square metre than almost anywhere in Flanders, from Flemish stew to Lebanese mezze. Most open at 18:30 and fill quickly at weekends, so book ahead, then wander after dinner when the lanes are at their quietest." },
      { type: "quote", text: "Patershol taught us that darkness is not the absence of light. It is the setting for it." },
      { type: "p", text: "Every Maanvlam formula started as an evening somewhere in this city. If you visit, tell us which street you walked; we might name a batch after it." },
    ],
  },
  {
    slug: "reading-a-scent-formula",
    title: "Top, heart and base: how to read a candle's scent formula",
    description: "What top, heart and base notes mean, how they behave in a burning candle compared with perfume, and how to choose a scent for the room it will live in.",
    date: "2026-09-22",
    readMins: 6,
    author: "Dr. Anouk Peeters, perfumer (sample)",
    category: "The formulary",
    image: "vials",
    body: [
      { type: "p", text: "Every Maanvlam label lists a formula in three lines: top, heart and base. The idea comes from perfumery, where a scent is built like a chord. Knowing what the three lines mean makes it far easier to choose a candle you will still love on the fortieth hour." },
      { type: "h2", text: "What are top, heart and base notes?" },
      { type: "list", items: ["Top notes are the small, bright molecules you smell first: citrus, pepper, green leaves. They lift off quickly.", "Heart notes are the character of the scent: flowers, spices, tea, fruit. They carry most of the burn.", "Base notes are the heavy molecules that linger: woods, resins, musk, vanilla. They give depth and stay in the room after the flame is out."] },
      { type: "h2", text: "How is a candle different from perfume?" },
      { type: "p", text: "On skin, a perfume unfolds from top to base over hours. In a candle the order is flatter. The cold jar smells mostly of top and heart notes (the 'cold throw'). Once lit, the heat releases everything at once, and the base notes do more of the work in filling the room (the 'hot throw'). That is why a candle can smell surprisingly different once it is burning." },
      { type: "h2", text: "Choosing for the room" },
      { type: "p", text: "Large living rooms suit formulas with heavy bases and a strong throw, like No. 01 Oxblood & Oud or No. 10 Amber Resin & Labdanum. Bedrooms and bathrooms suit softer, cleaner formulas such as No. 07 Incense & Wet Stone. Kitchens need bright tops that cut through cooking smells: No. 06 Bitter Orange Tincture is our pick." },
      { type: "quote", text: "Smell the jar cold, then trust the base notes: they are what the room will remember." },
      { type: "p", text: "Not sure? Our scent consultation asks three questions and writes you a prescription in under a minute." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
