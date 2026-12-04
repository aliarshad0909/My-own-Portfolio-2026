/**
 * Studio Blog & Engineering Journal (`/blog`, `/blog/[slug]`, `/blog/rss.xml`).
 *
 * Complements `/resources` (evergreen buyer decision guides) with deeply
 * practical engineering build logs, source-backed AI protocol notes, creative
 * workflow breakdowns, product sourcing analysis, single-host GPU scoping,
 * and browser-game dispatches.
 *
 * Truthfulness rules:
 *  - Every build log describes ONLY verified builds, prototypes, tools,
 *    catalog references, or games that genuinely exist in this repository.
 *  - Technical standards & AI ecosystem references cite direct primary specs
 *    and distinguish verified facts from studio perspective.
 *  - Zero fabricated clients, testimonials, metrics, or unverified claims.
 */

import type { LocalSource } from "@/lib/geo/local-content-types";

export const BLOG_CATEGORIES = [
  "AI Developments",
  "Build Logs",
  "Service Explainers",
  "Creative Workflows",
  "Games & Experiments",
  "Business Technology",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogSectionLink = {
  label: string;
  href: string;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Contextual internal or public-download links organically tied to this section. */
  links?: BlogSectionLink[];
};

export type BlogVisual = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** True for dark technical diagrams that should use the obsidian diagram frame. */
  darkDiagram?: boolean;
};

export type BlogPost = {
  slug: string;
  title: string;
  /** Concise SEO title (45-64 chars) keeping search snippets crisp. */
  seoTitle?: string;
  category: BlogCategory;
  topicCluster: "Engineering & Systems" | "AI & Automation" | "Creative & Compute" | "Sourcing & Operations";
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  /** Purposeful domain-specific screenshot, photograph, or architecture diagram. */
  visual?: BlogVisual;
  /** Explicit factual vs. opinion/status note shown cleanly on the article. */
  editorialNote?: string;
  sections: BlogSection[];
  sources?: LocalSource[];
  relatedPostSlugs: string[];
  relatedLinks: { label: string; href: string; kind: string }[];
};

export function estimateReadingMinutes(post: BlogPost): number {
  const words = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 210));
}

