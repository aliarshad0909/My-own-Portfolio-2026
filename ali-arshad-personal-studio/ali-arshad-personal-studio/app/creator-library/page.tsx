import "@/styles/creator-library.css";
import type { Metadata } from "next";
import Link from "next/link";
import { CreatorLibraryBrowser } from "@/components/creator-library/CreatorLibraryBrowser";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import {
  CREATOR_LIBRARY_CATEGORIES,
  CREATOR_LIBRARY_EXCEPTIONS,
  CREATOR_LIBRARY_ITEMS,
  CREATOR_LIBRARY_PATH,
  CREATOR_LIBRARY_STATS,
} from "@/lib/creator-library";
import { pageMetadata } from "@/lib/seo";
import { siteBaseUrl } from "@/lib/site";
import { CREATIVE_PROOF_LABEL } from "@/lib/creative-videos";

export const metadata: Metadata = pageMetadata({
  title: "Creator Library — 46 Free Packs & 508 SFX",
  description: `Download ${CREATOR_LIBRARY_STATS.totalResources} verified creator packs — Blender scenes, After Effects & Premiere templates, transitions, ${CREATOR_LIBRARY_STATS.totalOculusSounds} Oculus SFX (CC BY 4.0), and studio originals.`,
  path: CREATOR_LIBRARY_PATH,
});

