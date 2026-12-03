export const HLS_VIDEO_URL =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  colSpan: string;
  aspectClass: string;
  image: string;
  summary: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export interface JournalEntry {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  tag: string;
  image: string;
  content: string[];
}

export interface ExplorationItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  column: "left" | "right";
  rotation: number;
  image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    slug: "automotive-motion",
    title: "Automotive Motion",
    category: "Digital Cockpit & Motion",
    year: "2026",
    client: "Vektor Mobility",
    colSpan: "md:col-span-7",
    aspectClass: "aspect-[16/11] md:aspect-[16/10]",
    image: "/images/work-automotive.jpg",
    summary:
      "Reimagining the real-time telemetry and spatial HUD interface for an electric grand tourer, balancing sub-millisecond legibility with tactile micro-motion.",
    deliverables: [
      "Spatial Instrument Cluster",
      "60fps WebGL Prototype",
      "Motion Design System",
      "Acoustic Feedback Spec",
    ],
    metrics: [
      { label: "Frame Budget", value: "120Hz" },
      { label: "Glance Time", value: "-34%" },
      { label: "Design Tokens", value: "420+" },
    ],
  },
  {
    id: "02",
    slug: "urban-architecture",
    title: "Urban Architecture",
    category: "Spatial Web & Editorial",
    year: "2025",
    client: "Kessler & Partners",
    colSpan: "md:col-span-5",
    aspectClass: "aspect-[4/4.4] md:aspect-[4/4.8]",
    image: "/images/work-architecture.jpg",
    summary:
      "An interactive monograph and digital archive for a Chicago architectural practice, pairing brutalist typographic grids with real-time daylight simulations.",
    deliverables: [
      "Editorial Web Experience",
      "Interactive Archive",
      "Custom Type Scale",
      "CMS Architecture",
    ],
    metrics: [
      { label: "Avg. Session", value: "4m 42s" },
      { label: "Lighthouse", value: "99/100" },
      { label: "Archived Works", value: "68" },
    ],
  },
  {
    id: "03",
    slug: "human-perspective",
    title: "Human Perspective",
    category: "Interactive Documentary",
    year: "2025",
    client: "Civic Commons Lab",
    colSpan: "md:col-span-5",
    aspectClass: "aspect-[4/4.4] md:aspect-[4/4.8]",
    image: "/images/work-human.jpg",
    summary:
      "A sensory audio-visual portrait series exploring craftspeople across the Midwest through synchronized HLS chapters and intimate spatial typography.",
    deliverables: [
      "Art Direction",
      "Adaptive HLS Player",
      "Scroll Choreography",
      "Accessibility Architecture",
    ],
    metrics: [
      { label: "Completion Rate", value: "84%" },
      { label: "Chapters", value: "12" },
      { label: "Press Features", value: "9" },
    ],
  },
  {
    id: "04",
    slug: "brand-identity",
    title: "Brand Identity",
    category: "Identity & Packaging System",
    year: "2026",
    client: "Monolith Acoustics",
    colSpan: "md:col-span-7",
    aspectClass: "aspect-[16/11] md:aspect-[16/10]",
    image: "/images/work-brand.jpg",
    summary:
      "Complete visual identity, tactile packaging architecture, and flagship digital commerce platform for a precision reference audio manufacturer.",
    deliverables: [
      "Visual Identity System",
      "Tactile Packaging",
      "Flagship Web Store",
      "3D Product Direction",
    ],
    metrics: [
      { label: "Launch Sellout", value: "48 hrs" },
      { label: "Conversion Lift", value: "+58%" },
      { label: "Markets", value: "18" },
    ],
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "j1",
    slug: "nuance-in-motion-systems",
    title: "The Unseen Grammar of Micro-Transitions",
    excerpt:
      "Why the final 150 milliseconds of an easing curve determine whether an interface feels alive or mechanical.",
    readTime: "6 min read",
    date: "Feb 18, 2026",
    tag: "Motion",
    image: "/images/journal-1.svg",
    content: [
      "Every digital interface communicates intent before a single word is read. When a pill border catches light on hover or a counter settles with calibrated deceleration, the user registers craft subconsciously.",
      "Across production design systems, motion is too often bolted on at the end as decoration. Instead, treating timing, blur, and spatial continuity as first-class tokens creates cohesion across complex product surfaces.",
      "In practice, this means designing easing curves alongside typography: pairing the sharp editorial poise of Instrument Serif with measured cubic-bezier trajectories that never rush the eye.",
    ],
  },
  {
    id: "j2",
    slug: "designing-with-adaptive-video",
    title: "Atmospheric Video Without Compromising Speed",
    excerpt:
      "Streaming ambient motion with HLS.js while preserving sub-second interactivity and battery efficiency.",
    readTime: "5 min read",
    date: "Jan 29, 2026",
    tag: "Engineering",
    image: "/images/journal-2.svg",
    content: [
      "Full-bleed background video often fails on the web because teams ship monolithic MP4 files that stall initial paint and punish mobile bandwidth.",
      "By adopting adaptive HLS streaming via hls.js alongside native Safari playback, ambient motion negotiates bitrate gracefully and pairs cleanly with dark gradient scrims.",
      "Combined with GPU-composited transforms and strict lifecycle cleanup, atmospheric video becomes an architectural material rather than a performance liability.",
    ],
  },
  {
    id: "j3",
    slug: "editorial-grids-for-modern-software",
    title: "Notes on Restraint in Dark Interfaces",
    excerpt:
      "Working in near-black luminance spaces demands disciplined contrast ratios, hairline strokes, and quiet color accents.",
    readTime: "4 min read",
    date: "Jan 11, 2026",
    tag: "Design Systems",
    image: "/images/journal-3.svg",
    content: [
      "Dark surfaces at 4% lightness leave nowhere to hide sloppy spacing. When shadows lose depth against obsidian backgrounds, 1px hairline strokes and subtle surface steps carry the entire spatial hierarchy.",
      "Reserving saturated gradients strictly for interactive thresholds—rings, progress indicators, and active hover borders—keeps the canvas calm while rewarding exploration.",
    ],
  },
  {
    id: "j4",
    slug: "chicago-winter-light-studies",
    title: "Steel, Glass, and Winter Light in Chicago",
    excerpt:
      "How Great Lakes architecture and cold atmospheric palettes inform the proportions of Collection '26.",
    readTime: "7 min read",
    date: "Dec 14, 2025",
    tag: "Perspective",
    image: "/images/journal-4.svg",
    content: [
      "Walking along the Chicago River in January reveals an unmistakable palette: wet slate, brushed aluminum, and cool cobalt light breaking across Miesian curtain walls.",
      "Those proportions—tall vertical rhythms contrasted against generous horizontal breathing room—directly shaped the grids, serif italics, and steel-blue highlights throughout this portfolio.",
    ],
  },
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: "e1",
    title: "Refraction Study 01",
    medium: "Shader / WebGL",
    year: "2026",
    column: "left",
    rotation: -4,
    image: "/images/exp-1.jpg",
  },
  {
    id: "e2",
    title: "Monolith Typography",
    medium: "Editorial Grid",
    year: "2026",
    column: "right",
    rotation: 3,
    image: "/images/exp-2.svg",
  },
  {
    id: "e3",
    title: "Cobalt Waveforms",
    medium: "Generative Audio",
    year: "2025",
    column: "left",
    rotation: 2.5,
    image: "/images/exp-3.jpg",
  },
  {
    id: "e4",
    title: "Kinetic Horizon",
    medium: "Motion Study",
    year: "2025",
    column: "right",
    rotation: -3.5,
    image: "/images/exp-4.svg",
  },
  {
    id: "e5",
    title: "Tactile Glass Matrix",
    medium: "3D Material",
    year: "2026",
    column: "left",
    rotation: -2,
    image: "/images/exp-5.svg",
  },
  {
    id: "e6",
    title: "Silent Architecture",
    medium: "Spatial Study",
    year: "2025",
    column: "right",
    rotation: 4,
    image: "/images/exp-6.svg",
  },
];

export const STATS = [
  { value: "20+", label: "Years Experience" },
  { value: "95+", label: "Projects Done" },
  { value: "200%", label: "Satisfied Clients" },
];
