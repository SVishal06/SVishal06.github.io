export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" }
] as const;

export const skillGroups = [
  { label: "Languages", skills: ["Python", "Java", "C", "TypeScript"] },
  {
    label: "AI / NLP",
    skills: ["Llama 3.3 70B", "DistilBERT", "Hugging Face Transformers", "Multilingual NLP"]
  },
  { label: "Frontend", skills: ["Next.js", "Angular", "Flutter", "Figma"] },
  {
    label: "Backend and data",
    skills: ["Node.js", "Express.js", "REST APIs", "Prisma ORM", "PostgreSQL", "MongoDB", "MySQL"]
  },
  {
    label: "Tools",
    skills: ["Git", "Linux", "Vercel", "Cloudflare", "Blender", "Google Earth Engine"]
  }
];

export type Project = {
  tag: string;
  title: string;
  summary: string;
  points: string[];
  link?: string;
  codeLink?: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  visual?: boolean;
  visualSrc?: string;
  visualAlt?: string;
  visualCaption?: string;
};

export const featuredProject: Project = {
  tag: "Featured project",
  title: "FMCG Distribution Unit Management System",
  summary:
    "Full-stack platform built for a real distribution business with business-specific rules around collections, tenant access, and long-running uptime constraints.",
  points: [
    "Built dynamic payment spillover logic to handle ledger flow across pending dues.",
    "Added multi-tenant RBAC so separate business roles could operate in the same system with clear boundaries.",
    "Supported CSV bulk upload for faster day-to-day operational entry.",
    "Used a keep-alive cron setup to protect uptime on free-tier hosting."
  ],
  link: "https://fmcg-app-ten.vercel.app",
  codeLink: "https://github.com/SVishal06/FMGCDT",
  secondaryLink: {
    label: "Read build notes",
    href: "https://vishalbuild.hashnode.dev"
  }
};

export const inventoryProject: Project = {
  tag: "Live, in use",
  title: "B2B Ordering and Inventory Platform",
  summary:
    "An ordering platform for two distributors, Super Traders and VL Traders, that grew out of my design thinking project. My father's business runs its catalog, stock, and shop orders on it.",
  points: [
    "890+ product catalog across 11 brands, a staff panel, and a Flutter shop app.",
    "Shops sign up, get approved, and place orders. Staff move each order from Placed to Delivered on the web or in the app.",
    "Versioned REST API with separate shop and staff JWT tokens, retry-safe orders, and edit-conflict checks.",
    "CSV stock uploads with row validation and all-or-nothing transactions. Security-tested with 86 hostile API requests.",
    "Built with Next.js, TypeScript, PostgreSQL, Prisma, and Flutter, deployed on Vercel."
  ],
  link: "https://inventory-catalog-gray.vercel.app/",
  visual: true,
  visualSrc: "/placeholders/inventory-catalog.png",
  visualAlt: "Home page of the Super Traders & VL Traders catalog, showing the two companies and their brands"
};

export const remoteSensingProject: Project = {
  tag: "Remote sensing",
  title: "India Space Academy Summer Training Program 2026",
  summary:
    "Two geospatial analysis projects delivered as formatted reports using satellite-derived indicators and Google Earth Engine workflows.",
  points: [
    "Mapped drought severity using VCI, or Vegetation Condition Index.",
    "Analyzed urban heat island effects using LST, or Land Surface Temperature.",
    "Focused on readable output and structured reporting, not only map generation."
  ]
};

export const blenderProject: Project = {
  tag: "Beyond code",
  title: "Katana Render in Blender",
  summary:
    "A cinematic katana render built in Blender and rendered with Cycles.",
  points: [
    "Modeled the blade, guard, and wrapped handle as a single studio scene.",
    "Iterated on lighting and compositing across many test renders to get the final look.",
    "Worked through the scene using a Blender MCP integration."
  ],
  visual: true,
  visualSrc: "/placeholders/katana-render.png",
  visualAlt: "Blender Cycles render of a katana with a polished curved blade and a wrapped handle, lit against a dark background",
  visualCaption: "Final render."
};

export const c6Venture = {
  title: "C6 (CarbonOps)",
  summary:
    "A carbon-aware job scheduler that shifts non-urgent cloud jobs to lower-carbon grid windows, with a live CO2-savings dashboard. I built the frontend and did the competitive research. C6 was a Top 10 finalist at the AICCI Startup Summit 2026.",
  status: "Praxis, a pre-registered SaaS startup · Co-founder, research and technical team"
};
