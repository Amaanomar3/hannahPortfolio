// Site content — extracted from Figma "Personal Portfolio (Copy)" › Portfolio page.
// Edit copy here; sections render from these arrays.

export const nav = [
  { label: "About Me", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Get in Touch", href: "#contact" },
];

export const contact = {
  email: "hannahchetty5@gmail.com",
  location: "Cape Town, South Africa",
  openTo: ["Full-time", "Part-Time", "Freelance"],
  arrangement: "Remote & On Site",
  responseTime: "Usually within 24 hours",
  cv: "/Hannah-Chetty-CV.pdf", // TODO: drop the real PDF in /public
  behance: "#", // TODO: real Behance URL
};

type TagVariant = "education" | "freelance" | "part-time" | "full-time";

export interface Project {
  id: string;
  title: string;
  description: string;
  footer: string;
  tags: { label: string; variant: TagVariant }[];
  bg: string; // card media background behind the thumbnail
  image?: string; // thumbnail (case-study hero preview)
  href: string;
}

export const projects: Project[] = [
  {
    id: "csix",
    title: "CSIx Dashboard",
    description:
      "Cooperated on the planning, design, and final creation of a data-driven dashboard intended to both record and display large quantities of valuable information and metrics for companies managing CSI portfolios.",
    footer: "Web App, partly Mobile",
    tags: [
      { label: "Part-Time", variant: "part-time" },
      { label: "Freelance", variant: "freelance" },
    ],
    bg: "#0c202e",
    image: "/projects/csix/hero.png",
    href: "/work/csix",
  },
  {
    id: "giftees",
    title: "Giftees Website Redesign",
    description:
      "Cooperated on the complete re-brand and re-design of a platform that used online communication to assist in physical gift-giving — created by the aspiring company Giftees, based in Amsterdam.",
    footer: "Website",
    tags: [
      { label: "Part-Time", variant: "part-time" },
      { label: "Freelance", variant: "freelance" },
    ],
    bg: "#fd5353",
    image: "/projects/giftees/hero.png",
    href: "/work/giftees",
  },
  {
    id: "harvest",
    title: "Harvest Direct Mobile App",
    description:
      "Created, from scratch, a complete brand identity, an ideal consumer base, and a mobile shopping application — with a rewards feature, for a company called Harvest Direct, created by the college curriculum.",
    footer: "Mobile App & Brand",
    tags: [
      { label: "Full-Time", variant: "full-time" },
      { label: "Education", variant: "education" },
    ],
    bg: "#fff7f1",
    image: "/projects/harvest/hero.png",
    href: "/work/harvest",
  },
];

export interface Experience {
  period: string;
  title: string;
  org: string;
  description: string;
  tags: { label: string; variant: TagVariant }[];
}

// NOTE: org/sub-text under each role was small in the Figma render and shown as
// the same line across entries — verify against the source if it should differ.
export const experience: Experience[] = [
  {
    period: "2022 – 2025",
    title: "BA Graphic Design",
    org: "GDC – Greenside Design Centre · Online",
    description:
      "Studied remotely for my Bachelor's Degree in Graphic Design and Visual Communications. I studied in both part-time and full-time environments.",
    tags: [
      { label: "Education", variant: "education" },
      { label: "Part-Time", variant: "part-time" },
    ],
  },
  {
    period: "2022 – 2023",
    title: "PURE. Digital Discipleship",
    org: "GDC – Greenside Design Centre · Online",
    description:
      "Worked part-time for a Start-Up company that focused on marketing through social media, as well as Web Design and basic branding.",
    tags: [{ label: "Part-Time", variant: "part-time" }],
  },
  {
    period: "2023 – 2024",
    title: "Entrepreleaders",
    org: "GDC – Greenside Design Centre · Online",
    description:
      "Worked part-time and studied at a School for Business & Entrepreneurship. I tackled a variety of Design work — from media design & video editing to print design.",
    tags: [
      { label: "Education", variant: "education" },
      { label: "Part-Time", variant: "part-time" },
    ],
  },
  {
    period: "2022 – now",
    title: "Freelancer",
    org: "GDC – Greenside Design Centre · Online",
    description:
      "I have been managing a variety of freelance clients consistently for almost 5 years since graduating high school. Including: Web Design, Branding, Social Media, UI/UX.",
    tags: [{ label: "Part-Time", variant: "part-time" }],
  },
];

// level out of 5. Icons map to PortfolioAssets/App Icons copied into /public/proficiency.
// Icon→tool mapping is a best guess — swap the `icon` numbers if any are off.
// `egg` keys a CSS-only hover easter egg in About.astro that mimics each app's
// signature behaviour (e.g. Figma multiplayer cursor, Blender 3D tumble).
export const proficiencies = [
  { name: "Figma", icon: "/proficiency/1.png", level: 5, egg: "figma" },
  { name: "Illustrator", icon: "/proficiency/4.png", level: 4, egg: "illustrator" },
  { name: "Photoshop", icon: "/proficiency/7.png", level: 3, egg: "photoshop" },
  { name: "InDesign", icon: "/proficiency/2.png", level: 4, egg: "indesign" },
  { name: "AfterEffects", icon: "/proficiency/5.png", level: 3, egg: "aftereffects" },
  { name: "Procreate", icon: "/proficiency/8.png", level: 4, egg: "procreate" },
  { name: "Framer", icon: "/proficiency/3.png", level: 3, egg: "framer" },
  { name: "Canva", icon: "/proficiency/6.png", level: 5, egg: "canva" },
  { name: "Blender", icon: "/proficiency/9.png", level: 2, egg: "blender" },
];
