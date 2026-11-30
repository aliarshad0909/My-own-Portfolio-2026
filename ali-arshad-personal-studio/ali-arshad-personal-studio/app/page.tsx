import type { Metadata } from "next";
import { CredentialsPreview } from "@/components/sections/CredentialsPreview";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { FreelanceConnect } from "@/components/sections/FreelanceConnect";
import { Hero } from "@/components/sections/Hero";
import { ServiceShowcaseHome } from "@/components/sections/ServiceShowcaseHome";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { isIndexable } from "@/lib/seo/publication";
import { SERVICE_HUBS } from "@/lib/seo/service-hubs";
import { SITE } from "@/lib/site";
import { personSchema, professionalServiceSchema, webSiteSchema } from "@/lib/structured-data";

const PUBLISHED_OFFERS = SERVICE_HUBS.filter((h) => isIndexable(h.publicationState)).map((h) => ({
  name: h.h1,
  path: `/services/${h.slug}`,
}));

export const metadata: Metadata = pageMetadata({
  title: `${SITE.name}: Product Sourcing, Software, AI & Creative Studio`,
  description:
    "Independent studio led by Ali Arshad: product sourcing, Next.js software & AI automation, creative production, small-scale GPU compute, and free creator downloads.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={professionalServiceSchema(PUBLISHED_OFFERS)} />
      <JsonLd data={webSiteSchema()} />
      {/* Focused 5-section entry flow:
          1. Hero → 2. Five Clear Funnels → 3. Verifiable Proof → 4. Solo Model & Credentials → 5. Direct Contact CTA */}
      <Hero />
      <ServiceShowcaseHome />
      <FeaturedWork />
      <CredentialsPreview />
      <FreelanceConnect />
    </>
  );
}
