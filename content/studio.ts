// Home trust strip, About page story and team.

export const trustStats = [
  { value: "CAFCI", label: "Member, Caribbean animation and film cluster" },
  { value: "15+", label: "Clients served" },
  { value: "7", label: "Years operating" },
  { value: "500+", label: "Pages produced" },
];

export const homeHeadline = {
  title: "Comics, illustration and animation for publishers, NGOs and studios.",
  intro:
    "From comic books and character illustration to animation and visual development, Ufan Studio works with creators, publishers, organisations and production teams to turn ideas into finished visual work.",
};

export const studioStory = [
  "Ufan Studio is an Abuja-based creative production studio working across comics, illustration, animation and visual development, producing artwork for independent creators, publishers, organisations and production studios.",
  "Ufan began with a shared interest in comics, animation and the possibilities of telling African stories through visual art. Co-founded by Ebenezer Akeju and Emmanuel J. Okanya in 2019, the studio was built around a desire to develop original characters, explore different worlds and produce work that could stand alongside the best in the industry.",
  "As our experience grew, so did the kind of projects we took on. Today, our work extends from comic books and graphic novels to commercial illustration, character development, storyboarding and animation. We’ve worked with clients and creative partners across Nigeria, the Caribbean, the United Kingdom, Europe and North America.",
  "Our projects include educational publications, original comic properties, promotional artwork and visual production for animation. Some clients arrive with a finished script and clear references; others need help developing the idea first. We work with both.",
];

export const founderNote = {
  heading: "Founder background",
  body: "Ebenezer Akeju leads Ufan Studio’s business and creative direction, overseeing client relationships, project development and production. His background in Mechanical Engineering and Nigeria’s electricity regulatory sector shapes how the studio plans, communicates and delivers.",
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  /** Path under /public. Leave undefined to show an initials placeholder. */
  photo?: string;
};

export const team: TeamMember[] = [
  {
    name: "Ebenezer Akeju",
    role: "Co-founder and Creative Director",
    bio: "Leads the studio’s business and creative direction, from client relationships to project development and production.",
  },
  {
    name: "Emmanuel J. Okanya",
    role: "Co-founder and Art Director",
    bio: "A filmmaker and visual storyteller, Emmanuel leads the Art Department, turning clients’ visions into compelling visuals with a story-driven approach that bridges script and screen.",
  },
  {
    name: "Samuel",
    role: "Penciller",
    bio: "Samuel builds the page first. His pencils set the composition, pacing and action that every artist after him works from.",
  },
  {
    name: "David Pam",
    role: "Penciller",
    bio: "David turns a script into pages with clear action and characters that read at a glance. Panel by panel, he keeps the story easy to follow.",
  },
  {
    name: "Emmanuel Akpan",
    role: "Colourist",
    bio: "Emmanuel brings the line art to life with colour. He handles palette, lighting and mood, and keeps the colours consistent from the first page to the last.",
  },
  {
    name: "Ezekiel",
    role: "Colourist",
    bio: "Ezekiel colours our pages and develops the palettes that give each book its atmosphere, keeping every page of a long project part of the same story.",
  },
  {
    name: "Emerald",
    role: "Project Management Trainee",
    bio: "Emerald keeps projects moving. She tracks schedules, organises files and makes sure updates and artwork reach clients on time.",
  },
];
