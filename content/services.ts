// Services and prices. Edit prices and turnarounds here; the Home and
// Services pages both read from this list.

import { art, type Artwork } from "./images";

export type Service = {
  slug: string;
  title: string;
  /** One line used on the Home page service blocks. */
  summary: string;
  /** "What it is" paragraphs on the Services page. */
  description: string[];
  deliverables: string[];
  startingPrice: string;
  /** Short reminder under the price. */
  priceNote: string;
  turnaround: string;
  /** Illustration shown with the service on the Services page. */
  image: Artwork;
  /** Show on the Home page service blocks. */
  featured: boolean;
};

/** Shown in a box under the Services page introduction. */
export const pricingNotice = {
  title: "Please read before requesting a quote",
  body: "Starting prices are a guide for planning. Your final quotation is set after we review your project, and it can change if the scope, page count, complexity or timeline changes. Any revised quotation is shared with you and agreed before the new work begins.",
};

const startingOnly = "Starting price only. Final quotation depends on scope and may change with it.";

export const services: Service[] = [
  {
    slug: "comic-production",
    title: "Comics and Sequential Art",
    summary:
      "From single comic pages to complete graphic novels, we develop illustrated stories with attention to character, composition, pacing and detail, working from your script or shaping the visual direction from the start.",
    description: [
      "A good comic takes more than good individual drawings. Every page has to work with the next. Characters need to remain consistent, scenes need to read clearly and the artwork needs to carry the story from beginning to end.",
      "We handle every stage of comic production for independent creators, publishers and organisations: comic books, graphic novels, educational comics and other sequential artwork. Bring us a finished script or a project that needs more visual development, and we’ll set a direction for the artwork.",
    ],
    deliverables: [
      "Comic page layouts and thumbnails",
      "Character development and reference sheets",
      "Pencils and line art",
      "Inking and colouring",
      "Lettering and page composition",
      "Cover illustrations",
      "Print-ready and digital publication files",
    ],
    startingPrice: "From $150 per page, covering line art, colour and lettering",
    priceNote: startingOnly,
    turnaround: "4 to 6 pages per week, depending on the scope and production requirements",
    image: art("services/comics", "A row of comic heroes from Ufan Studio projects"),
    featured: true,
  },
  {
    slug: "animation",
    title: "Animation",
    summary:
      "Storyboards and animation for projects that need movement, timing and visual storytelling, from explainers and awareness campaigns to narrative productions.",
    description: [
      "Some stories and ideas are better communicated through movement and sequence. Animation brings them together, whether you’re introducing a product, communicating an important message or developing an original story.",
      "We work in 2D and 3D for explainers, awareness campaigns, product films and narrative projects, from visual direction and assets to animation and final compositing, shaped to each project’s audience, style and delivery needs.",
    ],
    deliverables: [
      "2D and 3D animation",
      "Character development and rigging",
      "Storyboarding and animatics",
      "Background and environment assets",
      "Character and object animation",
      "Compositing and final rendering",
      "Platform-ready video exports",
    ],
    startingPrice: "Quoted per project",
    priceNote: "Animation is quoted per project after review.",
    turnaround: "3 to 6 weeks per finished minute, depending on complexity and animation style",
    image: art("services/animation", "A character turnaround from inks to colour"),
    featured: true,
  },
  {
    slug: "character-design",
    title: "Illustration, Character Design and Visual Development",
    summary:
      "Characters, environments, covers, concept art and promotional illustrations that give your ideas a recognisable visual identity across publications, campaigns and productions.",
    description: [
      "Whether you’re developing a new character, building a fictional world, creating a book cover or producing illustrations for a campaign, the visual direction matters. We create original artwork for publishing, entertainment and advertising, from single illustrations and character concepts to larger collections and visual references.",
      "For projects that need a consistent visual language, we develop character sheets, environments, props and style guides that carry the same direction across multiple artists, pages or production stages.",
    ],
    deliverables: [
      "Character concepts and designs",
      "Character turnarounds and expression sheets",
      "Creature and environment design",
      "Concept art and visual development",
      "Book covers and promotional illustrations",
      "Commercial and editorial illustration",
      "Colour studies and visual style guides",
      "Key art and production artwork",
    ],
    startingPrice: "From $250 per character for character design commissions",
    priceNote: startingOnly,
    turnaround: "1 to 2 weeks per character, depending on the design requirements",
    image: art("services/character-design", "Character designs shown from inks to colour"),
    featured: true,
  },
  {
    slug: "storyboards",
    title: "Storyboards",
    summary: "Illustrated sequences that show directors, clients and production teams how a project flows before production begins.",
    description: [
      "A script describes what happens. A storyboard gives everyone a clearer picture of how it happens.",
      "We turn scripts and briefs into illustrated sequences that show directors, clients and production teams how a project flows before animation or filming, covering shot composition, camera direction, character movement and scene progression.",
    ],
    deliverables: [
      "Script breakdown and shot planning",
      "Rough storyboard sketches",
      "Clean storyboard illustrations",
      "Camera and composition notes",
      "Character movement and action direction",
      "PDF storyboard presentations",
      "Individual frame exports",
    ],
    startingPrice: "From $15 per panel",
    priceNote: startingOnly,
    turnaround: "50 to 80 panels per week, depending on complexity and level of detail",
    image: art("services/storyboards", "Characters from Black to the Future"),
    featured: false,
  },
];
