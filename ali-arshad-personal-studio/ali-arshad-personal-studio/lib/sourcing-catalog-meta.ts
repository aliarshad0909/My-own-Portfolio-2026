/**
 * Lightweight, client-safe Product Sourcing Catalogue metadata & types.
 *
 * Intentionally contains ZERO JSON dataset imports so Client Components (and
 * pages that only show summary counts or links) never pull the 2.85 MB full
 * catalog or 1.29 MB search index into the client JS bundle.
 *
 * Verified against `ALL_SOURCING_PRODUCTS` in `tests/new-tools-and-services.test.ts`.
 */

export const MASTER_CATALOG_PDF_PATH = "/downloads/Ali-Arshad-Product-Sourcing-Catalogue.pdf";
export const SOURCING_CATALOG_PATH = "/services/product-sourcing/catalog";
export const SOURCING_CATALOG_INDEX_PUBLIC_URL = "/data/sourcing-catalog-index.json";

export type SourcingCatalogCategoryId =
  | "kitchen-appliances"
  | "bags-luggage"
  | "mobile-accessories"
  | "lighting-solar"
  | "toys"
  | "apparel-sportswear"
  | "fashion-jewelry";

export type SourcingProductSpec = {
  label: string;
  value: string;
};

export type SourcingCatalogProduct = {
  slug: string;
  modelCode: string;
  shortName: string;
  title: string;
  categoryId: SourcingCatalogCategoryId;
  categoryLabel: string;
  subcategory: string;
  referenceCode: string;
  referenceCatalogLabel: string;
  sourceLocation: string;
  hasSpecSheet: boolean;
  variantCodes: string[];
  specs: SourcingProductSpec[];
  summary: string;
  availabilityStatus: string;
  attributionNote: string;
  image: string;
  imageAlt: string;
  pagePath: string;
  pdfPath: string;
  calculatorHref: string;
  calculatorLabel: string;
  guideHref: string;
  guideLabel: string;
};

export type SourcingCatalogIndexItem = {
  slug: string;
  modelCode: string;
  title: string;
  categoryId: SourcingCatalogCategoryId;
  categoryLabel: string;
  subcategory: string;
  referenceCode: string;
  hasSpecSheet: boolean;
  variantCount: number;
  variantCodes: string[];
  topSpecs: string[];
  image: string;
  imageAlt: string;
  pdfPath: string;
  pagePath: string;
  calculatorHref: string;
  calculatorLabel: string;
};

export const SOURCING_CATALOG_STATS = {
  totalUniqueProducts: 1436,
  withSpecSheet: 907,
  visualOnly: 529,
  totalVariantCodes: 3163,
  categoryCounts: {
    "kitchen-appliances": 99,
    "bags-luggage": 218,
    "mobile-accessories": 69,
    "lighting-solar": 163,
    toys: 292,
    "apparel-sportswear": 160,
    "fashion-jewelry": 435,
  },
} as const;
