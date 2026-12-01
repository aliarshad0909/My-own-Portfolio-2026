/**
 * Central site configuration.
 * Everything here is safe to edit without touching page layouts.
 * Empty strings hide the related UI — never put placeholder contact details here.
 */

export type SocialLink = {
  label: string;
  /** Leave empty until the profile is live; empty links are not rendered. */
  url: string;
  icon: "linkedin" | "github" | "instagram" | "facebook" | "behance" | "dribbble" | "youtube" | "x";
};

export type FreelanceProfile = {
  id: "upwork" | "fiverr";
  label: string;
  ctaLabel: string;
  /** Empty string keeps the platform cleanly inactive until a verified URL is supplied. */
  url: string;
};

export const FREELANCE: Record<"upwork" | "fiverr", FreelanceProfile> = {
  upwork: {
    id: "upwork",
    label: "Upwork",
    ctaLabel: "Hire Me on Upwork",
    url: "https://www.upwork.com/freelancers/~011274422835620f07",
  },
  fiverr: {
    id: "fiverr",
    label: "Fiverr",
    ctaLabel: "Find Me on Fiverr",
    url: (process.env.NEXT_PUBLIC_FIVERR_URL ?? "").trim(),
  },
};

export const SITE = {
  name: "Ali Arshad",
  brandMarkText: "ALI ARSHAD",
  descriptor: "Personal Studio",
  positioning: "Independent Creative & Digital Studio",
  role: "Designer, Developer & Creative Technologist",
  tagline: "Creative thinking. Technical execution. Business understanding.",
  description:
    "Ali Arshad is an independent designer, developer and creative technologist. He builds custom web applications with Next.js, AI agents and n8n workflow automation, produces video editing, motion graphics and Blender 3D product visualization, and brings brand management and supply chain experience to every project.",
  /** Production URL, e.g. https://aliarshad.co — set NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, ""),
  /** Public contact email — set NEXT_PUBLIC_CONTACT_EMAIL. Hidden when empty. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /**
   * Availability statement shown on /contact. Leave empty until verified,
   * e.g. "Taking on new projects from February".
   */
  availability: "",
  /** Verified social profiles; optional profiles remain hidden until configured. */
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aliarshad09/", icon: "linkedin" },
    { label: "Instagram", url: "https://www.instagram.com/aliarshad.co/", icon: "instagram" },
    { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61589134283009", icon: "facebook" },
    { label: "GitHub", url: (process.env.NEXT_PUBLIC_GITHUB_URL ?? "").trim(), icon: "github" },
  ] as SocialLink[],
};

export const activeSocials = (): SocialLink[] => SITE.socials.filter((s) => s.url.trim() !== "");

export type NavItem = { label: string; href: string };

/** Primary desktop header navigation — direct access to the core funnels and studio proof. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Sourcing", href: "/services/product-sourcing" },
  { label: "Software & AI", href: "/services/web-development" },
  { label: "Creative", href: "/services/creative-production" },
  { label: "GPU", href: "/services/gpu-compute" },
  { label: "Library", href: "/creator-library" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

/** Primary service funnels shown at the top of the mobile navigation drawer. */
export const MOBILE_FUNNEL_ITEMS: NavItem[] = [
  { label: "Product Sourcing", href: "/services/product-sourcing" },
  { label: "Sourcing Catalogue (1,436 Models)", href: "/services/product-sourcing/catalog" },
  { label: "Software & AI Automation", href: "/services/web-development" },
  { label: "Creative Production & Brand", href: "/services/creative-production" },
  { label: "GPU & Linux Compute", href: "/services/gpu-compute" },
  { label: "Creator Resource Library", href: "/creator-library" },
];

/** Supporting destinations shown below the primary funnels in the mobile drawer. */
export const MOBILE_SECONDARY_ITEMS: NavItem[] = [
  { label: "All Services Overview", href: "/services" },
  { label: "Work & Portfolio", href: "/work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Live Software Demos", href: "/products" },
  { label: "Calculator Centre (12 Tools)", href: "/tools" },
  { label: "Studio Blog", href: "/blog" },
  { label: "Buyer Guides & Resources", href: "/resources" },
  { label: "Visual Project Planner", href: "/project-planner" },
  { label: "About Ali Arshad", href: "/about" },
  { label: "Experience & Certifications", href: "/experience" },
  { label: "Studio Network", href: "/studio-network" },
  { label: "Games Lab (Experiments)", href: "/games" },
  { label: "Privacy Notice", href: "/privacy" },
];

/** Dedicated in-funnel sub-navigation menus keeping each buyer journey focused and self-contained. */
export const FUNNEL_SUBNAVS = {
  sourcing: [
    { label: "Sourcing Overview", href: "/services/product-sourcing" },
    { label: "Catalogue (1,436)", href: "/services/product-sourcing/catalog" },
    { label: "Categories", href: "/services/product-sourcing/categories" },
    { label: "Suppliers", href: "/services/product-sourcing/suppliers" },
    { label: "Quote Comparison", href: "/services/product-sourcing/quote-comparison" },
    { label: "Freight & Incoterms", href: "/services/product-sourcing/freight-incoterms" },
    { label: "Landed Cost Tool", href: "/tools/landed-cost-calculator" },
  ],
  software: [
    { label: "Web & SaaS Apps", href: "/services/web-development" },
    { label: "E-Commerce", href: "/services/ecommerce-development" },
    { label: "Dashboards", href: "/services/business-dashboards" },
    { label: "n8n Automation", href: "/services/n8n-automation" },
    { label: "AI Agents", href: "/services/ai-agents" },
    { label: "Live Software Demos", href: "/products" },
  ],
  creative: [
    { label: "Creative Production", href: "/services/creative-production" },
    { label: "Video Editing", href: "/services/creative-production/video-editing" },
    { label: "Short-Form Social", href: "/services/creative-production/social-video" },
    { label: "Motion Graphics", href: "/services/creative-production/motion" },
    { label: "Brand Identity", href: "/services/branding" },
    { label: "Social Setup", href: "/services/social-media-management" },
    { label: "LinkedIn Outreach", href: "/services/linkedin-outreach" },
  ],
} as const;

/** Core top-level pages included in the XML sitemap regardless of header nav trimming. */
export const CORE_SITEMAP_PAGES: string[] = [
  "/",
  "/work",
  "/products",
  "/games",
  "/project-planner",
  "/blog",
  "/case-studies",
  "/services",
  "/services/digital-marketing",
  "/experience",
  "/about",
  "/contact",
  "/privacy",
];

/**
 * Resolve the absolute base URL for metadata, canonicals, robots.txt, and sitemap.xml.
 * Normalizes apex `https://aliarshad.co` to `https://www.aliarshad.co` because the
 * live domain 308-redirects apex to `www`, preventing canonical/sitemap redirect loops.
 */
export function siteBaseUrl(): URL {
  const raw = SITE.url || (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL}` : "http://localhost:3000");
  const parsed = new URL(raw);
  if (parsed.hostname === "aliarshad.co") {
    parsed.hostname = "www.aliarshad.co";
  }
  return parsed;
}
