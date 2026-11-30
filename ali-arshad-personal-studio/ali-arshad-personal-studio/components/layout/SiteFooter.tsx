import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { FREELANCE, SITE, activeSocials } from "@/lib/site";

const FUNNEL_LINKS = [
  { label: "Product Sourcing", href: "/services/product-sourcing" },
  { label: "Sourcing Catalogue (1,436)", href: "/services/product-sourcing/catalog" },
  { label: "Software & Web Apps", href: "/services/web-development" },
  { label: "n8n Automation & AI Agents", href: "/services/n8n-automation" },
  { label: "Creative Production", href: "/services/creative-production" },
  { label: "Brand & Social Setup", href: "/services/branding" },
  { label: "GPU & Linux Compute", href: "/services/gpu-compute" },
  { label: "Creator Resource Library", href: "/creator-library" },
];

const PROOF_LINKS = [
  { label: "Selected Work", href: "/work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Live Software Demos", href: "/products" },
  { label: "Calculator Centre (12)", href: "/tools" },
  { label: "Studio Blog", href: "/blog" },
  { label: "Buyer Guides", href: "/resources" },
];

const STUDIO_LINKS = [
  { label: "All Services Overview", href: "/services" },
  { label: "About Ali Arshad", href: "/about" },
  { label: "Experience & Certifications", href: "/experience" },
  { label: "Studio Network", href: "/studio-network" },
  { label: "Visual Project Planner", href: "/project-planner" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  const socials = activeSocials();
  const fiverrUrl = FREELANCE.fiverr.url;

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <Link href="/" prefetch={false} className="brand brand--footer" aria-label={`${SITE.name}, ${SITE.descriptor}, home`}>
            <BrandMark size={32} />
            <span className="brand__stack">
              <span className="brand__name brand__name--caps">{SITE.brandMarkText}</span>
              <span className="brand__descriptor">{SITE.descriptor}</span>
            </span>
          </Link>
          <p className="site-footer__summary">
            Independent personal studio spanning product sourcing, software &amp; AI automation, creative production, and small-scale GPU compute.
          </p>
        </div>

        <nav className="site-footer__col" aria-label="Service Funnels">
          <h2 className="site-footer__heading">Service Funnels</h2>
          <ul className="site-footer__links">
            {FUNNEL_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Proof and Tools">
          <h2 className="site-footer__heading">Proof &amp; Tools</h2>
          <ul className="site-footer__links">
            {PROOF_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="The Studio">
          <h2 className="site-footer__heading">The Studio</h2>
          <ul className="site-footer__links">
            {STUDIO_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={FREELANCE.upwork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__ext"
                aria-label="Upwork profile (opens in a new tab)"
              >
                <span>Upwork</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
            {fiverrUrl ? (
              <li>
                <a
                  href={fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__ext"
                  aria-label="Fiverr profile (opens in a new tab)"
                >
                  <span>Fiverr</span>
                  <Icon name="arrow-up-right" size={14} />
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>

      <div className="container site-footer__bar">
        <div className="site-footer__socials">
          <span className="site-footer__social-label">Connect</span>
          {socials.length > 0 ? (
            <ul className="social-list" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                    <Icon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <Link href="/contact" prefetch={false} className="btn btn--primary btn--sm site-footer__cta">
          <span>Start a Project</span>
          <Icon name="arrow-up-right" size={16} className="btn__icon" />
        </Link>
      </div>

      <div className="container site-footer__explore" aria-label="Supporting directories">
        <span className="site-footer__explore-label">Supporting</span>
        <Link href="/services/ecommerce-development" prefetch={false}>Ecommerce</Link>
        <Link href="/services/business-dashboards" prefetch={false}>Dashboards</Link>
        <Link href="/services/ai-agents" prefetch={false}>AI Agents</Link>
        <Link href="/services/social-media-management" prefetch={false}>Social Setup</Link>
        <Link href="/services/linkedin-outreach" prefetch={false}>LinkedIn Outreach</Link>
        <Link href="/industries" prefetch={false}>Industries</Link>
        <Link href="/locations" prefetch={false}>Remote US Coverage</Link>
        <Link href="/games" prefetch={false}>Games Lab</Link>
        <Link href="/privacy" prefetch={false}>Privacy</Link>
      </div>

      <div className="container site-footer__base">
        <p>© 2026 Ali Arshad — Personal Studio.</p>
        <p>{SITE.tagline}</p>
      </div>
    </footer>
  );
}