export default function CreatorLibraryPage() {
  const origin = siteBaseUrl().origin;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Ali Arshad Studio — Creator Resource Library",
    url: `${origin}${CREATOR_LIBRARY_PATH}`,
    description: `Curated, searchable library of ${CREATOR_LIBRARY_STATS.totalResources} downloadable resources spanning Blender scenes, After Effects templates, Premiere transitions, ${CREATOR_LIBRARY_STATS.totalOculusSounds} Oculus Audio Pack 01 sound effects, voiceover WAV cues, high-resolution photography, and video editing starter packs.`,
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": `${origin}/#studio` },
    numberOfItems: CREATOR_LIBRARY_STATS.totalResources,
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Creator Resource Library", path: CREATOR_LIBRARY_PATH },
        ]}
      />

      <PageHero
        eyebrow={`Ali Arshad Studio · ${CREATOR_LIBRARY_STATS.totalResources} Downloadable Packages · ${CREATOR_LIBRARY_STATS.totalOculusSounds} Indexed SFX`}
        title={
          <>
            Creator <span className="accent">Resource Library</span>
          </>
        }
        lead={`Free, verified downloads for video editors, motion designers, and 3D artists — clearly separating Ali Arshad Studio originals from curated third-party Blender scenes, After Effects & Premiere templates, transitions, and all ${CREATOR_LIBRARY_STATS.totalOculusSounds} Oculus Audio Pack 01 sound effects.`}
      >
        <div className="hero__actions">
          <a href="#browse-library" className="btn btn--primary btn--md">
            <span>Browse all {CREATOR_LIBRARY_STATS.totalResources} resources</span>
            <Icon name="arrow-right" size={16} className="btn__icon" />
          </a>
          <ButtonLink href="/services/creative-production" variant="secondary" icon={null}>
            Creative Production &amp; Reels
          </ButtonLink>
        </div>
      </PageHero>

      {/* Transparent Attribution & External Storage Disclosure */}
      <section className="container" aria-label="Library stats and third-party attribution notice">
        <dl className="clib-stats panel">
          <div>
            <dt>Download Packages</dt>
            <dd>
              <strong>{CREATOR_LIBRARY_STATS.totalResources}</strong>
              <span>Across {CREATOR_LIBRARY_CATEGORIES.length} categories</span>
            </dd>
          </div>
          <div>
            <dt>Oculus SFX Indexed</dt>
            <dd>
              <strong>{CREATOR_LIBRARY_STATS.totalOculusSounds}</strong>
              <span>OGG &amp; 48 kHz WAV packs</span>
            </dd>
          </div>
          <div>
            <dt>Total Library Weight</dt>
            <dd>
              <strong>{CREATOR_LIBRARY_STATS.totalDownloadSizeLabel}</strong>
              <span>Hosted off-bundle via CDN</span>
            </dd>
          </div>
          <div>
            <dt>Access Model</dt>
            <dd>
              <strong>Direct</strong>
              <span>Zero email walls or gates</span>
            </dd>
          </div>
        </dl>

        {/* Every creator credit and licence below is preserved word for word, and
            each item carries its own label in the browser. What changed is that the
            full list no longer sits between the stats and the library itself. */}
        <p className="scope-line" style={{ marginTop: "16px" }}>
          Studio originals and curated third-party packs are labelled separately on every item, and each keeps its original creator credit and
          licence.
        </p>
        <details className="disclosure">
          <summary>Curated library &amp; creator attribution, in full</summary>
          <p>
            This hub is curated and hosted by <strong>Ali Arshad Personal Studio</strong>, clearly separating Ali&rsquo;s own studio originals
            from third-party assets (including Oculus Audio Pack 01 by Oculus VR, LLC under CC BY 4.0, Poly Haven CC0 3D models, Graphic Foundry
            CC0 After Effects files, Blender Foundation / Erindale Woodford scenes, Mixkit templates, and editorial photography). Third-party
            files are <strong>never claimed as Ali&rsquo;s original creations</strong>; original creator credits and licenses stay intact on
            every item.
          </p>
        </details>
      </section>

      <section className="section section--tight" id="browse-library" aria-labelledby="browse-library-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Search, preview &amp; download</p>
            <h2 className="section-title section-title--sm" id="browse-library-title">
              Filter by source origin, category, or software format
            </h2>
            <p className="section-sub">
              Every card links to a dedicated detail page with SHA-256 verification, verified compatibility notes, original creator credit, included file breakdown, and a direct download.
            </p>
          </div>

          <CreatorLibraryBrowser items={CREATOR_LIBRARY_ITEMS} />
        </div>
      </section>

      {/* Transparent Exceptions & Audit Log */}
      <section className="section section--surface section--tight" aria-labelledby="library-exceptions-title">
        <div className="container">
          <details className="panel clib-exceptions">
            <summary id="library-exceptions-title">
              <span>
                Source inventory audit &amp; excluded files ({CREATOR_LIBRARY_EXCEPTIONS.length} non-publishable duplicates &amp; incomplete downloads)
              </span>
            </summary>
            <p className="fine-print" style={{ marginTop: "10px" }}>
              Out of {CREATOR_LIBRARY_STATS.totalTopLevelSourceFiles} top-level files inspected in the source folder, all{" "}
              {CREATOR_LIBRARY_STATS.publishedUniqueTopLevelSources} unique usable source files (plus extracted standalone assets and 10 thematic
              Oculus SFX packs) are published above. Only exact SHA-256 duplicates and incomplete browser <code>.crdownload</code> files were
              excluded:
            </p>
            <ul className="plain-list" style={{ marginTop: "12px" }}>
              {CREATOR_LIBRARY_EXCEPTIONS.map((ex) => (
                <li key={ex.filename}>
                  <code>{ex.filename}</code> ({ex.sizeLabel}, SHA-256 <code>{ex.sha256}</code>) — {ex.reason}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      {/* Natural Connection to Creative Studio Services */}
      <section className="section section--tight" aria-labelledby="library-services-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Need custom production instead of templates?</p>
            <h2 className="section-title section-title--sm" id="library-services-title">
              Connect these creative disciplines directly to a tailored studio build
            </h2>
          </div>

          <ul className="hub-card-grid">
            <li>
              <Link href="/services/creative-production/video-editing" prefetch={false} className="hub-link-card">
                <span className="hub-link-card__kind">Video Editing</span>
                <span className="hub-link-card__title">
                  <span>Brand &amp; Creator Video Editing</span>
                  <Icon name="arrow-up-right" size={16} />
                </span>
                <span className="hub-link-card__desc">
                  Hook-first long-form documentaries, founder explainers, and 9:16 Reels cutdowns delivered with probed web encodes.
                </span>
              </Link>
            </li>
            <li>
              <Link href="/services/creative-production/motion" prefetch={false} className="hub-link-card">
                <span className="hub-link-card__kind">Motion Graphics</span>
                <span className="hub-link-card__title">
                  <span>Custom Motion Graphics &amp; Explainers</span>
                  <Icon name="arrow-up-right" size={16} />
                </span>
                <span className="hub-link-card__desc">
                  Bespoke UI animations, animated brand lockups, and Remotion/After Effects explainers aligned to your brand tokens.
                </span>
              </Link>
            </li>
            <li>
              <Link href="/services/creative-production" prefetch={false} className="hub-link-card">
                <span className="hub-link-card__kind">Creative Production Hub</span>
                <span className="hub-link-card__title">
                  <span>{CREATIVE_PROOF_LABEL}</span>
                  <Icon name="arrow-up-right" size={16} />
                </span>
                <span className="hub-link-card__desc">
                  Inspect cleared portfolio video edits, studio motion reels, Photoshop retouching, Illustrator vectors, and 3D concepts.
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <ContactCTA
        standalone
        eyebrow="Custom creative & technical studio"
        title="Want custom video edits, motion graphics, or 3D visuals built for your brand?"
        text="Templates and starter packs are great for exploration—when you need bespoke editing, custom motion graphics, or reproducible 3D product visuals, let's scope it directly."
        button="Discuss a creative project"
        href="/contact?service=Creative%20Production"
        secondaryHref="/services/creative-production"
        secondaryLabel="Explore Creative Production"
      />
    </>
  );
}
