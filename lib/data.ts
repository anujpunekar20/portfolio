export const skillGroups = [
  {
    label: "Backend",
    items: [
      "Golang",
      "Python",
      "gRPC",
      "ConnectRPC",
      "Protocol Buffers",
      "REST APIs",
      "Node.js",
      "Express.js",
    ],
  },
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "Svelte",
      "SvelteKit",
      "Vue",
      "React",
      "Next.js",
      "Tailwind CSS",
      "StyleX",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Ent ORM", "SQLC"],
  },
  { label: "Cloud", items: ["AWS"] },
  {
    label: "Tools",
    items: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Buf",
      "Typst",
      "Figma",
      "Storybook",
      "Playwright",
    ],
  },
];

export interface WorkProject {
  name: string;
  product: string;
  desc: string;
  isCurrent?: boolean;
  stack: string[];
  bullets: string[];
}

// Everything below was built at Codesmithdev; the employer header lives in Work.tsx.
export const workProjects: WorkProject[] = [
  {
    name: "Mechanical X Advantage",
    product: "HVAC services platform",
    desc: "Leading the RFQ module and building equipment management in Vue.",
    isCurrent: true,
    stack: ["Vue", "JavaScript", "Tailwind CSS"],
    bullets: [
      "Led development of the RFQ module: vendor invites, an external review page for vendors, and accept/reject flows with separate views per role.",
      "Built the equipment management section, with a categorized form, inline validation, ID tracking and pagination.",
      "Added search suggestions while typing across list views, with debounced requests and matched-field labels.",
    ],
  },
  {
    name: "Wauld",
    product: "Digital credential platform",
    desc: "Owned the Go credential API: 10,000+ credentials issued for 450+ users.",
    stack: [
      "Golang",
      "ConnectRPC",
      "Ent ORM",
      "PostgreSQL",
      "SvelteKit",
      "TypeScript",
    ],
    bullets: [
      "Developed and owned the credential lifecycle API in Go (issuance, revocation, expiry and downloads), with role-based access control on each operation.",
      "Owned the image-attribute feature end to end: the data model, API contracts, a two-phase draft/publish flow and the Svelte designer UI.",
      "Engineered bulk send, void and download, with async processing and an email when each job finishes.",
      "Built credential-expiry emails at 30, 7 and 1 day before expiry, and wrote Go unit and integration tests for access rules, services and email workers.",
      "Fixed an urgent production auth gap that let unverified recipients reach the dashboard.",
    ],
  },
  {
    name: "Edopia",
    product: "AI-powered learning platform",
    desc: "Shipped the Avatar Studio, from the Go service to the Svelte UI.",
    stack: ["Golang", "SvelteKit", "TypeScript", "PostgreSQL", "Typst"],
    bullets: [
      "Designed and shipped the Avatar Studio: a Go service layer and a gamified Svelte UI with five progression levels and a live layered preview.",
      "Built a Typst PDF pipeline that emails formatted documents, plus Go workers and templates for seven student emails.",
    ],
  },
  {
    name: "ALTA",
    product: "Language assessment platform",
    desc: "Built steps of the assessment intake wizard and reviewed 40 teammate PRs.",
    stack: ["Svelte", "TypeScript", "StyleX"],
    bullets: [
      "Built the contact, address and test-preference steps and the industry-specific pages (medical, education, Seal of Biliteracy).",
      "Made the form responsive across mobile and desktop, with tooltips and aria-labels.",
      "Reviewed 40 teammate PRs for Figma spacing, design tokens and simpler control flow.",
    ],
  },
  {
    name: "Royalflush",
    product: "Field-service platform",
    desc: "Shipped features and fixes in the admin app and customer portal.",
    stack: ["Vue", "Nuxt", "Pinia", "TypeScript"],
    bullets: [
      "Built technician selection review and multi-apprentice assignment in the Vue admin app, and fixed invoice and estimate PDFs in the Nuxt customer portal.",
    ],
  },
];

export interface Project {
  name: string;
  desc: string;
  tags: string[];
  github?: string;
  image?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: "Carrier",
    desc: "A job search app that collects tech openings from 10 sources in one place, with filters and tracking for each application from saved to offer. Go scrapers refresh the listings and remove stale ones.",
    tags: ["Golang", "Ent ORM", "PostgreSQL", "SvelteKit", "Docker"],
    github: "https://github.com/anujpunekar20/carrier",
  },
  {
    name: "void-ui",
    desc: "A dark-first React component library, published to npm and used to build this site. 12 components with square corners, hard offset shadows and one accent color you can override at runtime.",
    tags: ["React", "TypeScript", "StyleX", "Storybook"],
    github: "https://github.com/anujpunekar20/void-ui",
    image: "/screenshots/void-ui.png",
    live: "https://void-ui-delta.vercel.app",
  },
  {
    name: "Anwaya",
    desc: "In development: a mental health platform where people will be able to find and book therapists and quickly reach crisis helplines. So far it has a Go API with Google sign-in and separate access for clients, therapists and admins.",
    tags: ["Golang", "PostgreSQL", "SQLC", "SvelteKit", "Docker"],
  },
  {
    name: "Dubbit",
    desc: "Video translation with lip-sync: a Flask API chaining Whisper (speech recognition), NLLB-200 (translation), Coqui TTS and Wav2Lip into one automated pipeline.",
    tags: ["Python", "Flask", "Whisper", "Wav2Lip"],
    github: "https://github.com/anujpunekar20/dubbit",
  },
];