export function estimateWordCount(post: BlogPost): number {
  return post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])
    .join(" ")
    .trim()
    .split(/\s+/).length;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "product-sourcing-landed-cost-catalog-checklist",
    title: "Product Sourcing & Landed Cost: Why Factory Unit Price Misleads Buyers",
    seoTitle: "Product Sourcing & Landed Cost: Beyond Factory Unit Price",
    category: "Business Technology",
    topicCluster: "Sourcing & Operations",
    excerpt:
      "A 15% cheaper EXW factory quote often costs more at your warehouse door once carton CBM, internal components, sample revisions, and Incoterms responsibilities enter the math.",
    author: "Ali Arshad",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    tags: ["Product Sourcing", "Landed Cost", "Incoterms", "Supply Chain", "MOQ"],
    visual: {
      src: "/images/services/sourcing-sample-inspection.jpg",
      alt: "Quality specialist inspecting a matte dark polycarbonate suitcase sample on a workbench with calipers and specification checklist",
      width: 1200,
      height: 800,
      caption: "Illustrative editorial scene — physical sample inspection and landed-cost normalization catch hidden trade-offs before bulk deposits move.",
    },
    editorialNote:
      "Grounded in Ali Arshad's BBA in Supply Chain Management, hands-on product sourcing experience, and the non-confidential reference specifications documented in our public Product Sourcing Catalogue.",
    sections: [
      {
        heading: "The trap: two quotes that look identical until the container ships",
        paragraphs: [
          "Almost every first-time importer makes the same understandable mistake: requesting quotes from five factories, sorting the spreadsheet by lowest EXW unit price, and wiring a deposit to row one. Two months later, the surprise arrives—not in the unit price, but in volumetric air/sea freight, missing destination safety documentation, flimsy retail boxes, or unquoted origin port handling charges.",
          "Across the seven product families indexed in our public Product Sourcing Catalogue—kitchen appliances, hard-shell luggage, mobile power accessories, architectural/outdoor LED lighting, educational toys, custom apparel/sportswear, and fashion jewelry—headline EXW unit price routinely represents only half the economic picture.",
        ],
        links: [
          { label: "Search the Product Sourcing Catalogue (1,436 OEM models)", href: "/services/product-sourcing/catalog" },
          { label: "Download Ali Arshad — Product Sourcing Catalogue (PDF)", href: "/downloads/Ali-Arshad-Product-Sourcing-Catalogue.pdf" },
        ],
      },
      {
        heading: "What actually flips the total landed cost (real catalog evidence)",
        paragraphs: [
          "Consider three concrete trade-offs visible directly inside the OEM reference sheets we audited for this studio:",
          "First, hard-shell spinner luggage (such as 20\"/24\"/28\" nested sets like Model HB001 or PC Model 2516) ships in bulky ~54×37×80 cm export cartons. A minor change in nesting configuration or carton dimensions shifts cubic meters (CBM) immediately—turning a seemingly minor freight delta into a major per-unit cost swing.",
          "Second, USB-C PD fast wall chargers (such as regional UK/US/EU GaN adapters in Reference MA-01) can look identical from the outside while differing completely in internal FR-4 PCB spacing, thermal potting, and surge protection. Third, toys and lithium-battery power banks carry strict destination testing requirements (ASTM F963/CPSIA CPC in the US, EN71/CE/REACH in the EU, and UN38.3/MSDS for lithium cells) that must be budgeted before confirming an order.",
        ],
        bullets: [
          "Normalize EXW, FOB, CIF, DAP, and route-dependent DDP onto one apples-to-apples delivered baseline",
          "Separate one-time setup charges (logo plates, packaging dielines, samples) from recurring unit cost",
          "Calculate actual weight versus volumetric weight and full-carton CBM before choosing air express vs. sea LCL/FCL",
          "Inspect physical golden samples against written defect tolerances before approving bulk manufacturing",
        ],
        links: [
          { label: "Inspect Luggage Reference Model HB001 + PDF", href: "/services/product-sourcing/catalog/bags-hb001-abs-spinner-luggage" },
          { label: "Read the Quote Comparison Guide", href: "/services/product-sourcing/quote-comparison" },
          { label: "Read Freight & Incoterms (EXW to DDP)", href: "/services/product-sourcing/freight-incoterms" },
        ],
      },
      {
        heading: "Lesson: treat sourcing as an engineering-grade verification checklist",
        paragraphs: [
          "Because Ali Arshad Personal Studio operates strictly as an independent sourcing coordinator—not a factory owner, licensed customs broker, or freight forwarder—our incentives stay aligned with clarity rather than pushing one factory's leftover stock. Every step stays gated by written customer approval: clear RFQ specification, normalized multi-supplier comparison, paid physical samples, independent third-party AQL inspection where warranted, and clean handoff to licensed forwarders and brokers.",
          "Running your own numbers before contacting factories also exposes bad unit economics in five minutes instead of five weeks.",
        ],
        links: [
          { label: "Open the Landed Cost Calculator", href: "/tools/landed-cost-calculator" },
          { label: "Compare offers in the Supplier Comparison Calculator", href: "/tools/supplier-comparison-calculator" },
          { label: "Plan cartons in the MOQ & Order Quantity Helper", href: "/tools/moq-quantity-helper" },
          { label: "Convert USD / CNY in the Live Currency Converter", href: "/tools/currency-exchange-calculator" },
        ],
      },
      {
        heading: "Practical next step before requesting factory quotes",
        paragraphs: [
          "Start by modeling one realistic test batch across the Landed Cost and Shipping & Volumetric calculators, then browse representative OEM specs inside our searchable Product Sourcing Catalogue. When you are ready for fresh, comparable factory quotes—remembering that availability, MOQ, price, and lead time are always confirmed fresh on request—send a brief with your target product, destination market, and rough quantity.",
        ],
        links: [
          { label: "Explore Product Sourcing & 9 Deep-Dive Guides", href: "/services/product-sourcing" },
          { label: "Request Fresh Sourcing Quotes", href: "/contact?service=Global%20Sourcing%20%26%20Supply%20Chain" },
        ],
      },
    ],
    relatedPostSlugs: [
      "how-one-remote-studio-scopes-ships-software",
      "engineering-pipelineos-stockflow-sandboxes",
      "single-host-gpu-compute-when-consultation-beats-cloud",
    ],
    relatedLinks: [
      { label: "Search Product Sourcing Catalogue (1,436 Models)", href: "/services/product-sourcing/catalog", kind: "Catalogue" },
      { label: "Product Sourcing Service Hub", href: "/services/product-sourcing", kind: "Service" },
      { label: "Landed Cost Calculator", href: "/tools/landed-cost-calculator", kind: "Calculator" },
      { label: "Shipping & Volumetric Calculator", href: "/tools/shipping-cost-calculator", kind: "Calculator" },
      { label: "What Is Landed Cost? (Buyer Guide)", href: "/resources/what-is-landed-cost", kind: "Resource" },
      { label: "Request Sourcing Quote", href: "/contact?service=Global%20Sourcing%20%26%20Supply%20Chain", kind: "Contact" },
    ],
  },
  {
    slug: "single-host-gpu-compute-when-consultation-beats-cloud",
    title: "Single-Host GPU & Linux Compute: When Scoped Workstation Time Beats Hyperscaler Cloud Bills",
    seoTitle: "Single-Host GPU Compute vs. Cloud: Honest Workload Scoping",
    category: "Service Explainers",
    topicCluster: "Creative & Compute",
    excerpt:
      "You do not always need an enterprise multi-region cloud cluster to render a Blender batch, run Linux integration suites, or benchmark a local model—here is when modest single-host compute fits and when hyperscalers win.",
    author: "Ali Arshad",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    tags: ["GPU Compute", "Linux", "Blender Cycles", "DevOps", "Batch Processing"],
    visual: {
      src: "/images/services/gpu-workstation-console.jpg",
      alt: "Engineer working at a dark studio desk with a Linux SSH terminal console open on a matte display",
      width: 1200,
      height: 800,
      caption: "Illustrative editorial scene — direct SSH shell or operator-run batch delivery eliminates cloud configuration overhead on bounded single-host jobs.",
    },
    editorialNote:
      "Transparent scope note: Ali Arshad's GPU & Compute offer is modest, limited-capacity single-host compute confirmed per request—never marketed as a hyperscaler cloud, with zero invented public pricing or SLA claims.",
    sections: [
      {
        heading: "The billing headache behind small GPU & Linux jobs",
        paragraphs: [
          "Spinning up an on-demand GPU instance on a major cloud provider sounds effortless until you wrestle with quota increase tickets, regional GPU shortages, opaque egress fees, forgotten idle volumes, and CUDA/driver mismatches that burn half a day before frame one even renders.",
          "For small studios, solo researchers, and developers running bounded jobs—such as a 12-hour Blender Cycles turntable batch, an ffmpeg encoding pass, a short Linux dev/test sprint, or a modest local inference evaluation—the real bottleneck is rarely infinite horizontal scaling. It is getting onto a cleanly configured Linux box with predictable scope and someone technical to confirm fit upfront.",
        ],
        links: [
          { label: "Explore the GPU & Compute Service Hub", href: "/services/gpu-compute" },
          { label: "Test workload fit in the GPU Quote Scope Estimator", href: "/tools/gpu-quote-estimator" },
        ],
      },
      {
        heading: "Where single-host compute fits—and where it clearly does not",
        paragraphs: [
          "Honest infrastructure scoping starts by drawing a bright line between workloads that belong on a single operator-run Linux host and workloads that strictly belong on certified hyperscalers. Our GPU & Compute documentation publishes both sides openly before anyone asks for a quote:",
        ],
        bullets: [
          "Strong fit (pending live host check): Blender Cycles / 3D scene rendering, ffmpeg media transcoding, short-lived Docker/Linux test environments, and bounded model evaluation",
          "Clear operational model: key-based SSH access, scoped container runtime, or operator-run batch handoff—with written storage retention and post-run wipe confirmed upfront",
          "Outside scope: 24/7 production uptime SLAs, multi-node distributed LLM pretraining, multi-region failover, or HIPAA / SOC 2 / PCI regulated datasets",
          "Shared backup rule: single-host local storage is working scratch space—customers always maintain authoritative off-host backups",
        ],
        links: [
          { label: "Supported vs. Unsupported Workloads", href: "/services/gpu-compute/workloads" },
          { label: "Review Security Boundaries", href: "/services/gpu-compute/security" },
          { label: "Read Storage & Customer Backups Policy", href: "/services/gpu-compute/storage-backups" },
        ],
      },
      {
        heading: "Lesson: verifying real hardware headroom prevents mid-run surprises",
        paragraphs: [
          "Instead of publishing speculative rate sheets or claiming guaranteed hardware availability, every request starts with four concrete checks: target VRAM and host RAM footprint, software/CUDA runtime requirements, expected duration, and real studio calendar availability. When a workload genuinely fits, you get a plain-language written quote; when it needs certified cloud compliance or multi-GPU scaling, we tell you immediately instead of forcing a bad fit.",
        ],
        links: [
          { label: "Read: Reproducible Blender bpy Rigs & ffmpeg Pipelines", href: "/blog/reproducible-blender-bpy-rigs-ffmpeg-pipelines" },
          { label: "Inspect Motion Production: Media Pipeline Case Study", href: "/case-studies/motion-production-pipeline" },
        ],
      },
      {
        heading: "Next step: scope your job in under two minutes",
        paragraphs: [
          "Run your workload parameters through the free GPU Quote Scope Estimator (which evaluates fit and flags SLA/compliance mismatches without inventing dollar prices) or send your runtime requirements directly so we can check real host capacity and reply in writing.",
        ],
        links: [
          { label: "Open GPU Workload Scope Estimator", href: "/tools/gpu-quote-estimator" },
          { label: "Submit a GPU Compute Inquiry", href: "/contact?service=RTX%20GPU%20Compute%20Rental%20(Consultation)" },
        ],
      },
    ],
    relatedPostSlugs: [
      "reproducible-blender-bpy-rigs-ffmpeg-pipelines",
      "mcp-tool-use-guardrails-business-ai-agents",
      "how-one-remote-studio-scopes-ships-software",
    ],
    relatedLinks: [
      { label: "GPU & Compute Service Hub (7 Guides)", href: "/services/gpu-compute", kind: "Service" },
      { label: "GPU Workload Scope Estimator", href: "/tools/gpu-quote-estimator", kind: "Calculator" },
      { label: "Creative Production & 3D Hub", href: "/services/creative-production", kind: "Service" },
      { label: "Motion Production Media Pipeline", href: "/case-studies/motion-production-pipeline", kind: "Case Study" },
      { label: "Ask About Availability", href: "/contact?service=RTX%20GPU%20Compute%20Rental%20(Consultation)", kind: "Contact" },
    ],
  },
  {
    slug: "building-20-browser-games-typescript",
    title: "Building 20 Lightweight Browser Games in TypeScript Without External Game Engines",
    seoTitle: "Building 20 Browser Games in Pure TypeScript (No Engines)",
    category: "Games & Experiments",
    topicCluster: "Engineering & Systems",
    excerpt:
      "How we engineered twenty original interactive puzzles across six genres using pure TypeScript state engines, GF(2) hint solvers, keyboard focus grids, and reduced-motion fallbacks.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["TypeScript", "React", "Accessibility", "State Machines", "Games"],
    visual: {
      src: "/images/site-visuals/specializations/nextjs-app-router-architecture.svg",
      alt: "Modular TypeScript state-engine and lazy-loaded React UI architecture schematic",
      width: 1200,
      height: 720,
      caption: "Modular TypeScript architecture separating deterministic pure-logic modules from lazy-loaded interactive React views.",
      darkDiagram: true,
    },
    editorialNote:
      "Build log describing original portfolio experiments built directly inside this repository — not paid client work.",
    sections: [
      {
        heading: "The trap: mixing game math, DOM listeners, and render loops",
        paragraphs: [
          "Browser mini-games collapse quickly when board generation, animation timers, keyboard input, and win-condition math sit inside one tangled React component. A tiny layout tweak breaks move validation, and testing edge cases requires clicking around manually in a browser.",
          "When we set out to ship twenty playable original puzzles under /games—without pulling in Unity, Phaser, or heavy WebGL runtimes—we enforced one strict boundary from line one: every board generator, validator, and solver lives in pure TypeScript modules under lib/games/ with zero DOM imports.",
        ],
        links: [
          { label: "Play all 20 Original Browser Games", href: "/games" },
          { label: "Explore React Application Development", href: "/services/web-development/react-applications" },
        ],
      },
      {
        heading: "Mathematical verification before a single pixel renders",
        paragraphs: [
          "Decoupling pure state transitions turned every puzzle into deterministic, unit-testable code running in Node's native test runner. Signal Link levels prove 100% disjoint full-grid coverage mathematically at test time, and Pulse Grid tracks its exact remaining toggle set via GF(2) XOR linear algebra so the Hint button is never a guess—it is always provably optimal.",
          "On the rendering side, Next.js dynamic imports load each game engine on demand so visiting /games never ships all twenty bundles upfront.",
        ],
        bullets: [
          "Pure TypeScript state reducers keep puzzle logic reusable and 100% testable in Node",
          "Lazy-loaded via next/dynamic so initial page loads stay fast on mobile connections",
          "Zero third-party physics or WebGL dependencies—crisp inline SVGs and CSS grids",
        ],
        links: [
          { label: "Play Signal Link", href: "/games/signal-link" },
          { label: "Play Pulse Grid", href: "/games/pulse-grid" },
        ],
      },
      {
        heading: "Designing for keyboard navigation, colorblindness, and reduced motion",
        paragraphs: [
          "Interactive engineering only shines when anyone can play comfortably without a desktop mouse. Every puzzle pairs colors with non-color cues—Signal Link maps colors to letters A–F, Cipher Five combines markers ✓ and ~, and Contrast Judge grades real WCAG 2.2 relative luminance ratios live.",
          "Under prefers-reduced-motion: reduce, animations switch cleanly to crisp state swaps, and continuous-tick puzzles step calmly on discrete intervals.",
        ],
        links: [
          { label: "Try WCAG Contrast Judge", href: "/games/contrast-judge" },
          { label: "Read: Designing Accessible Dark-Mode Brand Systems", href: "/blog/designing-accessible-dark-mode-brand-systems" },
        ],
      },
      {
        heading: "Takeaway for production React & TypeScript apps",
        paragraphs: [
          "The exact same separation that keeps twenty browser games bug-free—isolating domain state from presentation—is what keeps custom business calculators, interactive configurators, and dashboards reliable years after launch. If you are scoping an interactive web product, explore our React/Next.js architecture work or estimate scope directly.",
        ],
        links: [
          { label: "Estimate scope in the Web Project Estimator", href: "/tools/web-project-estimator" },
          { label: "Discuss a Custom Web App", href: "/contact" },
        ],
      },
    ],
    relatedPostSlugs: [
      "designing-accessible-dark-mode-brand-systems",
      "engineering-pipelineos-stockflow-sandboxes",
      "how-one-remote-studio-scopes-ships-software",
    ],
    relatedLinks: [
      { label: "Play all 20 Browser Games", href: "/games", kind: "Interactive Lab" },
      { label: "Play Signal Link", href: "/games/signal-link", kind: "Game" },
      { label: "Try WCAG Contrast Judge", href: "/games/contrast-judge", kind: "Game" },
      { label: "React Application Development", href: "/services/web-development/react-applications", kind: "Service" },
      { label: "Web Project Cost Estimator", href: "/tools/web-project-estimator", kind: "Calculator" },
    ],
  },
  {
    slug: "engineering-pipelineos-stockflow-sandboxes",
    title: "How We Built PipelineOS and StockFlow as Inspectable PostgreSQL Sandboxes",
    seoTitle: "Building PipelineOS & StockFlow as PostgreSQL Sandboxes",
    category: "Build Logs",
    topicCluster: "Engineering & Systems",
    excerpt:
      "Static UI mockups hide the hardest engineering work. Here is how our two publicly deployed PostgreSQL studio demos enforce integer-cent accounting, atomic stock transfers, and one-click resets.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["Next.js", "PostgreSQL", "Drizzle ORM", "CRM", "Inventory"],
    visual: {
      src: "/images/projects/pipelineos/dashboard.png",
      alt: "PipelineOS CRM live sandbox dashboard displaying revenue KPIs, pipeline conversion metrics, and recent activity",
      width: 1440,
      height: 900,
      caption: "Live screenshot of the PipelineOS CRM PostgreSQL sandbox running with synthetic seeded data.",
    },
    editorialNote:
      "Describes real studio demonstration builds (fictional seeded data, publicly testable at crm.aliarshad.co and stock.aliarshad.co — not paid client deployments).",
    sections: [
      {
        heading: "Why static screenshots fail serious software buyers",
        paragraphs: [
          "Anyone can polish a Figma dashboard in an afternoon. What breaks real operational software—CRMs, multi-warehouse inventory tools, and procurement hubs—hides beneath the interface: race conditions on stock adjustments, floating-point rounding drift in money totals, broken validation when two reps convert the same lead, and missing audit trails.",
          "That is why we deployed PipelineOS CRM and StockFlow Inventory as live, inspectable PostgreSQL sandboxes rather than static portfolio thumbnails.",
        ],
        links: [
          { label: "Inspect PipelineOS CRM Case Study", href: "/case-studies/pipelineos-crm" },
          { label: "Inspect StockFlow Inventory Case Study", href: "/case-studies/stockflow-inventory" },
        ],
      },
      {
        heading: "Inside the data model: integer cents, atomic transfers, and one API contract",
        paragraphs: [
          "Both sandboxes run against real PostgreSQL schemas managed via Drizzle ORM with strict server-side TypeScript validation. Currency fields store integer cents so deal pipelines and inventory valuations never accumulate floating-point penny errors.",
          "In StockFlow, warehouse transfers execute inside database transactions alongside an append-only movement ledger—meaning source and destination quantities can never diverge silently. Even better, the 11-screen React Native / Expo mobile barcode companion talks to the exact same versioned /api/v1 endpoints as the web console.",
        ],
        bullets: [
          "Transactional lead conversion in PipelineOS prevents orphaned contact or deal rows",
          "Append-only stock movement ledgers preserve an auditable history for every scan or transfer",
          "One-click demo reset restores clean fictional companies safely for every evaluator",
        ],
        links: [
          { label: "Browse the Live Product Directory", href: "/products" },
          { label: "Custom CRM Development Service", href: "/services/web-development/custom-crm-development" },
          { label: "Custom Inventory Software Service", href: "/services/business-dashboards/inventory-software" },
        ],
      },
      {
        heading: "Outcome & lesson: pair software engineering with real operations math",
        paragraphs: [
          "Building StockFlow alongside our sourcing and supply-chain calculators reinforced an important operational lesson: software is only half of inventory health. Pairing clean transaction ledgers with disciplined reorder points, lead-time buffers, and landed-cost tracking is what actually protects cash flow.",
        ],
        links: [
          { label: "Try the Inventory Reorder & EOQ Calculator", href: "/tools/inventory-reorder-calculator" },
          { label: "Read: Product Sourcing & Landed Cost", href: "/blog/product-sourcing-landed-cost-catalog-checklist" },
        ],
      },
      {
        heading: "Next step: test the live sandboxes or scope your own internal tool",
        paragraphs: [
          "Click directly into either live sandbox from the case studies above, test lead conversion and warehouse transfers yourself, and if your team is outgrowing fragile spreadsheets, let's map out a focused Version 1 scope.",
        ],
        links: [
          { label: "Open the Visual Project Planner", href: "/project-planner" },
          { label: "Discuss a Custom CRM or Inventory Build", href: "/contact" },
        ],
      },
    ],
    relatedPostSlugs: [
      "how-one-remote-studio-scopes-ships-software",
      "product-sourcing-landed-cost-catalog-checklist",
      "when-self-hosted-n8n-beats-saas-automation",
    ],
    relatedLinks: [
      { label: "PipelineOS CRM Case Study", href: "/case-studies/pipelineos-crm", kind: "Live Demo" },
      { label: "StockFlow Inventory Case Study", href: "/case-studies/stockflow-inventory", kind: "Live Demo" },
      { label: "Custom CRM Development", href: "/services/web-development/custom-crm-development", kind: "Service" },
      { label: "Custom Inventory Software", href: "/services/business-dashboards/inventory-software", kind: "Service" },
      { label: "Inventory Reorder & EOQ Calculator", href: "/tools/inventory-reorder-calculator", kind: "Calculator" },
    ],
  },
  {
    slug: "mcp-tool-use-guardrails-business-ai-agents",
    title: "Model Context Protocol (MCP), Tool Use, and Practical Guardrails for Business AI Agents",
    seoTitle: "MCP Tool Use & Practical Guardrails for Business AI Agents",
    category: "AI Developments",
    topicCluster: "AI & Automation",
    excerpt:
      "Separating open-standard facts from hype: how structured tool protocols like MCP work alongside deterministic state machines, confidence floors, and mandatory human escalation.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["AI Agents", "MCP", "RAG", "Guardrails", "Architecture"],
    visual: {
      src: "/images/site-visuals/specializations/ai-agent-guardrail-loop.svg",
      alt: "AI agent guardrail architecture showing read-only retrieval, schema-validated tool calls, confidence floors, and human escalation",
      width: 1200,
      height: 720,
      caption: "Practical AI guardrail loop pairing structured tool protocols with deterministic abstention and human review.",
      darkDiagram: true,
    },
    editorialNote:
      "Distinguishes documented open specifications (cited directly below) from studio engineering recommendations.",
    sections: [
      {
        heading: "Why promising autonomous agents break in real customer workflows",
        paragraphs: [
          "Most AI agent demos look magical on happy-path prompts and dangerous the moment a customer asks an edge-case policy question or triggers a billing action. Connecting an LLM to ten business APIs without deterministic boundaries does not create leverage—it creates silent operational risk.",
          "Understanding where open protocols like Model Context Protocol (MCP) end and where application-level guardrails begin is the difference between a reliable business assistant and a liability.",
        ],
        links: [
          { label: "Explore AI Agent Development Services", href: "/services/ai-agents" },
          { label: "Inspect Tideline BM25 Support Agent Demo", href: "/case-studies/tideline-support-agent" },
        ],
      },
      {
        heading: "What open tool protocols actually standardize (Verified Fact)",
        paragraphs: [
          "According to the official Model Context Protocol specification, MCP standardizes how LLM host applications discover and invoke external tools, read-only resources, and prompt templates over JSON-RPC rather than maintaining bespoke one-off integrations per model provider.",
          "Paired with schema-validated structured outputs documented across major LLM APIs, engineers can enforce strict parameter types before an agent ever queries a database or drafts a CRM record.",
        ],
      },
      {
        heading: "Why protocols alone never replace deterministic guardrails (Studio Perspective)",
        paragraphs: [
          "Standardized tool wiring solves connectivity—not business safety. In line with OWASP's guidance for LLM applications, a business-facing support or qualification agent still needs three deterministic layers inside your own application code:",
        ],
        bullets: [
          "Read-only vs. write-action separation: let retrieval tools read documentation freely, but require explicit human approval before issuing refunds, sending outbound emails, or mutating billing state",
          "Explicit abstention thresholds: when retrieval scores drop below a tuned confidence floor—as built into our Tideline BM25 support demo—escalate cleanly instead of fabricating policy",
          "Automated regression suites: run known policy edge cases against every prompt or knowledge-base update before deploying",
        ],
        links: [
          { label: "Read: AI Agent vs. Chatbot Buyer Guide", href: "/resources/ai-agent-vs-chatbot" },
          { label: "Read: When Self-Hosted n8n Beats SaaS Automation", href: "/blog/when-self-hosted-n8n-beats-saas-automation" },
        ],
      },
      {
        heading: "Next step: scope bounded automation before chasing autonomy",
        paragraphs: [
          "Start by pairing deterministic workflow routing (n8n webhooks + validation) with narrow, read-only knowledge retrieval and human-in-the-loop escalation. Review our Tideline support demo or model potential time savings in the Automation ROI Calculator before writing a single prompt.",
        ],
        links: [
          { label: "Open the Automation ROI Calculator", href: "/tools/automation-roi-calculator" },
          { label: "Discuss a Scoped AI Agent", href: "/contact?service=AI%20Agents%20%26%20Automation" },
        ],
      },
    ],
    sources: [
      {
        title: "Model Context Protocol — Architecture & Specification",
        url: "https://modelcontextprotocol.io/specification/2025-03-26",
        publisher: "Model Context Protocol (Anthropic / Open Specification)",
        accessed: "2026-11-24",
      },
      {
        title: "OWASP Top 10 for Large Language Model Applications",
        url: "https://genai.owasp.org/llm-top-10/",
        publisher: "OWASP GenAI Security Project",
        accessed: "2026-11-24",
      },
    ],
    relatedPostSlugs: [
      "when-self-hosted-n8n-beats-saas-automation",
      "single-host-gpu-compute-when-consultation-beats-cloud",
      "structured-data-llms-txt-honest-aeo",
    ],
    relatedLinks: [
      { label: "AI Agent Development Service", href: "/services/ai-agents", kind: "Service" },
      { label: "Tideline BM25 Support Agent Demo", href: "/case-studies/tideline-support-agent", kind: "Demo" },
      { label: "AI Agent vs. Chatbot Guide", href: "/resources/ai-agent-vs-chatbot", kind: "Resource" },
      { label: "Automation ROI Calculator", href: "/tools/automation-roi-calculator", kind: "Calculator" },
    ],
  },
  {
    slug: "when-self-hosted-n8n-beats-saas-automation",
    title: "When Self-Hosted n8n Beats Per-Task SaaS Automation — and When It Doesn't",
    seoTitle: "When Self-Hosted n8n Beats Per-Task SaaS Automation",
    category: "Business Technology",
    topicCluster: "AI & Automation",
    excerpt:
      "Per-task SaaS automation feels effortless at 500 runs a month and punishing at 50,000. Here is an honest operational comparison of self-hosted n8n versus hosted Zapier and Make plans.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["n8n", "Automation", "Operations", "Self-Hosting"],
    visual: {
      src: "/images/site-visuals/resources/n8n-vs-zapier-scaling.svg",
      alt: "Cost and scalability comparison diagram between self-hosted n8n workflows and per-task SaaS automation tiers",
      width: 1200,
      height: 720,
      caption: "Operational trade-off schematic comparing per-task SaaS automation billing against self-hosted n8n infrastructure.",
      darkDiagram: true,
    },
    sections: [
      {
        heading: "The scaling cliff hidden inside per-step automation plans",
        paragraphs: [
          "No-code automation platforms hook growing teams with five-minute setup—and then penalize them precisely when business volume grows. A ten-step lead enrichment, CRM sync, and notification workflow running on 5,000 monthly webhooks consumes 50,000 billed tasks, turning simple plumbing into a steep recurring bill.",
          "Self-hosting n8n flips that cost curve from per-step metering to predictable server infrastructure—while letting engineers put workflow JSON under version control.",
        ],
        links: [
          { label: "Explore n8n Workflow Automation Services", href: "/services/n8n-automation" },
          { label: "Inspect Inbound Lead Qualification Workflow (15-Node Demo)", href: "/case-studies/inbound-lead-qualification-workflow" },
        ],
      },
      {
        heading: "Where self-hosted n8n shines for operations & engineering teams",
        paragraphs: [
          "Beyond predictable server costs, self-hosted n8n lets teams write clean JavaScript Code nodes, custom retry backoff, dead-letter logging, and direct internal database or API queries without exposing sensitive payloads to unnecessary middleware hops.",
          "In our Inbound Lead Qualification demonstration, we extract the embedded Code nodes directly from the exported n8n workflow JSON and run 22 automated Node tests against scoring thresholds and email validation before deployment.",
        ],
        bullets: [
          "Predictable hosting costs even when multi-branch workflows run thousands of times daily",
          "Version-controlled JSON workflows and automated unit tests on business scoring logic",
          "Full ownership of workflow definitions, credentials, and webhook data residency",
        ],
      },
      {
        heading: "When a hosted SaaS connector is still the smarter call",
        paragraphs: [
          "Self-hosting is never zero-effort. Someone still has to monitor uptime, apply container updates, manage PostgreSQL/SQLite backups, and rotate webhook secrets. If a two-person team runs three lightweight form-to-Slack notifications a day and has zero engineering bandwidth, a modest managed SaaS plan often beats maintaining another server.",
          "Honest automation advice means comparing weekly hours saved against maintenance overhead side by side before migrating.",
        ],
        links: [
          { label: "Read the n8n vs. Zapier Buyer Guide", href: "/resources/n8n-vs-zapier" },
          { label: "Read: MCP Tool Use & AI Guardrails", href: "/blog/mcp-tool-use-guardrails-business-ai-agents" },
        ],
      },
      {
        heading: "Next step: model your monthly volume and payback window",
        paragraphs: [
          "Plug your current manual hours and SaaS tool spend into the Automation ROI Calculator and SaaS Operating Cost Calculator to see whether self-hosted n8n pays back inside a single quarter.",
        ],
        links: [
          { label: "Open the Automation ROI Calculator", href: "/tools/automation-roi-calculator" },
          { label: "Open the SaaS Operating Cost Calculator", href: "/tools/saas-cost-calculator" },
          { label: "Scope an n8n Workflow", href: "/contact?service=AI%20Agents%20%26%20Automation" },
        ],
      },
    ],
    sources: [
      {
        title: "n8n Official Documentation — Hosting & Code Nodes",
        url: "https://docs.n8n.io/hosting/",
        publisher: "n8n Docs",
        accessed: "2026-11-24",
      },
    ],
    relatedPostSlugs: [
      "mcp-tool-use-guardrails-business-ai-agents",
      "engineering-pipelineos-stockflow-sandboxes",
      "how-one-remote-studio-scopes-ships-software",
    ],
    relatedLinks: [
      { label: "n8n Workflow Automation Service", href: "/services/n8n-automation", kind: "Service" },
      { label: "Inbound Lead Qualification Demo", href: "/case-studies/inbound-lead-qualification-workflow", kind: "Case Study" },
      { label: "Automation ROI Calculator", href: "/tools/automation-roi-calculator", kind: "Calculator" },
      { label: "n8n vs. Zapier Buyer Guide", href: "/resources/n8n-vs-zapier", kind: "Resource" },
    ],
  },
  {
    slug: "designing-accessible-dark-mode-brand-systems",
    title: "Designing Accessible Dark-Mode Brand Systems With Measured WCAG 2.2 Luminance",
    seoTitle: "Accessible Dark-Mode Brand Systems With WCAG 2.2 Math",
    category: "Creative Workflows",
    topicCluster: "Creative & Compute",
    excerpt:
      "Vibrant brand colors that pop on white pitch decks routinely fail readability on dark web interfaces. Here is how measured sRGB relative luminance removes guesswork.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["WCAG 2.2", "Design Systems", "Branding", "Accessibility", "CSS"],
    visual: {
      src: "/images/projects/brand-system/contrast.webp",
      alt: "Halcyon Brand System live WCAG 2.2 relative-luminance contrast matrix and pair checker screenshot",
      width: 1600,
      height: 1075,
      caption: "Real screenshot from the Halcyon Brand System demonstration measuring WCAG 2.2 contrast ratios live on render.",
    },
    sections: [
      {
        heading: "Why brand palettes break between slide decks and production UI",
        paragraphs: [
          "Almost every brand identity deck is approved on bright white slides at 100% display brightness. The moment developers translate those exact hex codes into a dark-mode SaaS dashboard or portfolio—putting white button text on warm coral or low-contrast slate captions on charcoal cards—contrast collapses well below the WCAG 2.2 AA threshold of 4.5:1.",
          "Fixing contrast after development starts forces ugly ad-hoc color overrides that fracture the brand system.",
        ],
        links: [
          { label: "Explore Brand Identity Design Services", href: "/services/branding/identity" },
          { label: "Inspect Halcyon Brand System Case Study", href: "/case-studies/halcyon-brand-system" },
        ],
      },
      {
        heading: "Measuring exact relative luminance inside design tokens",
        paragraphs: [
          "Treating palette tokens as measured luminance pairs solves the gap upfront. On dark obsidian surfaces (#0B0D12), pairing dark ink (#140F0D) on warm coral buttons achieves crisp high-contrast legibility while brightened neutral muted tokens preserve clear visual hierarchy without straining the eye.",
          "In our Halcyon Brand System demonstration (verified with 50 automated checks), every foreground/background pair calculates live W3C WCAG 2.2 relative luminance ratios directly in code, outputting copy-ready CSS custom properties.",
        ],
        bullets: [
          "Verify body text at >= 4.5:1 (AA) and primary display/button pairs cleanly above threshold",
          "Ship CSS custom properties directly alongside brand usage rules so designers and engineers share one source of truth",
          "Test focus rings, borders, and muted metadata text—not just hero headlines",
        ],
      },
      {
        heading: "Outcome & interactive proof: test your own eye",
        paragraphs: [
          "We also built the exact WCAG 2.2 relative luminance math into our playable Contrast Judge browser experiment so founders, marketers, and developers can sharpen their eye for real AA/AAA pass-fail boundaries in sixty seconds.",
        ],
        links: [
          { label: "Play Contrast Judge (WCAG 2.2 Game)", href: "/games/contrast-judge" },
          { label: "Read: Building 20 Browser Games in TypeScript", href: "/blog/building-20-browser-games-typescript" },
          { label: "Read: What Is a Brand Style Guide?", href: "/resources/brand-style-guide" },
        ],
      },
      {
        heading: "Next step: connect brand tokens directly to your live storefront or app",
        paragraphs: [
          "Whether you are refreshing a dark-mode product UI, setting up a consistent Instagram launch system, or pairing brand packaging with physical product sourcing, building accessible tokens first saves weeks of rework.",
        ],
        links: [
          { label: "Social Media Setup & Brand Consistency", href: "/services/social-media-management" },
          { label: "Discuss a Brand System", href: "/contact?service=Branding%20%26%20Growth" },
        ],
      },
    ],
    sources: [
      {
        title: "Web Content Accessibility Guidelines (WCAG) 2.2 — Contrast (Minimum)",
        url: "https://www.w3.org/TR/WCAG22/#contrast-minimum",
        publisher: "W3C",
        accessed: "2026-11-24",
      },
    ],
    relatedPostSlugs: [
      "building-20-browser-games-typescript",
      "reproducible-blender-bpy-rigs-ffmpeg-pipelines",
      "structured-data-llms-txt-honest-aeo",
    ],
    relatedLinks: [
      { label: "Play Contrast Judge (WCAG 2.2 Game)", href: "/games/contrast-judge", kind: "Game" },
      { label: "Halcyon Brand System Case Study", href: "/case-studies/halcyon-brand-system", kind: "Case Study" },
      { label: "Brand Identity Design Service", href: "/services/branding/identity", kind: "Service" },
      { label: "What Is a Brand Style Guide?", href: "/resources/brand-style-guide", kind: "Resource" },
    ],
  },
  {
    slug: "reproducible-blender-bpy-rigs-ffmpeg-pipelines",
    title: "Why Reproducible Blender Python (bpy) Rigs and Probed ffmpeg Pipelines Beat Manual Exports",
    seoTitle: "Reproducible Blender bpy Rigs & Probed ffmpeg Pipelines",
    category: "Creative Workflows",
    topicCluster: "Creative & Compute",
    excerpt:
      "Manual 3D viewport nudges and one-off video exports break the moment a catalog grows. Here is how scripted camera math and ffprobe-checked encoding keep creative assets repeatable.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["Blender", "Python", "ffmpeg", "Creative Production", "3D"],
    visual: {
      src: "/images/site-visuals/services/creative-production/production-encoding-pipeline.svg",
      alt: "Automated ffprobe and ffmpeg media encoding pipeline producing H.264 faststart, VP9, WebP posters, and storyboard contact sheets",
      width: 1200,
      height: 720,
      caption: "Technical architecture diagram of the tested ffmpeg/ffprobe media preparation pipeline.",
      darkDiagram: true,
    },
    editorialNote:
      "Transparent status note: the bpy geometry/lighting builder (20 tests) and ffmpeg encoding CLI (28 tests) are built and verified, playable first-party Studio Motion Demos live on /services/creative-production, and external client footage stays private until written clearance is confirmed.",
    sections: [
      {
        heading: "Why manual exports break when a product line scales",
        paragraphs: [
          "Dragging a camera by hand inside Blender works fine for a single hero shot—and falls apart the instant an ecommerce line needs six consistent angles across four finishes, or a marketing team needs matching 16:9 and 9:16 social cuts that start streaming instantly on mobile Safari.",
          "Treating camera placement, studio lighting, and web video encoding as versioned, unit-tested code eliminates frame-to-frame drift and silent playback failures.",
        ],
        links: [
          { label: "Watch Playable Studio Motion Demos on Creative Production", href: "/services/creative-production#motion-examples" },
          { label: "Inspect Motion Production: Media Pipeline Case Study", href: "/case-studies/motion-production-pipeline" },
        ],
      },
      {
        heading: "Scripted spherical camera math & probed ffmpeg guardrails",
        paragraphs: [
          "Expressing spherical camera coordinates and three-point lighting geometry in pure Python lets our Blender scene builder pass 20 automated math tests before Cycles even launches. On the video side, probing every input stream with ffprobe before encoding catches the subtle bugs that ruin web video performance:",
        ],
        bullets: [
          "Enforcing the +faststart moov atom so MP4 clips begin playback immediately without waiting for full download",
          "Validating even pixel dimensions so VP9 / H.264 encoders never reject odd-numbered crops",
          "Generating exact-aspect WebP poster images so lazy click-to-play players download zero video bytes until Play",
          "Stripping or normalizing audio cleanly when exporting muted UI motion loops",
        ],
        links: [
          { label: "Inspect Blender Scene System (In Development)", href: "/case-studies/blender-product-visualisation" },
          { label: "Read: Motion Graphics Pricing Guide", href: "/resources/motion-graphics-pricing" },
          { label: "Read: 3D Product Renders for Ecommerce", href: "/resources/3d-renders-for-ecommerce" },
        ],
      },
      {
        heading: "Lesson: combine deterministic pipelines with honest rights & compute boundaries",
        paragraphs: [
          "Every playable video embedded across this site—our Remotion capabilities, n8n, AI agent, and 3D monogram loops—ships with faststart atoms, WebP posters, and reduced-motion fallbacks. Meanwhile, external client video files remain gated behind our written clearance manifest rather than published without verified permission.",
          "And when scripted Blender or ffmpeg batches outgrow a laptop, scoped single-host GPU/Linux compute handles the heavy render pass cleanly.",
        ],
        links: [
          { label: "Read: Single-Host GPU Compute vs. Cloud", href: "/blog/single-host-gpu-compute-when-consultation-beats-cloud" },
          { label: "Explore GPU & Linux Compute", href: "/services/gpu-compute" },
        ],
      },
      {
        heading: "Next step: scope motion, video editing, or batch rendering",
        paragraphs: [
          "Preview our first-party Studio Motion Demos on the Creative Production hub, or reach out with your raw footage, storyboard, or product CAD brief for a clear production plan.",
        ],
        links: [
          { label: "Explore Video Editing & Motion Services", href: "/services/creative-production/video-editing" },
          { label: "Start a Creative Production Inquiry", href: "/contact?service=Creative%20Production" },
        ],
      },
    ],
    relatedPostSlugs: [
      "single-host-gpu-compute-when-consultation-beats-cloud",
      "designing-accessible-dark-mode-brand-systems",
      "product-sourcing-landed-cost-catalog-checklist",
    ],
    relatedLinks: [
      { label: "Creative Production Service & Demos", href: "/services/creative-production", kind: "Service" },
      { label: "Motion Production Media Pipeline", href: "/case-studies/motion-production-pipeline", kind: "Case Study" },
      { label: "Blender Scene System (In Development)", href: "/case-studies/blender-product-visualisation", kind: "In Dev" },
      { label: "GPU & Compute Consultation", href: "/services/gpu-compute", kind: "Service" },
      { label: "3D Product Renders Guide", href: "/resources/3d-renders-for-ecommerce", kind: "Resource" },
    ],
  },
  {
    slug: "how-one-remote-studio-scopes-ships-software",
    title: "How One Remote Studio Scopes, Builds, and Hands Off Full-Stack Software Without Retainer Lock-In",
    seoTitle: "How One Remote Studio Scopes & Ships Full-Stack Software",
    category: "Service Explainers",
    topicCluster: "Engineering & Systems",
    excerpt:
      "Tired of agency account managers and vague retainers? Here is what direct remote collaboration actually looks like—from discovery constraints to staged previews and 100% client ownership.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["Remote Delivery", "Scoping", "Freelance", "Client Process"],
    visual: {
      src: "/images/site-visuals/resources/studio-vs-agency-model.svg",
      alt: "Comparison diagram contrasting direct one-studio technical execution against layered agency account hand-offs",
      width: 1200,
      height: 720,
      caption: "Direct studio delivery model showing written scoping, staged preview builds, and clean client repository ownership.",
      darkDiagram: true,
    },
    sections: [
      {
        heading: "Why software projects stall between sales decks and code",
        paragraphs: [
          "Most founders who have been burned by an agency describe the same sequence: a persuasive discovery call with a senior partner, a bloated feature wishlist, a hand-off to junior developers they never speak with, and six weeks of silence before seeing a half-baked prototype that misses the core business workflow.",
          "Working directly with an independent personal studio removes those relay layers—you talk directly to the person designing the data model, writing the code, and reviewing the commercial trade-offs.",
        ],
        links: [
          { label: "Read: Independent Studio vs. Agency Guide", href: "/resources/freelancer-vs-agency" },
          { label: "About Ali Arshad Personal Studio", href: "/about" },
        ],
      },
      {
        heading: "Start with constraints, ship in reviewable preview milestones",
        paragraphs: [
          "The fastest way to protect software budget is cutting speculative features before line one. Every engagement starts with a plain-language written scope covering what is broken today, what existing systems must stay untouched, what ships in Version 1, and what each milestone depends on from your team.",
          "Instead of hiding behind slide updates, work progresses through live preview URLs, automated test checks, and repositories owned directly by your organization.",
        ],
        bullets: [
          "Scheduled US & international time-zone overlap paired with clear async written updates",
          "Plain-language written scope and milestone sequence agreed before coding begins",
          "Full client ownership of Git repositories, n8n workflow JSON, design tokens, and hosting accounts",
          "Transparent specialist collaboration via the Studio Network whenever deep security, smart-contract, or parallel specialist work is genuinely needed",
        ],
        links: [
          { label: "Shape a brief in the Visual Project Planner", href: "/project-planner" },
          { label: "Explore the Studio Network Collaboration Model", href: "/studio-network" },
        ],
      },
      {
        heading: "Lesson: commercial discipline belongs inside every technical decision",
        paragraphs: [
          "Having a supply-chain and business operations background alongside full-stack TypeScript engineering changes the questions asked in discovery. Sometimes the smartest Version 1 is not a custom microservice—it is a clean Next.js + PostgreSQL tool, a self-hosted n8n workflow, or a realistic landed-cost spreadsheet check before committing inventory capital.",
        ],
        links: [
          { label: "Compare All Four Studio Service Families", href: "/services#compare-services" },
          { label: "Read: Product Sourcing & Landed Cost", href: "/blog/product-sourcing-landed-cost-catalog-checklist" },
        ],
      },
      {
        heading: "Next step: estimate scope or send a plain-language brief",
        paragraphs: [
          "Test budget and timeline trade-offs in our free calculators, then send a concise note describing your bottleneck—you will get a direct, honest reply on trade-offs and realistic options.",
        ],
        links: [
          { label: "Web Project Cost Estimator", href: "/tools/web-project-estimator" },
          { label: "Project Budget & Burn Rate Calculator", href: "/tools/project-budget-calculator" },
          { label: "Start a Project Conversation", href: "/contact" },
        ],
      },
    ],
    relatedPostSlugs: [
      "engineering-pipelineos-stockflow-sandboxes",
      "product-sourcing-landed-cost-catalog-checklist",
      "structured-data-llms-txt-honest-aeo",
    ],
    relatedLinks: [
      { label: "Compare All Studio Services", href: "/services#compare-services", kind: "Services" },
      { label: "Web Project Cost Estimator", href: "/tools/web-project-estimator", kind: "Calculator" },
      { label: "Studio Network Collaboration", href: "/studio-network", kind: "Network" },
      { label: "Independent Studio vs. Agency", href: "/resources/freelancer-vs-agency", kind: "Resource" },
      { label: "Start a Project", href: "/contact", kind: "Contact" },
    ],
  },
  {
    slug: "structured-data-llms-txt-honest-aeo",
    title: "Structured Data, llms.txt, and Honest AEO: Making Technical Portfolios Machine-Readable Without Hype",
    seoTitle: "Structured Data, llms.txt & Honest AEO Without Hype",
    category: "Business Technology",
    topicCluster: "Engineering & Systems",
    excerpt:
      "How clean @id-linked JSON-LD, crawlable SSR HTML, strict noindex gates, and plain-text llms.txt summaries help Google, Bing, ChatGPT, Gemini, and Claude interpret your site accurately.",
    author: "Ali Arshad",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    tags: ["SEO", "AEO", "JSON-LD", "llms.txt", "Next.js"],
    visual: {
      src: "/images/site-visuals/resources/nextjs-app-router-seo.svg",
      alt: "Technical SEO and structured data diagram for Next.js App Router showing SSR HTML, @id JSON-LD graphs, and strict sitemap gating",
      width: 1200,
      height: 720,
      caption: "Machine-readable portfolio architecture pairing crawlable SSR routes with @id-linked JSON-LD and strict noindex gates.",
      darkDiagram: true,
    },
    sections: [
      {
        heading: "Why keyword-stuffed pages fail both search engines and AI answers",
        paragraphs: [
          "A wave of 'AI SEO' pitches promises guaranteed ChatGPT citations through hidden prompt tricks or hundreds of thin city pages. In practice, both classic search crawlers (Google, Bing) and AI retrieval systems (ChatGPT, Gemini, Claude) reward the exact opposite: unambiguous first-party facts, consistent entity links, clean canonical URLs, and honest boundaries.",
          "When we audited this very portfolio before shipping, fixing 6 broken internal links, collapsing 13 duplicate /work vs. /case-studies URLs with permanent 308 redirects, and separating spec-documented catalog entries from visual-only plates mattered infinitely more than stuffing extra keywords.",
        ],
        links: [
          { label: "Read the Next.js App Router SEO Guide", href: "/resources/nextjs-seo" },
          { label: "Inspect our live /llms.txt summary", href: "/llms.txt" },
        ],
      },
      {
        heading: "Entity clarity: @id-linked JSON-LD matched to visible page text",
        paragraphs: [
          "Linking Person (#person), ProfessionalService (#studio), WebSite (#website), Service, SoftwareApplication, VideoGame, Product, and BlogPosting JSON-LD nodes via consistent @id anchors removes ambiguity about who operates the studio, what services are offered, which profiles belong to Ali Arshad, and which portfolio entries are demonstrations versus commercial services.",
          "Every structured-data field mirrors visible copy on the page—with zero fabricated review ratings, fake physical street addresses, or invented price ranges.",
        ],
        bullets: [
          "One canonical URL per entity (permanent 308 redirects eliminate duplicate indexable routes)",
          "Strict publication gates keep unbuilt concepts, unverified location previews, and visual-only catalog plates cleanly noindex",
          "Consistent verified public profile URLs across site footer, About/Blog pages, Person sameAs schema, and /llms.txt",
        ],
      },
      {
        heading: "Outcome & honest expectations for search and AI discovery",
        paragraphs: [
          "Clean technical hygiene makes a website genuinely easy for search engines and AI assistants to crawl, parse, and cite accurately—but honest SEO/AEO never promises #1 rankings or guaranteed AI recommendations. Authority still rests on useful original content, real working tools, and accurate documentation.",
        ],
        links: [
          { label: "Explore Next.js Development Services", href: "/services/web-development/nextjs" },
          { label: "Browse All 12 Free Studio Calculators", href: "/tools" },
        ],
      },
      {
        heading: "Next step: audit your site's crawlability before redesigning",
        paragraphs: [
          "If you are planning a website rebuild or Next.js migration, start with our Website Redesign SEO Checklist so canonical URLs, redirects, metadata, and structured data stay intact through launch.",
        ],
        links: [
          { label: "Read the Website Redesign Checklist", href: "/resources/website-redesign-checklist" },
          { label: "Request a Technical SEO / Next.js Build", href: "/contact?service=Web%20%26%20App%20Development" },
        ],
      },
    ],
    sources: [
      {
        title: "Google Search Central — Structured Data General Guidelines",
        url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
        publisher: "Google Search Central",
        accessed: "2026-11-24",
      },
      {
        title: "Schema.org Vocabulary Reference",
        url: "https://schema.org/docs/schemas.html",
        publisher: "Schema.org",
        accessed: "2026-11-24",
      },
    ],
    relatedPostSlugs: [
      "how-one-remote-studio-scopes-ships-software",
      "mcp-tool-use-guardrails-business-ai-agents",
      "product-sourcing-landed-cost-catalog-checklist",
    ],
    relatedLinks: [
      { label: "Read /llms.txt", href: "/llms.txt", kind: "Machine Readable" },
      { label: "Next.js SEO Best Practices Guide", href: "/resources/nextjs-seo", kind: "Resource" },
      { label: "Website Redesign Checklist", href: "/resources/website-redesign-checklist", kind: "Resource" },
      { label: "Next.js Development Service", href: "/services/web-development/nextjs", kind: "Service" },
    ],
  },
  {
    slug: "custom-web-app-vs-off-the-shelf-saas",
    title: "Custom Web App or Off-the-Shelf SaaS? Four Gates That Settle It",
    seoTitle: "Custom Web App vs Off-the-Shelf SaaS: A Decision Guide",
    category: "Business Technology",
    topicCluster: "Engineering & Systems",
    excerpt:
      "Most build-versus-buy arguments are really arguments about a spreadsheet nobody believes. Four questions settle it faster, and one of them — what happens if you leave in year three — is the one teams skip.",
    author: "Ali Arshad",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tags: ["Build vs Buy", "SaaS", "Custom Software", "Vendor Lock-In", "EU Data Act"],
    visual: {
      src: "/images/site-visuals/blog/build-vs-buy-decision-gates.svg",
      alt: "Decision diagram showing four sequential gates — differentiation, integration count, exit cost and audit surface — and the two outcomes they lead to: buy the commodity layer, or build only the workflow that is genuinely yours.",
      width: 1200,
      height: 720,
      caption: "The four gates, answered in order. One 'build' answer proves nothing; three or more is a decision.",
      darkDiagram: true,
    },
    editorialNote:
      "Declared bias: I build custom software for a living, so weigh the argument rather than the author. Everything below is either a stated legal fact with a primary source, or clearly flagged as my own judgement from scoping these projects.",
    sections: [
      {
        heading: "The five-year cost model is where this conversation goes to die",
        paragraphs: [
          "Search for a build-versus-buy framework and you will find a dozen total-cost-of-ownership calculators, most of them published by firms that sell one of the two answers. They disagree with each other by enormous margins, and they all share the same flaw: they require you to forecast seat count, integration effort and maintenance load three to five years out, which nobody can do honestly. A model built on four guesses produces a number with four guesses inside it, and the number then gets quoted in meetings as though it were measured.",
          "I am not going to add another one. In practice the decision is rarely close once you ask the right four questions, and when it genuinely is close, that is itself the answer — buy, because a close call means the workflow is not yet distinctive enough to be worth owning.",
        ],
        links: [
          { label: "SaaS subscription cost calculator", href: "/tools/saas-cost-calculator" },
          { label: "Web project estimator", href: "/tools/web-project-estimator" },
        ],
      },
      {
        heading: "Gate one: is this workflow how you compete, or is it plumbing?",
        paragraphs: [
          "Every business runs on a mix of two things. There is plumbing — invoicing, payroll, email, calendars, file storage, basic CRM — where your version is not meaningfully different from your competitor's, and where being different would be a liability rather than an advantage. And there is the handful of processes that are the actual reason customers choose you: how you quote, how you schedule, how you verify, how you hand off.",
          "Nobody should build their own payroll. Equally, if the thing that makes you better than the next supplier is a quoting process with seven conditional rules that no product on the market expresses, then forcing it into a product that nearly fits is not a saving. It is a slow surrender of the only thing you had.",
          "The honest test is simple: if you described this workflow to a competitor, would they shrug, or would they take notes?",
        ],
      },
      {
        heading: "Gate two: how many systems have to agree?",
        paragraphs: [
          "One system, one source of truth, one place people type things — buy. The market is full of good products for that shape of problem and you will not beat them.",
          "The calculus changes when the answer is five systems that each hold part of the picture and none of which agree on what a customer is. At that point the work is not the feature, it is the seam between systems: reconciling identifiers, deciding precedence when two records conflict, and recording why a decision went the way it did. Most SaaS products are not built to own that seam, because the seam is specific to you. Integration platforms can carry a lot of it, and often should.",
          "My rule of thumb from scoping these: under three integrations, buy and connect. Above five, somebody has to own the seam, and it may as well be something you can read.",
        ],
        links: [
          { label: "Self-hosted n8n versus per-task SaaS automation", href: "/blog/when-self-hosted-n8n-beats-saas-automation" },
          { label: "Workflow automation with n8n", href: "/services/n8n-automation" },
        ],
      },
      {
        heading: "Gate three: the exit question nobody asks in year one",
        paragraphs: [
          "The question is not what you pay monthly. It is what leaves with you if you go. Most products will export your records. Far fewer will export the logic wrapped around them — the automations, the custom fields and their meanings, the permission model, the approval chains, the history of who changed what. Those are often the most expensive thing you built, and they are frequently the part that is not portable.",
          "This is no longer only a commercial concern in Europe. Chapter VI of the EU Data Act (Regulation (EU) 2023/2854) introduced switching rights for data processing services, including cloud and SaaS, which law firms tracking the file report as applying from 12 September 2025. Under the transitional arrangement, providers may recover only costs directly tied to the switch, and commentary on the Regulation notes that switching charges are prohibited outright from 12 January 2027.",
          "That changes the shape of the risk but not its substance. The Regulation addresses the cost of moving your data; it does not rebuild your workflows for you on the other side. Ask every vendor, before you sign, for an export that includes configuration and not just rows — and ask to see an example of it.",
        ],
        links: [{ label: "Project scoping and planning", href: "/project-planner" }],
      },
      {
        heading: "Gate four: will you ever have to explain a specific decision?",
        paragraphs: [
          "If a customer disputes a price, a regulator asks why an application was declined, or an auditor wants the trail behind a figure, you need to be able to reconstruct one specific event months later. Some products do this very well. Many record that a field changed without recording why, or retain history only on a higher tier, or expire it.",
          "This gate is the one that most often flips an otherwise clear 'buy' into 'build the thin layer'. You do not need to own the whole platform to own the audit trail — but you do need to own it somewhere, deliberately, rather than hoping the vendor's activity log happens to contain the answer.",
        ],
      },
      {
        heading: "The answer that is usually right: buy the platform, build the edge",
        paragraphs: [
          "Framing this as a binary is what makes it hard. The version that actually works for most small and mid-sized businesses is neither: keep paying for the commodity layer, and build one narrow application over the top of it that expresses the part that is genuinely yours.",
          "That is how the demonstration builds on this site are scoped. PipelineOS and StockFlow are not attempts to replace a CRM or an ERP; they are the thin, inspectable layer where a specific workflow lives, with the general-purpose systems left alone underneath. The scope is one workflow, not one platform — which is also why it can be delivered and handed over rather than becoming a permanent dependency.",
          "If you are weighing this up, the most useful hour you can spend is not with a cost calculator. It is writing down the four answers above in plain sentences, and seeing whether they point the same way.",
        ],
        links: [
          { label: "Inspect PipelineOS, a workflow layer over standard systems", href: "/work/pipelineos-crm" },
          { label: "Custom web application development", href: "/services/web-development" },
          { label: "Discuss a scope", href: "/contact" },
        ],
      },
    ],
    sources: [
      {
        title: "Regulation (EU) 2023/2854 (Data Act) — Chapter VI, switching between data processing services",
        url: "https://eur-lex.europa.eu/eli/reg/2023/2854/oj",
        publisher: "EUR-Lex, Publications Office of the European Union",
        accessed: "2026-12-03",
      },
      {
        title: "EU Data Act: significant new switching requirements for data processing services",
        url: "https://www.lw.com/en/insights/eu-data-act-significant-new-switching-requirements-due-to-take-effect-for-data-processing-services",
        publisher: "Latham & Watkins",
        accessed: "2026-12-03",
      },
      {
        title: "EU Data Act — understanding the cloud switching provisions",
        url: "https://www.taylorwessing.com/de/global-data-hub/2025/eu-data-act---understanding-the-issues/gdh---aeu-data-act-cloud-switching-provisions",
        publisher: "Taylor Wessing",
        accessed: "2026-12-03",
      },
    ],
    relatedPostSlugs: [
      "when-self-hosted-n8n-beats-saas-automation",
      "engineering-pipelineos-stockflow-sandboxes",
      "how-one-remote-studio-scopes-ships-software",
    ],
    relatedLinks: [
      { label: "SaaS Cost Calculator", href: "/tools/saas-cost-calculator", kind: "Tool" },
      { label: "Web Project Estimator", href: "/tools/web-project-estimator", kind: "Tool" },
      { label: "Custom Web Development", href: "/services/web-development", kind: "Service" },
      { label: "Business Dashboards", href: "/services/business-dashboards", kind: "Service" },
    ],
  },
  {
    slug: "web-ready-video-and-3d-without-wrecking-page-speed",
    title: "Web-Ready Video and 3D Product Visuals Without Wrecking Page Speed",
    seoTitle: "Web-Ready Video & 3D Visuals: Quality vs Page Speed",
    category: "Creative Workflows",
    topicCluster: "Creative & Compute",
    excerpt:
      "The problem with heavy media on a marketing page is almost never the file size. It is that the bytes arrive before anyone asked for them. Here is the tiering rule we apply, and the formats worth using in 2026.",
    author: "Ali Arshad",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tags: ["Core Web Vitals", "Video Encoding", "AVIF", "glTF", "Page Speed"],
    visual: {
      src: "/images/site-visuals/blog/media-weight-budget-ladder.svg",
      alt: "Three-tier media delivery diagram: a single correctly sized hero image may load immediately, video and real-time 3D load only after a visitor acts, and autoplaying background media never loads automatically, annotated with the Core Web Vitals good thresholds.",
      width: 1200,
      height: 720,
      caption: "The tiering rule: weight is not the question, when the weight arrives is the question.",
      darkDiagram: true,
    },
    editorialNote:
      "Threshold figures and browser support percentages below are quoted from the primary sources listed at the end and were checked on 3 December 2026. Support percentages move; re-check before quoting them. The delivery rules are studio practice, not a standard.",
    sections: [
      {
        heading: "You are not the measurement",
        paragraphs: [
          "Media decisions get made on a fast desktop with a wired connection, looking at a monitor the designer chose. The measurement that matters is somewhere else entirely. Google's Core Web Vitals guidance sets the 'good' thresholds at 2.5 seconds or less for Largest Contentful Paint, 200 milliseconds or less for Interaction to Next Paint, and 0.1 or less for Cumulative Layout Shift — and crucially, it assesses them at the 75th percentile of page loads, segmented across mobile and desktop.",
          "That percentile is the whole story. It means a quarter of your visitors can be having a worse time than the number suggests, and it means the visitor on a mid-range phone on mobile data is not an edge case to be apologised for. They are inside the measurement.",
          "So the useful question is not 'how small can we make this video'. It is 'does this visitor pay for this video before they have shown any interest in it'.",
        ],
      },
      {
        heading: "Video: the poster is the product until someone presses play",
        paragraphs: [
          "A product or portfolio video should ship as a still image and a play control. Nothing of the video itself — not the first segment, not a preload hint — needs to travel until someone acts. This is not a compromise; a well-chosen poster frame communicates most of what a visitor wanted from the video anyway, and the ones who want more will click.",
          "Two details matter once you do that. First, if the poster sits above the fold, it is very likely your LCP element, which means it must load eagerly: lazy-loading the element that defines your LCP is a reliable way to make the metric worse. Second, give the player an explicit aspect ratio so the poster does not push the page around when it arrives, which is where CLS comes from.",
          "On codecs, the pragmatic position in 2026 is a ladder rather than a bet. AV1 compresses substantially better and caniuse currently reports it at around 96% global browser support, but H.264 remains the thing that plays everywhere, on every television and every older handset, and it costs very little to keep as the final fallback. Offer AV1 or VP9 first and let H.264 catch the rest.",
        ],
        bullets: [
          "Ship a poster frame, not a preloaded video; let the click fetch the bytes",
          "Never lazy-load the poster if it is the LCP element",
          "Reserve the box with an aspect ratio so nothing shifts on arrival",
          "Offer a modern codec with H.264 as the universal fallback, not instead of it",
          "Caption and transcribe: it is an accessibility requirement, and it is also indexable text",
        ],
        links: [
          { label: "See the lazy-loaded video portfolio in practice", href: "/services/creative-production" },
          { label: "Reproducible Blender and probed ffmpeg pipelines", href: "/blog/reproducible-blender-bpy-rigs-ffmpeg-pipelines" },
        ],
      },
      {
        heading: "Stills: AVIF is no longer the adventurous choice",
        paragraphs: [
          "For photographic product imagery, AVIF now sits at roughly 96.7% global support according to caniuse, with Safari supporting it from 16.4 and iOS Safari slightly earlier. That is comfortably past the point where it needs justifying, and the file-size difference against JPEG on product photography is large enough to change whether a gallery is pleasant on mobile.",
          "The failure mode worth naming is not format choice, though. It is serving one enormous image to every device and letting the browser scale it down — paying full bytes for a thumbnail. Responsive sizing does more for real-world load time than any codec swap.",
        ],
      },
      {
        heading: "3D: the honest cost of a product viewer",
        paragraphs: [
          "An interactive 3D product viewer asks the visitor for three separate things: a WebGL runtime, the geometry, and the textures. Textures are almost always the largest of the three, and the most commonly ignored.",
          "If you are shipping glTF, compress both halves. Draco handles mesh compression; for textures, the Khronos KTX artist guide describes packing them into KTX2 containers with Basis Universal, which has the additional property of using less GPU memory than JPEG, PNG or WebP rather than merely downloading smaller. Basis offers two modes — ETC1S for the smallest files, UASTC where quality matters more — and the compression belongs in your build step, not in the browser.",
          "None of that addresses the real question, which is whether the viewer should load at all. Compression reduces what arrives after someone asks. It does not justify fetching a 3D scene from a visitor who came to read a price.",
        ],
        links: [{ label: "GPU and Linux compute for rendering work", href: "/services/gpu-compute" }],
      },
      {
        heading: "The rule, and what it looks like when applied",
        paragraphs: [
          "One hero image may load immediately. Video, audio and real-time 3D load only after the visitor acts. Autoplaying background video and unprompted 3D scenes do not ship.",
          "The interactive corridor on this site is the strict case. Before anyone presses start, the page contains one inline SVG and no 3D code whatsoever. Press start and the renderer arrives; scroll away and the render loop stops, because an IntersectionObserver — a long-standing, widely available browser API, baseline since March 2019 — tells the component it is no longer visible. Reduced-motion, small-screen and non-WebGL visitors never get past the still, which is drawn as vector art and costs nothing.",
          "That is the whole discipline. It is not sophisticated, and it is why pages with a lot of media on them can still load like pages without any.",
        ],
        links: [
          { label: "Walk the corridor experiment", href: "/services/creative-production#interactive-corridor-demo" },
          { label: "Creative production services", href: "/services/creative-production" },
          { label: "Talk through a media-heavy build", href: "/contact" },
        ],
      },
    ],
    sources: [
      {
        title: "Web Vitals — Core Web Vitals metrics and thresholds",
        url: "https://web.dev/articles/vitals",
        publisher: "web.dev (Google)",
        accessed: "2026-12-03",
      },
      {
        title: "AVIF image format — browser support table",
        url: "https://caniuse.com/avif",
        publisher: "Can I Use",
        accessed: "2026-12-03",
      },
      {
        title: "AV1 video format — browser support table",
        url: "https://caniuse.com/av1",
        publisher: "Can I Use",
        accessed: "2026-12-03",
      },
      {
        title: "KTX Artist Guide — Basis Universal texture compression for glTF",
        url: "https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXArtistGuide.md",
        publisher: "The Khronos Group",
        accessed: "2026-12-03",
      },
      {
        title: "Intersection Observer API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
        publisher: "MDN Web Docs",
        accessed: "2026-12-03",
      },
    ],
    relatedPostSlugs: [
      "reproducible-blender-bpy-rigs-ffmpeg-pipelines",
      "building-webgl-corridor-without-3d-assets",
      "designing-accessible-dark-mode-brand-systems",
    ],
    relatedLinks: [
      { label: "Creative Production", href: "/services/creative-production", kind: "Service" },
      { label: "The corridor experiment", href: "/services/creative-production#interactive-corridor-demo", kind: "Demo" },
      { label: "GPU & Linux Compute", href: "/services/gpu-compute", kind: "Service" },
      { label: "Next.js SEO Best Practices", href: "/resources/nextjs-seo", kind: "Resource" },
    ],
  },
  {
    slug: "ai-automation-small-business-human-review-boundary",
    title: "AI Automation for Small Businesses: Where It Saves Time, and Where a Human Still Signs",
    seoTitle: "AI Automation: Where Human Review Still Matters",
    category: "AI Developments",
    topicCluster: "AI & Automation",
    excerpt:
      "The useful boundary is not technical. It is whether a named person owns the output. As of August 2026 the EU AI Act encodes a version of that same line in law — which makes it a good place to start drawing yours.",
    author: "Ali Arshad",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tags: ["AI Automation", "EU AI Act", "Human in the Loop", "n8n", "Governance"],
    visual: {
      src: "/images/site-visuals/blog/human-review-boundary.svg",
      alt: "Four-rung review ladder for business AI automation: run unattended for deterministic reversible internal steps, sample and measure for internal judgement calls, named approval for anything a customer reads as a commitment, and do not automate irreversible or contested decisions.",
      width: 1200,
      height: 720,
      caption: "Which rung a task sits on is decided by one question: if the output is wrong, who finds out first?",
      darkDiagram: true,
    },
    editorialNote:
      "Legal dates and obligations below are drawn from the AI Act text and from law-firm analysis cited at the end, checked on 3 December 2026. This is a practitioner's summary for scoping automation, not legal advice — the Digital Omnibus changes in particular were still settling when this was written, so confirm the final text before planning around any date.",
    sections: [
      {
        heading: "The honest version of what automation is good at",
        paragraphs: [
          "Strip away the pitch and business automation earns its keep on a narrow, unglamorous band of work: moving a thing from where it arrived to where it belongs, in a consistent shape. Routing an enquiry to the right inbox. Pulling six fields out of an attachment into a fixed schema. Deduplicating a contact. Enriching a record. Putting something on a calendar and chasing it when it slips.",
          "These share three properties. The output is deterministic enough to check, the failure is visible, and undoing it costs almost nothing. That is where unattended automation belongs, and for most small businesses it is also where the majority of the recoverable hours actually are — not in generating content, but in the twenty minutes a day spent retyping things between systems.",
          "Language models widen the band. They do not move it. A model that extracts six fields reliably is doing the same job as a parser, with better tolerance for messy input and a new failure mode: it can be confidently wrong in a well-formatted way.",
        ],
        links: [
          { label: "Workflow automation with self-hosted n8n", href: "/services/n8n-automation" },
          { label: "When self-hosted n8n beats per-task SaaS", href: "/blog/when-self-hosted-n8n-beats-saas-automation" },
        ],
      },
      {
        heading: "The test that decides where review goes",
        paragraphs: [
          "Most 'human in the loop' policies fail because they are written as a feeling — important things get reviewed — which collapses the first time a queue gets long. A test that survives contact with a busy week needs to be answerable in one sentence.",
          "The one I use: if this output is wrong, who finds out first — you, or the customer? If the answer is you, automate it and sample the results. If the answer is the customer, a named person approves every one before it leaves.",
          "A second question catches the rest: can this be undone in five minutes with no one's permission? Payments, deletions, published posts and sent quotes all fail that test, and no confidence score should be allowed to overrule it.",
        ],
        bullets: [
          "Deterministic, reversible, internal → run it unattended",
          "Judgement, but internal and reversible → run it, review a fixed sample weekly, write down the error rate",
          "Anything a customer reads as a commitment → the draft is generated, the send is a human act",
          "Irreversible, contested or legally consequential → not a candidate for automation",
        ],
      },
      {
        heading: "The law now draws a version of the same line",
        paragraphs: [
          "This stopped being purely an operational question in 2026. Article 50 of the EU AI Act — the transparency obligations — applies from 2 August 2026. Its duties are specific rather than sweeping: systems that interact directly with people must be designed so a person is told they are dealing with an AI, unless that is obvious to a reasonably well-informed person; providers of systems generating synthetic audio, image, video or text must mark the output in a machine-readable format that is detectable as artificially generated; and deployers of deepfake content that could falsely appear authentic must disclose that it is artificial.",
          "The clause most relevant to how you organise work is in Article 50(4). Where AI-generated or manipulated text is published to inform the public on matters of public interest, the disclosure duty applies — but it falls away where a person with editorial responsibility has subjected the content to human review or editorial control. The law is, in effect, saying that review by an accountable human changes the status of the output. That is the same boundary the operational test above is drawing, arrived at from a different direction.",
          "On the heavier obligations: the Annex III standalone high-risk requirements, originally due on 2 August 2026, were pushed back under the Digital Omnibus agreement, with analysis reporting a new date of 2 December 2027. If any part of your plan depends on that timing, check the final adopted text rather than a summary — including this one.",
        ],
        links: [{ label: "MCP, tool use and guardrails for business AI agents", href: "/blog/mcp-tool-use-guardrails-business-ai-agents" }],
      },
      {
        heading: "What this looks like as a build",
        paragraphs: [
          "Practically, the review boundary is a property of the pipeline, not a policy document. The automation should be physically unable to send the thing it is not allowed to send. That usually means the generating step writes to a queue rather than to the outside world, and a separate step — with a person attached to it — performs the release.",
          "Two further habits make the difference between an automation you trust and one you quietly stop using. Log the input alongside the output, so that when something is wrong six weeks later you can reconstruct why rather than guess. And keep a written error rate from the sampled reviews: without one, 'it works well' is a vibe, and the first visible failure becomes an argument instead of a data point.",
          "If you are scoping this, the most useful thing to bring is not a list of tools. It is a list of the steps you currently do by hand, each marked with who would find out first if it went wrong.",
        ],
        links: [
          { label: "Scoped AI agents with explicit escalation", href: "/services/ai-agents" },
          { label: "Start a conversation about a workflow", href: "/contact" },
        ],
      },
    ],
    sources: [
      {
        title: "EU AI Act, Article 50 — Transparency obligations for providers and deployers of certain AI systems",
        url: "https://artificialintelligenceact.eu/article/50/",
        publisher: "EU Artificial Intelligence Act (Future of Life Institute)",
        accessed: "2026-12-03",
      },
      {
        title: "Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (AI Act)",
        url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
        publisher: "EUR-Lex, Publications Office of the European Union",
        accessed: "2026-12-03",
      },
      {
        title: "EU AI Act Omnibus agreement — postponed high-risk deadlines and other key changes",
        url: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/",
        publisher: "Gibson, Dunn & Crutcher LLP",
        accessed: "2026-12-03",
      },
    ],
    relatedPostSlugs: [
      "mcp-tool-use-guardrails-business-ai-agents",
      "when-self-hosted-n8n-beats-saas-automation",
      "custom-web-app-vs-off-the-shelf-saas",
    ],
    relatedLinks: [
      { label: "AI Agents & Guardrails", href: "/services/ai-agents", kind: "Service" },
      { label: "n8n Workflow Automation", href: "/services/n8n-automation", kind: "Service" },
      { label: "Read /llms.txt", href: "/llms.txt", kind: "Machine Readable" },
      { label: "Project Planner", href: "/project-planner", kind: "Tool" },
    ],
  },
  {
    slug: "building-webgl-corridor-without-3d-assets",
    title: "Building a WebGL Corridor With Four Planes and No 3D Assets",
    seoTitle: "Build Log: A WebGL Corridor With No 3D Assets",
    category: "Build Logs",
    topicCluster: "Creative & Compute",
    excerpt:
      "An interactive scene that adds zero asset bytes to the page, three depth cues that did almost all the work, and one bug worth writing down: the structural ribs were rendering outside the walls, where nobody could see them.",
    author: "Ali Arshad",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tags: ["WebGL", "three.js", "React Three Fiber", "Progressive Enhancement", "Build Log"],
    visual: {
      src: "/images/site-visuals/blog/corridor-geometry-budget.svg",
      alt: "Build diagram of the studio corridor: a cross-section showing the four shell planes, the rib ring sitting inside them and the coral run-light along the wall-to-floor junction, beside the three depth cues used and the load budget that keeps the 3D runtime off the page until a visitor presses start.",
      width: 1200,
      height: 720,
      caption: "The whole scene: four planes for the shell, a rib per bay, two run-lights and one lit door.",
      darkDiagram: true,
    },
    editorialNote:
      "A build log for an experiment that exists on this site and can be opened and inspected. Everything described below is in the shipped component; the bug in section four is one I introduced and then found in a screenshot review.",
    sections: [
      {
        heading: "The brief: an interactive beat that costs nothing unless used",
        paragraphs: [
          "The requirement was narrow. The Creative Production page needed one demonstration that a page can carry a genuine interactive moment, without that moment taxing the visitors who never touch it. Which ruled out most of how interactive 3D normally reaches the web: a downloaded scene, a texture set, a model-viewer bundle sitting in the initial payload.",
          "So the constraint became the feature. No GLB. No textures. No video. If the scene could not be generated at runtime from a handful of numbers, it would not ship.",
        ],
      },
      {
        heading: "Four planes are a corridor",
        paragraphs: [
          "A corridor is a floor, a ceiling and two walls. At the scale a camera travels through it, each of those is one long plane, which means the entire shell is four draw calls and no geometry worth mentioning. Everything else is placed by a loop: a structural rib ringing the corridor at every bay, a ceiling lamp and a coral seam at every fourth bay, and a pool of light on the floor beneath each lamp.",
          "The ribs are the only slightly clever part. A four-segment ring geometry, rotated 45 degrees, produces a clean square annulus; scaling it on one axis turns that into a rectangle matching the corridor's cross-section. Every rib in the scene shares that single buffer geometry.",
        ],
        bullets: [
          "Shell: four planes, drawn with unlit materials that still take the scene fog",
          "Ribs: one shared four-segment ring geometry, scaled per axis",
          "Lights: thin additive planes — no actual light sources, so nothing is shaded at runtime",
          "Destination: three stacked planes, exempted from fog so the door reads through the haze",
        ],
      },
      {
        heading: "Three cues do nearly all the work",
        paragraphs: [
          "Depth in a scene like this is carried by a surprisingly small number of things, and getting them right matters far more than adding detail.",
          "First, two converging lines. A continuous coral run-light where each wall meets the floor gives the eye an unbroken perspective reference from the camera all the way to the far end. Removing it collapses the sense of distance almost completely, which is worth testing yourself before trusting the claim.",
          "Second, rhythm. The ribs and lamps are not decoration; they are a beat you pass at a measurable rate. Without them the walk feels like a zoom. With them it feels like travel.",
          "Third, exponential fog. It fades distance, hides the end of the geometry, and makes the one lit door — which is explicitly exempted from the fog — read as the only thing worth walking towards.",
        ],
      },
      {
        heading: "The bug: ribs rendered where nobody could see them",
        paragraphs: [
          "The first version of the scene looked flat and empty in the middle distance, and it took a side-by-side comparison against the static poster to work out why. The ribs were being built from the corridor's half-height outwards — an inner radius at the wall line and an outer radius beyond it. Every rib was therefore sitting entirely behind the walls, floor and ceiling, hidden by the shell it was supposed to be decorating.",
          "The fix was one line: build the ring inwards instead, from just inside the shell to the shell line. It is a trivial mistake and an easy one to make, because the scene still renders, still runs at full speed, and simply looks a bit characterless — the kind of bug that survives a long time if you only ever review it by eye in motion.",
          "The correction that followed was the opposite problem. With the ribs visible, the first thickness I tried turned the corridor into a striped tunnel. The shipped value is roughly a tenth of that, and only every fourth rib is coral. Structure should be felt rather than counted.",
        ],
      },
      {
        heading: "The load budget, which is the actual point",
        paragraphs: [
          "Before anyone presses start, the section contains one inline SVG — a one-point perspective projection of the same corridor, so the still and the live scene are recognisably the same place. There is no 3D code on the page at all; the renderer is behind a dynamic import that nothing triggers.",
          "Press start and the runtime arrives. Scroll away and the render loop stops, because an IntersectionObserver reports the stage is no longer visible and the frame loop drops to on-demand. Pause does the same thing deliberately. An explicit exit control returns the visitor to the still and tears the scene down, because an interactive element that is hard to leave is a worse experience than one that was never offered.",
          "Three groups never see the WebGL path at all: anyone whose system requests reduced motion, anyone on a small screen, and anyone whose browser cannot give us a WebGL context. They get the vector still, which carries the same idea with no scripting. A crash in the scene falls back to the same place.",
        ],
        links: [
          { label: "Open the corridor experiment", href: "/services/creative-production#interactive-corridor-demo" },
          { label: "Web-ready video and 3D without wrecking page speed", href: "/blog/web-ready-video-and-3d-without-wrecking-page-speed" },
        ],
      },
      {
        heading: "When I would not build this",
        paragraphs: [
          "Almost always. A real-time scene is justified when the interaction itself is the thing being communicated — here, that a page can hold one without becoming slow. It is not justified because a competitor's site has one, and it is actively harmful on a page whose job is to get somebody to a price or a contact form.",
          "The useful transferable part is not the corridor. It is the pattern underneath it: generate rather than download, load nothing until intent, suspend when off-screen, and give every visitor who cannot or does not want the enhanced version something that was designed rather than something that is missing.",
        ],
        links: [
          { label: "Custom web application development", href: "/services/web-development" },
          { label: "Discuss an interactive build", href: "/contact" },
        ],
      },
    ],
    sources: [
      {
        title: "Intersection Observer API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
        publisher: "MDN Web Docs",
        accessed: "2026-12-03",
      },
      {
        title: "prefers-reduced-motion CSS media feature",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
        publisher: "MDN Web Docs",
        accessed: "2026-12-03",
      },
      {
        title: "three.js documentation — FogExp2",
        url: "https://threejs.org/docs/#api/en/scenes/FogExp2",
        publisher: "three.js",
        accessed: "2026-12-03",
      },
    ],
    relatedPostSlugs: [
      "web-ready-video-and-3d-without-wrecking-page-speed",
      "reproducible-blender-bpy-rigs-ffmpeg-pipelines",
      "building-20-browser-games-typescript",
    ],
    relatedLinks: [
      { label: "The corridor experiment", href: "/services/creative-production#interactive-corridor-demo", kind: "Demo" },
      { label: "Creative Production", href: "/services/creative-production", kind: "Service" },
      { label: "Custom Web Development", href: "/services/web-development", kind: "Service" },
      { label: "Browser games built in TypeScript", href: "/games", kind: "Demo" },
    ],
  },
  {
    slug: "de-minimis-suspension-landed-cost-recalculation",
    title: "The $800 Shortcut Is Gone: Re-Costing Small Import Shipments",
    seoTitle: "De Minimis Suspended: Re-Costing Small Import Shipments",
    category: "Business Technology",
    topicCluster: "Sourcing & Operations",
    excerpt:
      "CBP indefinitely suspended the $800 de minimis exemption in June 2026. If your sample runs, trial orders or small replenishments were quietly landing duty-free, the arithmetic underneath them has changed — here is what to recalculate, and what is still genuinely unsettled.",
    author: "Ali Arshad",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    tags: ["product sourcing", "landed cost", "customs", "de minimis", "importing"],
    visual: {
      src: "/images/site-visuals/blog/landed-cost-after-de-minimis.svg",
      alt: "Side-by-side build-up of a small shipment's landed cost before and after the de minimis suspension, showing duty, customs fees and entry filing moving from an absorbed block into explicit line items.",
      width: 1200,
      height: 720,
      caption:
        "The same shipment, costed twice. Nothing new was invented on the right — the exemption simply stopped absorbing the lower half, and fixed entry costs fall hardest on small trial quantities.",
      darkDiagram: true,
    },
    editorialNote:
      "The regulatory facts below are cited to the Federal Register rules themselves. The 2027 statutory repeal is reported consistently by law firms but the published descriptions of its trigger conflict, so it is flagged as unsettled rather than stated as fact. Nothing here is customs advice: confirm your own classification and duty treatment with a licensed broker.",
    sections: [
      {
        heading: "What actually changed, and when",
        paragraphs: [
          "For years, a shipment valued at $800 or less could enter the United States under the de minimis administrative exemption without duty. Plenty of small importers never thought about it directly. It simply meant that sample runs, trial orders and small replenishments arrived without a customs bill attached, and the landed cost of a first order looked a lot like the factory quote plus freight.",
          "That is no longer how it works. On 24 June 2026, U.S. Customs and Border Protection published two rules in the Federal Register. The first indefinitely suspends the de minimis exemption for imports valued at $800 or less arriving by every mode other than the international postal network, and it took effect the day it was published. In CBP's own words, the suspension means \"all entries of merchandise valued at $800 or less arriving through all modes other than the international postal network must utilize formal or informal entry procedures.\"",
          "A companion rule published the same day does the same for mail, and establishes a new postal informal entry process. That one took effect a month later, on 24 July 2026.",
        ],
        bullets: [
          "Non-postal modes: suspension effective 24 June 2026, formal or informal entry required.",
          "International mail: suspension effective 24 July 2026, with a new postal informal entry process.",
          "The threshold concerned is $800 — the exemption itself, not a change in duty rates.",
        ],
      },
      {
        heading: "Why this breaks a first-order estimate specifically",
        paragraphs: [
          "The damage is concentrated in exactly the shipments people estimate most casually. Nobody models a full container on instinct, but a 30-unit trial order or a box of samples often gets costed as unit price plus courier. Under the old exemption that estimate was roughly right. Now it is missing the duty, the fees and, importantly, the entry itself.",
          "An entry is not just a cost line. It is a filing, which means a broker relationship, a tariff classification, and a customs value you can defend. For a business whose first shipment is small by design, that administrative step now arrives earlier than it used to — at the sample stage rather than at the first real purchase order.",
          "This is also where the honest answer to \"what will it cost to land?\" stops being a single number. Duty depends on the tariff classification of the specific good, and classification is not something a supplier's invoice decides for you.",
        ],
        links: [
          { label: "Model a landed cost properly", href: "/tools/landed-cost-calculator" },
          { label: "Freight terms & Incoterms guide", href: "/services/product-sourcing/freight-incoterms" },
        ],
      },
      {
        heading: "What to recalculate, in order",
        paragraphs: [
          "If you have quotes or forecasts built before mid-2026, the useful move is not to panic-rebuild everything. It is to find the places where a duty-free assumption is silently embedded.",
        ],
        bullets: [
          "Sample budgets: these are the most likely to have assumed no customs cost at all.",
          "Per-unit landed cost on small or trial quantities, where entry and brokerage fees spread across very few units and distort the figure badly.",
          "Any supplier comparison where one option ships in small consignments and another ships consolidated — the exemption used to flatter the first.",
          "Replenishment cadence: frequent small shipments now each carry an entry, which can make less frequent, larger shipments cheaper per unit.",
          "Quoted delivery terms, since who files and pays depends on the Incoterm you agreed.",
        ],
        links: [
          { label: "Compare suppliers on landed cost, not unit price", href: "/tools/supplier-comparison-calculator" },
          { label: "Supplier research & landed-cost analysis", href: "/services/global-sourcing" },
        ],
      },
      {
        heading: "What is still unsettled — and what is not",
        paragraphs: [
          "Two things get conflated in the current commentary, so it is worth separating them.",
          "The first is the statutory repeal. Multiple law-firm analyses report that section 70531 of the One Big Beautiful Bill Act repeals the commercial de minimis exception at 19 U.S.C. § 1321(a)(2)(C) effective 1 July 2027. The date is reported consistently. What is not consistent is the mechanism: some reproductions of the text describe a flat date, while others describe the exemption remaining available until the Secretary of Commerce notifies the President that adequate collection systems are in place. Those are materially different, and I am not going to resolve it from secondary summaries. If a 2027 date matters to your planning, confirm it against the enacted text with your broker.",
          "The second is Incoterms. The ICC's own page is unambiguous that \"Incoterms® 2020 is the latest edition of the rules.\" Work toward a next revision has been discussed publicly, but no edition has been published and no launch date has been announced. If you see a blog claiming an Incoterms change you must adopt this year, treat it with suspicion and check the ICC directly. Your existing contracts reference the edition you named in them, and a future revision would not retroactively change that.",
        ],
      },
      {
        heading: "The practical posture",
        paragraphs: [
          "The structural point is simple enough: a sourcing decision that was defensible on unit price alone is less defensible now, because more of the real cost has moved into the part of the calculation most people skip. That was already true. The suspension just removed the cushion that hid it on small orders.",
          "Concretely, that means getting a classification view early rather than at the border, modelling landed cost before committing to a supplier rather than after the first invoice, and treating shipment size and frequency as cost variables rather than logistics details.",
          "I coordinate sourcing — supplier research, comparable quotes, sample evaluation and landed-cost modelling — and I am explicitly not a customs broker or freight forwarder. Classification, entry filing and clearance belong with licensed professionals. What I can do is make sure the numbers you are comparing suppliers on include the costs that the exemption used to absorb.",
        ],
        links: [
          { label: "How sourcing coordination works here", href: "/services/product-sourcing" },
          { label: "Why factory unit price misleads buyers", href: "/blog/product-sourcing-landed-cost-catalog-checklist" },
        ],
      },
    ],
    sources: [
      {
        title:
          "Indefinite Suspension of the De Minimis Exemption for Merchandise Arriving Through All Modes Other Than the International Postal Network (90 FR, Rule, effective 24 June 2026)",
        url: "https://www.federalregister.gov/documents/2026/06/24/2026-12670/indefinite-suspension-of-the-de-minimis-exemption-for-merchandise-arriving-through-all-modes-other",
        publisher: "U.S. Customs and Border Protection, Federal Register",
        accessed: "2026-12-04",
      },
      {
        title:
          "Indefinite Suspension of the De Minimis Exemption for Mail Shipments and New Postal Informal Entry Process (Rule, effective 24 July 2026)",
        url: "https://www.federalregister.gov/documents/2026/06/24/2026-12669/indefinite-suspension-of-the-de-minimis-exemption-for-mail-shipments-and-new-postal-informal-entry",
        publisher: "U.S. Customs and Border Protection, Federal Register",
        accessed: "2026-12-04",
      },
      {
        title: "Customs De Minimis Ending in 2027 — Big Beautiful Bill Impact Analysis for Supply Chains",
        url: "https://www.beneschlaw.com/insight/customs-de-minimis-ending-in-2027-big-beautiful-bill-impact-analysis-for-supply-chains/",
        publisher: "Benesch Friedlander Coplan & Aronoff LLP",
        accessed: "2026-12-04",
      },
      {
        title: "Incoterms® 2020",
        url: "https://iccwbo.org/terms/incoterms-2020/",
        publisher: "International Chamber of Commerce",
        accessed: "2026-12-04",
      },
    ],
    relatedPostSlugs: ["product-sourcing-landed-cost-catalog-checklist", "custom-web-app-vs-off-the-shelf-saas"],
    relatedLinks: [
      { label: "Landed Cost Calculator", href: "/tools/landed-cost-calculator", kind: "Tool" },
      { label: "Supplier Comparison Calculator", href: "/tools/supplier-comparison-calculator", kind: "Tool" },
      { label: "Product Sourcing Hub", href: "/services/product-sourcing", kind: "Service" },
      { label: "Freight & Incoterms Guide", href: "/services/product-sourcing/freight-incoterms", kind: "Guide" },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function allBlogSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}

export function relatedBlogPostsFor(post: BlogPost, limit = 3): BlogPost[] {
  const chosen: BlogPost[] = [];
  for (const slug of post.relatedPostSlugs) {
    const match = getBlogPost(slug);
    if (match && match.slug !== post.slug) chosen.push(match);
  }
  for (const other of BLOG_POSTS) {
    if (chosen.length >= limit) break;
    if (other.slug !== post.slug && !chosen.some((c) => c.slug === other.slug)) {
      chosen.push(other);
    }
  }
  return chosen.slice(0, limit);
}
