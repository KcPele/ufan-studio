// Case studies for the Work page and Home page cards.
// To add a new case study: copy one object, give it a unique slug, fill in the
// fields and list 6–10 images. It appears on /work (anchored at /work#<slug>) and on the Home cards automatically.
// Use progression(...) for a piece with sketch/inks/colour steps; viewers can step through them.

import { art, progression, type Piece } from "./images";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  /** Short line for cards, e.g. "Educational comic". */
  category: string;
  /** One sentence for the Home page card. */
  summary: string;
  problem: string;
  produced: string;
  /** Named parts of the project, e.g. one per client. */
  parts?: { title: string; body: string }[];
  /** Scope in numbers, shown as a stat row. */
  scope?: { value: string; label: string }[];
  images: Piece[];
  outcome?: string;
};

const comicSteps = ["sketch", "inks", "colour"];

export const caseStudies: CaseStudy[] = [
  {
    slug: "climate-education-comic",
    title: "A climate change education comic for the Caribbean",
    client: "Soloricon, Saint Lucia, in partnership with Malfinis Film and Animation Studio",
    category: "Educational comic",
    summary: "Helping young readers across the Caribbean understand climate change through illustrated storytelling.",
    problem:
      "How do you help young readers understand a problem as large as climate change? Soloricon, a consultancy based in Saint Lucia, needed an illustrated publication that could explain climate change to young readers across the Caribbean in a way that was engaging and easy to follow. Working with Malfinis Film and Animation Studio, the project required a complete comic production process, developed remotely and delivered within an agreed schedule.",
    produced:
      "We worked through the project from script breakdown to finished pages, developing six characters from local references and carrying the artwork through pencils, inks, colour and lettering. The result was a 24-page full-colour comic, prepared for both print and digital distribution.",
    scope: [
      { value: "24", label: "Pages produced" },
      { value: "6", label: "Characters developed" },
      { value: "8", label: "Weeks" },
    ],
    images: [
      progression("climate/page-01", "A scientist at a microscope, with cells shown in close-up", comicSteps),
      progression("climate/page-02", "Friends talking about a move to Coral Beach Haven", comicSteps),
      progression("climate/page-03", "A man on the phone while driving, and a lab at work", comicSteps),
      progression("climate/page-04", "Office and car scenes from the climate comic", comicSteps),
      progression("climate/page-05", "A busy market street where friends meet", comicSteps),
      progression("climate/page-06", "A family running from a storm", comicSteps),
      progression("climate/page-07", "A doctor treating a patient in hospital", comicSteps),
      progression("climate/page-08", "Patients rushed down a hospital corridor", comicSteps),
    ],
    outcome:
      "The completed comic was delivered on schedule and used in the client's outreach programme. The engagement also led to further illustration work with the same team.",
  },
  {
    slug: "characters-and-covers",
    title: "Characters and covers for independent creators",
    client: "Zillion Indie Music Group, Sixfifteen Comics and K-ShiRe",
    category: "Characters and covers",
    summary: "Original characters and cover art for comic creators, a music group and a recording artist.",
    problem:
      "Independent creators need artwork that works hard from the first day. A cover has to catch attention in a crowded feed, and a character has to be recognisable wherever it appears. We develop characters and covers for independent comics, music and storytelling projects, built to carry a launch.",
    produced: "Three clients, three different needs, one approach to character and cover design.",
    parts: [
      {
        title: "Artwork for Zillion Indie Music Group",
        body: "Music reaches people through what they see as much as what they hear. For Zillion Indie Music Group, we created character and cover artwork that gives the group a look of its own across releases and promotion.",
      },
      {
        title: "Characters and covers for Sixfifteen Comics",
        body: "Sixfifteen Comics is an independent comic imprint that takes its books to readers through crowdfunding. On a campaign page, the characters and covers do most of the introducing. We developed character turnarounds, a colour style guide and a run of full-colour covers that introduce the series clearly and look consistent from one piece to the next.",
      },
      {
        title: "Character art and development for K-ShiRe",
        body: "K-ShiRe is an independent recording artist whose music comes with its own visual world. We designed and developed the characters that live in it, so the covers, merchandise and promotion all share one recognisable look.",
      },
    ],
    scope: [
      { value: "8", label: "Characters developed" },
      { value: "5", label: "Covers produced" },
      { value: "4", label: "Weeks" },
    ],
    images: [
      art("characters/zillion-cover", "Zillion Indie Music Group cover with the full cast at night"),
      art("characters/cyrus", "Cyrus, a golden winged character for Zillion Indie Music Group"),
      progression("characters/beast", "A molten rock creature with design details", comicSteps),
      progression("characters/forest-spirit", "A stag-skulled forest spirit with head studies", ["inks", "colour"]),
      progression("characters/drifter", "A headband-wearing fighter with expression studies", ["inks", "colour"]),
      art("characters/wolf", "A wolf-masked character in a dark coat"),
      art("characters/sixfifteen-hood", "Sixfifteen Comics cover of a hooded heroine casting pink light"),
      art("characters/sixfifteen-wall", "Sixfifteen Comics cover of a masked hero bursting through a wall"),
      progression("characters/kshire-wings", "A winged armoured figure for K-ShiRe", ["inks", "colour"]),
      art("characters/kshire-lion", "K-ShiRe character in a rainbow coat before a lion spirit"),
    ],
    outcome:
      "The Sixfifteen campaign launched with the completed cover collection. The character references and style guide also became useful production material for the other artists working on the series.",
  },
  {
    slug: "fantasy-world-development",
    title: "Visual development for an original fantasy world",
    client: "Independent author",
    category: "Visual development",
    summary: "Setting down the places, atmosphere and colour of an indie author's fantasy world.",
    problem:
      "An independent author had built a fantasy world on the page and needed to see it. The places, atmosphere and colour had to be set down in artwork the author could build on, and that readers and collaborators could picture straight away.",
    produced:
      "We developed environment illustrations, key art and colour studies that define the visual identity of the world. The artwork is organised as a visual development pack that can guide any artist who works in this world later.",
    scope: [
      { value: "12", label: "Environments developed" },
      { value: "3", label: "Key art pieces" },
      { value: "6", label: "Weeks" },
    ],
    images: [
      progression("visual-dev/ruins", "A swordsman standing in storm-lit ruins", ["sketch", "colour"]),
      progression("visual-dev/minotaur", "A chained minotaur in a canyon", ["values", "colour"]),
      progression("visual-dev/dreamer", "A girl leaping from a dream of flowers", ["values", "colour"]),
      progression("visual-dev/gate", "Warriors beneath a dragon gate", ["inks", "colour"]),
      progression("visual-dev/stag", "A stag-headed figure in a snowy valley", ["values", "colour"]),
      progression("visual-dev/airship", "A sky battle between a dragon and an airship", ["inks", "colour"]),
    ],
  },
  {
    slug: "fantasy-manga-comic",
    title: "A fantasy comic in manga style",
    client: "Original fantasy series",
    category: "Manga",
    summary: "Fantasy pages from inks to finished colour, built for readers who want fast, clear action.",
    problem:
      "A fantasy comic depends on pages that move quickly, characters readers remember and action that stays clear. This project called for sequential artwork with a manga influence.",
    produced:
      "We produced the sequential artwork from inks through to colour, alongside supporting character illustrations. Each page was composed for readability, including on smaller screens.",
    images: [
      progression("manga/creature", "A many-eyed creature looming over a fallen fighter", ["inks", "colour"]),
      art("manga/battle-page", "Full-colour battle page with a goblin army"),
      art("manga/brute-sheet", "Character sheet for a hulking green brute"),
      art("manga/heroine-sheet", "Turnaround of the young heroine"),
      art("manga/night-page", "Full-colour page of a couple at night"),
      art("manga/shadow-page", "Inked page of a shadow creature attacking"),
      art("manga/rooftops-page", "Inked page of a figure crossing the rooftops"),
      art("manga/chase-page", "Inked chase through a stone stairway"),
      art("manga/flashback-page", "Inked page of a fighter's flashback"),
    ],
  },
];

