"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { BrandMark } from "@/components/ui/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { NAV_ITEMS, SITE } from "@/lib/site";

const DESKTOP_NAV = "(min-width: 1024px)";

const FUNNEL_PREFIXES: Record<string, readonly string[]> = {
  "/services/product-sourcing": ["/services/product-sourcing", "/services/global-sourcing"],
  "/services/web-development": [
    "/services/web-development",
    "/services/ecommerce-development",
    "/services/business-dashboards",
    "/services/n8n-automation",
    "/services/ai-agents",
  ],
  "/services/creative-production": [
    "/services/creative-production",
    "/services/branding",
    "/services/social-media-management",
    "/services/linkedin-outreach",
  ],
  "/services/gpu-compute": ["/services/gpu-compute"],
  "/creator-library": ["/creator-library"],
  "/work": ["/work", "/case-studies", "/products"],
  "/about": ["/about", "/experience"],
};

const isActive = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/";
  const prefixes = FUNNEL_PREFIXES[href];
  if (prefixes) {
    return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  }
  return pathname === href || pathname.startsWith(`${href}/`);
};

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close if the viewport grows past the mobile breakpoint, where the toggle
  // that opened the menu is no longer rendered.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_NAV);
    const sync = () => {
      if (mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" prefetch={false} className="brand" aria-label={`${SITE.name}, ${SITE.descriptor}, home`}>
          <BrandMark size={28} />
          <span className="brand__name brand__name--caps">{SITE.brandMarkText}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className={`site-nav__link ${active ? "is-active" : ""}`.trim()}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link href="/contact" prefetch={false} className="btn btn--primary btn--sm site-header__cta">
          <span>Start a Project</span>
          <Icon name="arrow-up-right" size={16} className="btn__icon" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={24} />
        </button>
      </div>

      <MobileMenu open={open} onClose={close} isActive={(href) => isActive(pathname, href)} returnFocusTo={toggleRef} />
    </header>
  );
}
