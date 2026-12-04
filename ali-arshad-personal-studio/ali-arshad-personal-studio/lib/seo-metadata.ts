import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const SEO_TITLE_MAX_CHARS = 60;
export const SEO_DESCRIPTION_MAX_CHARS = 155;

/** Trim at a word boundary where possible and mark a shortened snippet clearly. */
export function truncateMetadataText(value: string, maxChars: number): string {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= maxChars) return text;
  if (maxChars <= 1) return text.slice(0, Math.max(0, maxChars));

  const body = text.slice(0, maxChars - 1);
  const boundary = body.lastIndexOf(" ");
  const safeBody = boundary >= Math.floor((maxChars - 1) * 0.65) ? body.slice(0, boundary) : body;
  return `${safeBody.replace(/[\s,;:–—-]+$/g, "").trimEnd()}…`;
}

type PageMeta = {
  title: string;
  description: string;
  /** Route path starting with "/". */
  path: string;
  /** Set false for drafts and placeholders. */
  index?: boolean;
};

/** Consistent per-page metadata: title, description, canonical and social cards. */
export function pageMetadata({ title, description, path, index = true }: PageMeta): Metadata {
  const alreadyBranded = /\bAli Arshad\b/i.test(title);
  const preferredSuffix = path === "/" || alreadyBranded ? "" : ` | ${SITE.name}`;

  // The brand suffix is dropped rather than allowed to truncate the title.
  //
  // Reserving 13 characters for " | Ali Arshad" left a 47-character budget,
  // which contradicted the documented 45-64 character intent for authored
  // `seoTitle` values — so 109 of 196 non-catalogue routes were rendering a
  // title cut mid-phrase, e.g. "Global Sourcing: Supplier Research… | Ali
  // Arshad". An ellipsis mid-phrase reads as broken in a result snippet and
  // spends characters on the brand that the title itself needed. The authored
  // title is the informative part, so it wins; the suffix is added only when
  // the whole title already fits beside it.
  const normalisedLength = title.replace(/\s+/g, " ").trim().length;
  const brandSuffix = normalisedLength <= SEO_TITLE_MAX_CHARS - preferredSuffix.length ? preferredSuffix : "";
  const titleBudget = SEO_TITLE_MAX_CHARS - brandSuffix.length;
  const fullTitle = `${truncateMetadataText(title, titleBudget)}${brandSuffix}`;
  const conciseDescription = truncateMetadataText(description, SEO_DESCRIPTION_MAX_CHARS);
  return {
    title: fullTitle,
    description: conciseDescription,
    // Relative canonical URLs resolve against metadataBase, including in previews.
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      title: fullTitle,
      description: conciseDescription,
      url: path,
      siteName: `${SITE.name}: ${SITE.descriptor}`,
      type: "website",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: conciseDescription },
  };
}
