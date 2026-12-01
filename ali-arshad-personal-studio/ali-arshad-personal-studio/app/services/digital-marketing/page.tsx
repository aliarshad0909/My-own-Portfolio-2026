import type { Metadata } from "next";
import Link from "next/link";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import { singleServiceSchema } from "@/lib/structured-data";

const PATH = "/services/digital-marketing";
const CONTACT = "/contact?service=Brand%20Management%20%26%20Growth";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing & Brand Growth",
  description:
    "Practical brand and digital marketing support: content direction, social setup, creative production, and thoughtful B2B outreach—scoped around your goals.",
  path: PATH,
});

const steps = [
  {
    number: "01",
    title: "Find the focus",
    body: "Clarify the offer, audience, current channels, and the next business outcome. The first step is a focused brief, not a bundle of tactics.",
  },
  {
    number: "02",
    title: "Choose the right work",
    body: "Select only the support that fits: positioning, content planning, social setup, creative assets, or a careful B2B outreach workflow.",
  },
  {
    number: "03",
    title: "Make and review",
    body: "Build the agreed materials, share them for feedback, and confirm claims and publishing details before anything goes live.",
  },
  {
    number: "04",
    title: "Learn from the response",
    body: "Review what shipped and the available audience or channel signals. Use those observations to decide the next useful step—without promising a preset growth result.",
  },
];

const offers = [
  {
    title: "Brand direction",
    body: "Align the message, visual system, and channel priorities so customers meet a consistent business wherever they find you.",
    href: "/services/branding",
    link: "Explore brand identity",
  },
  {
    title: "Social presence",
    body: "Set up an Instagram profile, shape content pillars, plan a launch grid, and organize an approval-led publishing workflow.",
    href: "/services/social-media-management",
    link: "See social media support",
  },
  {
    title: "Creative assets",
    body: "Produce video edits, motion, graphics, and product visuals that give the campaign a coherent look across formats.",
    href: "/services/creative-production",
    link: "View creative production",
  },
  {
    title: "B2B conversations",
    body: "Define a relevant audience, review prospect quality, and prepare human-reviewed LinkedIn outreach with clear approval and handoff.",
    href: "/services/linkedin-outreach",
    link: "See LinkedIn outreach",
  },
];

export default function DigitalMarketingPage() {
  return (
    <>
      <JsonLd
        data={singleServiceSchema({
          name: "Digital Marketing & Brand Growth",
          description:
            "Practical brand and marketing coordination across positioning, social setup, creative production, and human-reviewed B2B outreach.",
          path: PATH,
          serviceType: "Digital Marketing and Brand Growth",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Digital Marketing", path: PATH },
        ]}
      />

      <PageHero
        eyebrow="Brand strategy · Content · Distribution"
        title={
          <>
            Marketing that connects <span className="accent">the message to the work.</span>
          </>
        }
        lead="A practical, right-sized approach for businesses that need clearer positioning and consistent execution. Bring the strategy, creative, and channel work together around one defined goal."
      >
        <div className="hero__actions">
          <ButtonLink href={CONTACT}>Discuss a marketing project</ButtonLink>
          <ButtonLink href="/services" variant="secondary" icon={null}>
            Browse all services →
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section section--tight" aria-labelledby="marketing-offers-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">A connected set of capabilities</p>
            <h2 className="section-title" id="marketing-offers-title">
              Start with the gap you need to close
            </h2>
            <p className="section-sub">
              Choose one focused engagement or combine related work after the scope is clear.
            </p>
          </div>
          <div className="card-grid card-grid--2">
            {offers.map((offer) => (
              <article className="panel feature-card" key={offer.title}>
                <h3 className="card-title">{offer.title}</h3>
                <p>{offer.body}</p>
                <Link className="arrow-link" href={offer.href} prefetch={false}>
                  {offer.link} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="marketing-process-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">A clear working rhythm</p>
            <h2 className="section-title" id="marketing-process-title">
              From first brief to next decision
            </h2>
          </div>
          <ol className="hub-process">
            {steps.map((step) => (
              <li className="hub-process__step" key={step.number}>
                <div className="hub-process__top">
                  <span className="hub-process__num">{step.number}</span>
                  <span className="hub-process__cadence">Stage</span>
                </div>
                <h3 className="hub-process__label">{step.title}</h3>
                <p className="hub-process__detail">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tight" aria-label="Marketing scope note">
        <div className="container">
          <p className="notice notice--wide">
            <span>
              Scope, channels, publishing responsibility, and reporting are agreed before work begins. Reach, leads, and sales depend on the offer, market, budget, and execution; no fixed results are promised.
            </span>
          </p>
        </div>
      </section>

      <div className="container section--tight">
        <ContactCTA
          eyebrow="A focused first conversation"
          title="What should your next campaign do?"
          text="Share the business goal and what you have already tried. We can identify a sensible first scope together."
          button="Start a conversation"
          href={CONTACT}
          secondaryHref="/work"
          secondaryLabel="Browse selected work"
        />
      </div>
    </>
  );
}