/** Gallery piece; `title` doubles as the name on the closed strip, so keep it short. */
export type GalleryItem = Piece & { title: string; caption: string };

const piece = (path: string, title: string, caption: string): GalleryItem => ({
  ...art(path, `${title}, ${caption.toLowerCase()} by Ufan Studio`),
  title,
  caption,
});

const process = (base: string, steps: string[], title: string, caption: string): GalleryItem => ({
  ...progression(base, `${title}, ${caption.toLowerCase()} by Ufan Studio`, steps),
  title,
  caption,
});

/**
 * Additional work below the case studies, shown as expanding strips.
 * Each inner array is one row; keep rows to about 5–10 pieces so the open panel stays large.
 */
export const galleryRows: GalleryItem[][] = [
  [
    piece("gallery/warband", "Warband", "Fantasy world key art"),
    process("gallery/elders", ["inks", "colour"], "Elders", "Fantasy world key art"),
    piece("gallery/sky-riders", "Sky riders", "Fantasy world key art"),
    process("gallery/pair", ["inks", "colour"], "Villagers", "Character design"),
    process("gallery/chief", ["inks", "colour"], "Chief", "Character design"),
    process("gallery/hunter", ["inks", "colour"], "Hunter", "Character design"),
    process("gallery/sisters", ["inks", "colour"], "Sisters", "Character design"),
    piece("gallery/lion-mane", "Lion mane", "Character design"),
    piece("gallery/scout", "Scout", "Character design"),
    piece("gallery/ruko-ngwe", "Ruko N'gwe", "Character design"),
  ],
  [
    piece("gallery/ensemble", "Ensemble", "Commissioned key art"),
    process("gallery/blade", ["sketch", "inks"], "Blade", "Commissioned illustration"),
    piece("gallery/leap", "Leap", "Commissioned illustration"),
    process("gallery/ice-cream-truck", ["inks", "colour"], "Truck", "Prop design"),
    process("gallery/dancer", ["inks", "colour"], "Dancer", "Character design"),
    process("gallery/buzzer-beater", ["inks", "colour"], "Buzzer", "Sports comic illustration"),
    piece("gallery/cast-lineup", "Line-up", "Character line-up"),
    piece("gallery/rain-blade", "Rain", "Cover art"),
  ],
  [
    piece("gallery/aze-and-bo", "Aze & Bo", "Comic cover"),
    piece("gallery/black-to-the-future", "Black to the Future", "Cover art"),
    piece("gallery/high-jump", "High jump", "Sports comic illustration"),
    piece("gallery/shadow-tree", "Shadow", "Creature design"),
    piece("gallery/crystal", "Crystal", "Character illustration"),
    piece("gallery/ent", "Ent", "Creature design"),
    piece("gallery/twin-monks", "Monks", "Character design"),
    process("gallery/antlers", ["inks", "colour"], "Antlers", "Character design"),
    piece("gallery/veiled", "Veiled", "Character sheet"),
    piece("gallery/skyline", "Skyline", "Comic page"),
  ],
];
