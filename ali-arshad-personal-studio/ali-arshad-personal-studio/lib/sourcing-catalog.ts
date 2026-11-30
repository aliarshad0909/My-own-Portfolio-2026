/**
 * Complete Product Sourcing Catalogue data access layer (Server-side).
 *
 * Server components import `ALL_SOURCING_PRODUCTS` (from `sourcing-catalog-data.json`)
 * for individual product pages, sitemap generation, and structured data.
 * Client components MUST import counts, URLs, and types from `@/lib/sourcing-catalog-meta`
 * so the 2.85 MB + 1.29 MB JSON datasets are never bundled into client JavaScript.
 */
import fullCatalogRaw from "@/lib/sourcing-catalog-data.json" with { type: "json" };
import catalogIndexRaw from "@/lib/sourcing-catalog-index.json" with { type: "json" };
import type {
  SourcingCatalogIndexItem,
  SourcingCatalogProduct,
} from "@/lib/sourcing-catalog-meta";

export {
  MASTER_CATALOG_PDF_PATH,
  SOURCING_CATALOG_INDEX_PUBLIC_URL,
  SOURCING_CATALOG_PATH,
  SOURCING_CATALOG_STATS,
  type SourcingCatalogCategoryId,
  type SourcingCatalogIndexItem,
  type SourcingCatalogProduct,
  type SourcingProductSpec,
} from "@/lib/sourcing-catalog-meta";

export const ALL_SOURCING_PRODUCTS: SourcingCatalogProduct[] =
  fullCatalogRaw as SourcingCatalogProduct[];

export const SOURCING_CATALOG_INDEX: SourcingCatalogIndexItem[] =
  catalogIndexRaw as SourcingCatalogIndexItem[];

export const INDEXABLE_SOURCING_PRODUCTS: SourcingCatalogProduct[] =
  ALL_SOURCING_PRODUCTS.filter((p) => p.hasSpecSheet);

const BY_SLUG = new Map<string, SourcingCatalogProduct>(
  ALL_SOURCING_PRODUCTS.map((p) => [p.slug, p]),
);

export function getSourcingProduct(slug: string): SourcingCatalogProduct | undefined {
  return BY_SLUG.get(slug);
}

export function relatedSourcingProducts(
  product: SourcingCatalogProduct,
  limit = 4,
): SourcingCatalogProduct[] {
  const sameSub = ALL_SOURCING_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.subcategory === product.subcategory,
  );
  const sameCat = ALL_SOURCING_PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      p.categoryId === product.categoryId &&
      p.subcategory !== product.subcategory,
  );
  return [...sameSub.slice(0, limit), ...sameCat].slice(0, limit);
}

export const SOURCING_CATALOG_SUBCATEGORIES: readonly string[] = Array.from(
  new Set(SOURCING_CATALOG_INDEX.map((item) => item.subcategory)),
).sort();
