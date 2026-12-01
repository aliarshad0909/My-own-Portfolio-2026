import type { Metadata } from "next";
import { CredentialsPreview } from "@/components/sections/CredentialsPreview";
import { EditorialFeature } from "@/components/sections/EditorialFeature";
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
  title: `${SITE.name}: Product Sourcing, Software & Creative Studio`,
  description:
    "Work directly with Ali Arshad on product sourcing, custom software, automation, and creative production.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={professionalServiceSchema(PUBLISHED_OFFERS)} />
      <JsonLd data={webSiteSchema()} />
      {/* Focused homepage entry flow:
          1. Hero → 2. Editorial Plate → 3. Five Clear Funnels → 4. Verifiable Proof → 5. Solo Model & Credentials → 6. Direct Contact CTA */}
      <Hero />
      <EditorialFeature />
      <ServiceShowcaseHome />
      <FeaturedWork />
      <CredentialsPreview />
      <FreelanceConnect />
    </>
  );
}
