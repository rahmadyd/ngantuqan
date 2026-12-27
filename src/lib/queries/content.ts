import { createPublicClient } from "@/lib/supabase/public";
import { resolveMediaSrc } from "@/lib/supabase/storage";
import { cached } from "@/lib/cache";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { applyTranslations } from "@/lib/i18n/overlay";
import {
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_PROJECTS,
  DEMO_SERVICES,
  DEMO_SETTINGS,
  DEMO_TESTIMONIALS,
} from "@/lib/data/demo";
import type {
  Category,
  Product,
  ProductImage,
  Project,
  ProjectImage,
  Service,
  SiteSettings,
  Testimonial,
} from "@/types/models";

const allowDemo = process.env.NODE_ENV !== "production";

function db() {
  const client = createPublicClient();
  if (!client && !allowDemo) throw new Error("Supabase catalogue is not configured");
  return client;
}

function titleFilter(search: string, locale: Locale) {
  const text = search.replace(/[\\%_]/g, "\\$&");
  const pattern = JSON.stringify("%" + text + "%");
  const source = "title.ilike." + pattern;
  return locale === "id" ? source + ",translations->id->>title.ilike." + pattern : source;
}

function matchesTitle(row: { title: string; translations?: unknown }, locale: Locale, q: string) {
  const translated = applyTranslations({ title: row.title }, row.translations, locale, ["title"]);
  return [row.title, translated.title].some((title) => title.toLowerCase().includes(q));
}

/** The fields of a category that carry a translation. */
const CATEGORY_FIELDS = ["name", "description"] as const;

/** The fields of a project that carry a translation. */
const PROJECT_FIELDS = [
  "title",
  "description",
  "client_name",
  "seo_title",
  "seo_description",
] as const;

/** The fields of a service that carry a translation. */
const SERVICE_FIELDS = [
  "title",
  "description",
  "deliverables",
  "revision_policy",
] as const;

/** The fields of a product that carry a translation. */
const PRODUCT_FIELDS = [
  "title",
  "description",
  "file_format",
  "compatibility",
  "license_terms",
] as const;

/** The fields of a gallery image that carry a translation. */
const IMAGE_FIELDS = ["alt_text"] as const;

/** The fields of a service package that carry a translation. */
const PACKAGE_FIELDS = ["name", "description", "features"] as const;

/** The fields of a testimonial that carry a translation. */
const TESTIMONIAL_FIELDS = [
  "customer_name",
  "customer_role",
  "content",
] as const;

function toCategory(c: {
  id: string;
  name: string;
  slug: string;
  type: string;
  description: string | null;
  translations?: unknown;
}, locale: Locale = DEFAULT_LOCALE): Category {
  const base = {
    id: c.id,
    name: c.name,
    slug: c.slug,
    type: c.type as Category["type"],
    description: c.description,
  };
  return applyTranslations(base, c.translations, locale, CATEGORY_FIELDS);
}

/** The category a project or a product points at, in the visitor's language. */
function toCategoryRef(
  row:
    | { id: string; name: string; slug: string; translations?: unknown }
    | null
    | undefined,
  locale: Locale,
): { id: string; name: string; slug: string } | null {
  if (!row) return null;
  const base = { id: row.id, name: row.name, slug: row.slug };
  return applyTranslations(base, row.translations, locale, ["name"]);
}

/* ------------------------------------------------------------------ */
/* Projects                                                           */
/* ------------------------------------------------------------------ */

const PROJECT_SELECT = `
  id, title, slug, description, cover_image, client_name, project_year,
  is_featured, is_published, seo_title, seo_description, category_id,
  translations,
  categories ( id, name, slug, translations )
`;

function mapProject(
  row: Record<string, unknown>,
  locale: Locale = DEFAULT_LOCALE,
): Project {
  const category = row.categories as
    | { id: string; name: string; slug: string; translations?: unknown }
    | null
    | undefined;
  const base = {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    description: row.description as string,
    cover_image: resolveMediaSrc(row.cover_image as string | null),
    client_name: (row.client_name as string | null) ?? null,
    project_year: (row.project_year as number | null) ?? null,
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
    seo_title: (row.seo_title as string | null) ?? null,
    seo_description: (row.seo_description as string | null) ?? null,
    category_id: (row.category_id as string | null) ?? null,
    category: toCategoryRef(category, locale),
  };
  return applyTranslations(base, row.translations, locale, PROJECT_FIELDS);
}

function demoPublishedProjects(
  options: { categorySlug?: string; search?: string; limit?: number; offset?: number } | undefined,
  locale: Locale,
): Project[] {
  let rows = [...DEMO_PROJECTS];
  if (options?.categorySlug) {
    rows = rows.filter((p) => p.category?.slug === options.categorySlug);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    rows = rows.filter((p) => matchesTitle(p, locale, q));
  }
  const offset = options?.offset ?? 0;
  const limit = options?.limit ?? rows.length;
  return rows
    .slice(offset, offset + limit)
    .map((row) => mapProject(row as unknown as Record<string, unknown>, locale));
}

function demoFeaturedProjects(limit: number, locale: Locale): Project[] {
  return DEMO_PROJECTS.filter((p) => p.is_featured)
    .slice(0, limit)
    .map((row) => mapProject(row as unknown as Record<string, unknown>, locale));
}

function demoProjectBySlug(
  slug: string,
  locale: Locale,
): (Project & { images: Project["images"] }) | null {
  const found = DEMO_PROJECTS.find((p) => p.slug === slug) ?? null;
  if (!found) return null;
  return {
    ...mapProject(found as unknown as Record<string, unknown>, locale),
    images: (found.images ?? []).map((image) =>
      applyTranslations(
        image as unknown as Record<string, unknown>,
        image.translations,
        locale,
        IMAGE_FIELDS,
      ) as unknown as ProjectImage,
    ),
  } as (Project & { images: Project["images"] });
}

function demoRelatedProjects(
  project: Pick<Project, "id" | "category_id">,
  limit: number,
  locale: Locale,
): Project[] {
  const others = DEMO_PROJECTS.filter((p) => p.id !== project.id);
  const sameCategory = others.filter(
    (p) => p.category_id && p.category_id === project.category_id,
  );
  const fallback = others.filter((p) => !sameCategory.includes(p));
  return [...sameCategory, ...fallback]
    .slice(0, limit)
    .map((row) => mapProject(row as unknown as Record<string, unknown>, locale));
}

export async function getPublishedProjects(options?: {
  categorySlug?: string;
  search?: string;
  limit?: number;
  offset?: number;
  locale?: Locale;
}): Promise<Project[]> {
  const locale = options?.locale ?? DEFAULT_LOCALE;
  const key = JSON.stringify(["projects", locale, options]);
  const load = async () => {
    const supabase = db();

    if (!supabase) return demoPublishedProjects(options, locale);

    try {
      let query = supabase
        .from("projects")
        .select(PROJECT_SELECT)
        .eq("is_published", true)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false })
        .order("id");

      if (options?.categorySlug) {
        // The category list is cached, so this lookup costs nothing extra.
        const categories = await getCategories("PORTFOLIO", locale);
        const category = categories.find((c) => c.slug === options.categorySlug);
        if (!category) return [];
        query = query.eq("category_id", category.id);
      }

      if (options?.search) {
        query = query.or(titleFilter(options.search, locale));
      }

      if (options?.limit !== undefined) {
        const offset = options.offset ?? 0;
        query = query.range(offset, offset + options.limit - 1);
      }

      const { data, error } = await query;
      if (error) throw new Error(`Failed to load projects: ${error.message}`);
      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) =>
        mapProject(row, locale),
      );
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] projects read failed, using demonstration data:", error);
      return demoPublishedProjects(options, locale);
    }
  };
  return options?.search ? load() : cached(key, load);
}

export async function getFeaturedProjects(
  limit = 4,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Project[]> {
  return cached(`projects:featured:${locale}:${limit}`, async () => {
    const supabase = db();

    if (!supabase) return demoFeaturedProjects(limit, locale);

    try {
      const { data, error } = await supabase
        .from("projects")
        .select(PROJECT_SELECT)
        .eq("is_published", true)
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw new Error(`Failed to load featured projects: ${error.message}`);
      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) =>
        mapProject(row, locale),
      );
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn(
        "[content] featured projects read failed, using demonstration data:",
        error,
      );
      return demoFeaturedProjects(limit, locale);
    }
  });
}

export async function getProjectBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<(Project & { images: Project["images"] }) | null> {
  return cached(`project:${locale}:${slug}`, async () => {
    const supabase = db();

    if (!supabase) return demoProjectBySlug(slug, locale);

    try {
      const { data, error } = await supabase
        .from("projects")
        .select(PROJECT_SELECT)
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (error) throw new Error(`Failed to load project: ${error.message}`);
      if (!data) return null;
      const row = data as unknown as Record<string, unknown>;
      const project = mapProject(row, locale);

      const { data: images, error: imageError } = await supabase
        .from("project_images")
        .select("id, image_url, alt_text, display_order, translations")
        .eq("project_id", project.id)
        .order("display_order", { ascending: true });

      if (imageError) throw new Error(imageError.message);
      const list = (images ?? []) as NonNullable<Project["images"]>;

      return {
        ...project,
        images: list.map((image) =>
          applyTranslations(
            {
              ...image,
              image_url: resolveMediaSrc(image.image_url) ?? image.image_url,
            },
            image.translations,
            locale,
            IMAGE_FIELDS,
          ),
        ),
      };
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] project read failed, using demonstration data:", error);
      return demoProjectBySlug(slug, locale);
    }
  });
}

/**
 * Related projects for a case study.
 *
 * Prefers projects in the same category, then fills the remaining slots with
 * other published projects. Without the fallback, a portfolio with one project
 * per discipline would show no related work at all.
 */
export async function getRelatedProjects(
  project: Pick<Project, "id" | "category_id">,
  limit = 3,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Project[]> {
  return cached(
    `projects:related:${locale}:${project.category_id ?? ""}:${limit}`,
    async () => {
      const supabase = db();

      if (!supabase) return demoRelatedProjects(project, limit, locale);

      try {
        const { data, error } = await supabase
          .from("projects")
          .select(PROJECT_SELECT)
          .eq("is_published", true)
          .neq("id", project.id)
          .order("is_featured", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(limit * 3);

        if (error) throw new Error(`Failed to load related projects: ${error.message}`);

        const rows = ((data ?? []) as unknown as Record<string, unknown>[]).map(
          (row) => mapProject(row, locale),
        );

        const sameCategory = rows.filter(
          (p) => p.category_id && p.category_id === project.category_id,
        );
        const fallback = rows.filter((p) => !sameCategory.includes(p));

        return [...sameCategory, ...fallback].slice(0, limit);
      } catch (error) {
        if (!allowDemo) throw error;
        console.warn(
          "[content] related projects read failed, using demonstration data:",
          error,
        );
        return demoRelatedProjects(project, limit, locale);
      }
    },
  );
}

/* ------------------------------------------------------------------ */
/* Categories                                                         */
/* ------------------------------------------------------------------ */

export async function getCategories(
  type: Category["type"],
  locale: Locale = DEFAULT_LOCALE,
): Promise<Category[]> {
  return cached(`categories:${locale}:${type}`, async () => {
    const supabase = db();

    if (!supabase) {
      return DEMO_CATEGORIES.filter((c) => c.type === type).map((c) =>
        toCategory(c, locale),
      );
    }

    try {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, type, description, translations")
        .eq("type", type)
        .order("name", { ascending: true });

      if (error) throw new Error(`Failed to load categories: ${error.message}`);
      return (
        (data ?? []) as unknown as Parameters<typeof toCategory>[0][]
      ).map((row) => toCategory(row, locale));
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] categories read failed, using demonstration data:", error);
      return DEMO_CATEGORIES.filter((c) => c.type === type).map((c) =>
        toCategory(c, locale),
      );
    }
  });
}

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

const SERVICE_SELECT = `
  id, title, slug, description, cover_image, deliverables,
  turnaround_days, revision_policy, is_active, category_id, translations
`;

function mapService(
  row: Record<string, unknown>,
  locale: Locale = DEFAULT_LOCALE,
): Service {
  const base = {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    description: row.description as string,
    cover_image: resolveMediaSrc(row.cover_image as string | null),
    deliverables: (row.deliverables as string[] | null) ?? null,
    turnaround_days: (row.turnaround_days as number | null) ?? 0,
    revision_policy: (row.revision_policy as string | null) ?? null,
    is_active: Boolean(row.is_active),
    category_id: (row.category_id as string | null) ?? null,
  };
  return applyTranslations(base, row.translations, locale, SERVICE_FIELDS);
}

function demoActiveServices(locale: Locale): Service[] {
  return DEMO_SERVICES.filter((s) => s.is_active).map((row) =>
    mapService(row as unknown as Record<string, unknown>, locale),
  );
}

function demoServiceBySlug(
  slug: string,
  locale: Locale,
): (Service & { packages: NonNullable<Service["packages"]> }) | null {
  const service = DEMO_SERVICES.find((s) => s.slug === slug);
  if (!service) return null;
  return {
    ...mapService(service as unknown as Record<string, unknown>, locale),
    packages: (service.packages?.filter((p) => p.is_active) ?? []).map(
      (pkg) =>
        applyTranslations(
          pkg as unknown as Record<string, unknown>,
          pkg.translations,
          locale,
          PACKAGE_FIELDS,
        ) as unknown as NonNullable<Service["packages"]>[number],
    ),
  };
}

export async function getActiveServices(
  locale: Locale = DEFAULT_LOCALE,
): Promise<Service[]> {
  return cached(`services:active:${locale}`, async () => {
    const supabase = db();

    if (!supabase) return demoActiveServices(locale);

    try {
      const { data, error } = await supabase
        .from("services")
        .select(SERVICE_SELECT)
        .eq("is_active", true)
        .order("created_at", { ascending: true });

      if (error) throw new Error(`Failed to load services: ${error.message}`);
      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) =>
        mapService(row, locale),
      );
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] services read failed, using demonstration data:", error);
      return demoActiveServices(locale);
    }
  });
}

export async function getServiceBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<(Service & { packages: NonNullable<Service["packages"]> }) | null> {
  return cached(`service:${locale}:${slug}`, async () => {
    const supabase = db();

    if (!supabase) return demoServiceBySlug(slug, locale);

    try {
      const { data, error } = await supabase
        .from("services")
        .select(SERVICE_SELECT)
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (error) throw new Error(`Failed to load service: ${error.message}`);
      if (!data) return null;
      const service = mapService(data as unknown as Record<string, unknown>, locale);

      const { data: packages, error: packageError } = await supabase
        .from("service_packages")
        .select(
          "id, service_id, name, description, price, revision_count, delivery_days, features, is_active, translations",
        )
        .eq("service_id", service.id)
        .eq("is_active", true)
        .order("price", { ascending: true });

      if (packageError) throw new Error(packageError.message);
      return {
        ...service,
        packages: ((packages ?? []) as unknown as Record<string, unknown>[]).map(
          (row) =>
            applyTranslations(
              {
                id: row.id as string,
                service_id: row.service_id as string,
                name: row.name as string,
                description: (row.description as string | null) ?? null,
                price: Number(row.price ?? 0),
                revision_count: Number(row.revision_count ?? 0),
                delivery_days: Number(row.delivery_days ?? 0),
                features: (row.features as string[] | null) ?? null,
                is_active: Boolean(row.is_active),
              },
              row.translations,
              locale,
              PACKAGE_FIELDS,
            ),
        ) as NonNullable<Service["packages"]>,
      };
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] service read failed, using demonstration data:", error);
      return demoServiceBySlug(slug, locale);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Products                                                           */
/* ------------------------------------------------------------------ */

const PRODUCT_SELECT = `
  id, title, slug, description, cover_image, price, discount_price,
  file_format, compatibility, license_terms, is_featured, is_published,
  category_id, translations,
  categories ( id, name, slug, translations )
`;

function mapProduct(
  row: Record<string, unknown>,
  locale: Locale = DEFAULT_LOCALE,
): Product {
  const category = row.categories as
    | { id: string; name: string; slug: string; translations?: unknown }
    | null
    | undefined;
  const base = {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    description: row.description as string,
    cover_image: resolveMediaSrc(row.cover_image as string | null),
    price: (row.price as number | null) ?? 0,
    lynk_url: typeof row.lynk_url === "string" ? row.lynk_url : null,
    gumroad_url: typeof row.gumroad_url === "string" ? row.gumroad_url : null,
    price_usd: typeof row.price_usd === "number" ? row.price_usd : null,
    discount_price: (row.discount_price as number | null) ?? null,
    file_format: (row.file_format as string | null) ?? null,
    compatibility: (row.compatibility as string | null) ?? null,
    license_terms: (row.license_terms as string | null) ?? null,
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
    category_id: (row.category_id as string | null) ?? null,
    category: toCategoryRef(category, locale),
  };
  return applyTranslations(base, row.translations, locale, PRODUCT_FIELDS);
}

function effectivePrice(product: Pick<Product, "price" | "discount_price">) {
  return product.discount_price ?? product.price;
}

function demoPublishedProducts(
  options:
    | {
        categorySlug?: string;
        search?: string;
        sort?: "newest" | "price-asc" | "price-desc";
        limit?: number;
        offset?: number;
      }
    | undefined,
  locale: Locale,
): Product[] {
  let rows = [...DEMO_PRODUCTS];
  if (options?.categorySlug) {
    rows = rows.filter((p) => p.category?.slug === options.categorySlug);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    rows = rows.filter((p) => matchesTitle(p, locale, q));
  }
  if (options?.sort === "price-asc") {
    rows.sort((a, b) => effectivePrice(a) - effectivePrice(b));
  } else if (options?.sort === "price-desc") {
    rows.sort((a, b) => effectivePrice(b) - effectivePrice(a));
  }
  const offset = options?.offset ?? 0;
  const limit = options?.limit ?? rows.length;
  return rows
    .slice(offset, offset + limit)
    .map((row) => mapProduct(row as unknown as Record<string, unknown>, locale));
}

function demoFeaturedProducts(limit: number, locale: Locale): Product[] {
  return DEMO_PRODUCTS.filter((p) => p.is_featured)
    .slice(0, limit)
    .map((row) => mapProduct(row as unknown as Record<string, unknown>, locale));
}

function demoProductBySlug(
  slug: string,
  locale: Locale,
): (Product & { images: Product["images"] }) | null {
  const found = DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
  if (!found) return null;
  return {
    ...mapProduct(found as unknown as Record<string, unknown>, locale),
    images: (found.images ?? []).map((image) =>
      applyTranslations(
        image as unknown as Record<string, unknown>,
        image.translations,
        locale,
        IMAGE_FIELDS,
      ) as unknown as ProductImage,
    ),
  } as (Product & { images: Product["images"] });
}

export async function getPublishedProducts(options?: {
  categorySlug?: string;
  search?: string;
  sort?: "newest" | "price-asc" | "price-desc";
  limit?: number;
  offset?: number;
  locale?: Locale;
}): Promise<Product[]> {
  const locale = options?.locale ?? DEFAULT_LOCALE;
  const key = JSON.stringify(["products", locale, options]);
  const load = async () => {
    const supabase = db();

    if (!supabase) return demoPublishedProducts(options, locale);

    try {
      const categoryId = options?.categorySlug
        ? (await getCategories("PRODUCT", locale)).find((c) => c.slug === options.categorySlug)?.id
        : undefined;
      if (options?.categorySlug && !categoryId) return [];

      const queryBuilder = () => {
        let query = supabase.from("products").select(PRODUCT_SELECT).eq("is_published", true);
        if (categoryId) query = query.eq("category_id", categoryId);
        if (options?.search) query = query.or(titleFilter(options.search, locale));
        return query;
      };

      if (options?.sort === "price-asc" || options?.sort === "price-desc") {
        const ascending = options.sort === "price-asc";
        const offset = options.offset ?? 0;
        const end = options.limit === undefined ? undefined : offset + options.limit;
        // Each group contributes at most the first "end" rows to the merged page.
        const group = async (discounted: boolean) => {
          const rows: Product[] = [];
          const batch = 500;
          while (end === undefined || rows.length < end) {
            const size = Math.min(batch, (end ?? Infinity) - rows.length);
            const part = queryBuilder();
            const sorted = discounted
              ? part.not("discount_price", "is", null).order("discount_price", { ascending })
              : part.is("discount_price", null).order("price", { ascending });
            const { data, error } = await sorted.order("id").range(rows.length, rows.length + size - 1);
            if (error) throw new Error(error.message);
            for (const row of data) rows.push(mapProduct(row, locale));
            if (data.length < size) break;
          }
          return rows;
        };
        const groups = await Promise.all([group(false), group(true)]);
        return groups.flat().sort((a, b) =>
          (ascending ? 1 : -1) * (effectivePrice(a) - effectivePrice(b)),
        ).slice(offset, end);
      }

      let query = queryBuilder().order("created_at", { ascending: false }).order("id");
      if (options?.limit !== undefined) {
        const offset = options.offset ?? 0;
        query = query.range(offset, offset + options.limit - 1);
      }

      const { data, error } = await query;
      if (error) throw new Error(`Failed to load products: ${error.message}`);
      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) =>
        mapProduct(row, locale),
      );
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] products read failed, using demonstration data:", error);
      return demoPublishedProducts(options, locale);
    }
  };
  return options?.search ? load() : cached(key, load);
}

export async function getFeaturedProducts(
  limit = 3,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Product[]> {
  return cached(`products:featured:${locale}:${limit}`, async () => {
    const supabase = db();

    if (!supabase) return demoFeaturedProducts(limit, locale);

    try {
      const { data, error } = await supabase
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("is_published", true)
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw new Error(`Failed to load featured products: ${error.message}`);
      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) =>
        mapProduct(row, locale),
      );
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn(
        "[content] featured products read failed, using demonstration data:",
        error,
      );
      return demoFeaturedProducts(limit, locale);
    }
  });
}

export async function getProductBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<(Product & { images: Product["images"] }) | null> {
  return cached(`product:${locale}:${slug}`, async () => {
    const supabase = db();

    if (!supabase) return demoProductBySlug(slug, locale);

    try {
      const { data, error } = await supabase
        .from("products")
        .select(PRODUCT_SELECT + ", lynk_url, gumroad_url, price_usd")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (error) throw new Error(`Failed to load product: ${error.message}`);
      if (!data) return null;

      const product = mapProduct(data as unknown as Record<string, unknown>, locale);

      const { data: images, error: imageError } = await supabase
        .from("product_images")
        .select("id, image_url, alt_text, display_order, translations")
        .eq("product_id", product.id)
        .order("display_order", { ascending: true });

      if (imageError) throw new Error(imageError.message);
      const list = (images ?? []) as NonNullable<Product["images"]>;

      return {
        ...product,
        images: list.map((image) =>
          applyTranslations(
            {
              ...image,
              image_url: resolveMediaSrc(image.image_url) ?? image.image_url,
            },
            image.translations,
            locale,
            IMAGE_FIELDS,
          ),
        ),
      };
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn("[content] product read failed, using demonstration data:", error);
      return demoProductBySlug(slug, locale);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                       */
/* ------------------------------------------------------------------ */

function demoTestimonials(limit: number | undefined, locale: Locale): Testimonial[] {
  const rows = DEMO_TESTIMONIALS.filter((t) => t.is_published);
  return (limit ? rows.slice(0, limit) : rows).map((row) =>
    applyTranslations(
      {
        id: row.id,
        customer_name: row.customer_name,
        customer_role: row.customer_role,
        content: row.content,
        avatar_url: row.avatar_url,
        project_id: row.project_id,
        is_featured: row.is_featured,
        is_published: row.is_published,
        project: row.project
          ? {
              id: row.project.id,
              title: row.project.title,
              slug: row.project.slug,
            }
          : null,
      },
      row.translations,
      locale,
      TESTIMONIAL_FIELDS,
    ),
  );
}

export async function getPublishedTestimonials(
  limit?: number,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Testimonial[]> {
  return cached(`testimonials:${locale}:${limit ?? "all"}`, async () => {
    const supabase = db();

    if (!supabase) return demoTestimonials(limit, locale);

    try {
      let query = supabase
        .from("testimonials")
        .select(
          "id, customer_name, customer_role, content, avatar_url, project_id, is_featured, is_published, translations, projects ( id, title, slug )",
        )
        .eq("is_published", true)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (limit) query = query.limit(limit);

      const { data, error } = await query;
      if (error) throw new Error(`Failed to load testimonials: ${error.message}`);

      return ((data ?? []) as unknown as Record<string, unknown>[]).map((row) => {
        const project = row.projects as
          | { id: string; title: string; slug: string }
          | null
          | undefined;
        const base = {
          id: row.id as string,
          customer_name: row.customer_name as string,
          customer_role: (row.customer_role as string | null) ?? null,
          content: row.content as string,
          avatar_url: resolveMediaSrc(row.avatar_url as string | null),
          project_id: (row.project_id as string | null) ?? null,
          is_featured: Boolean(row.is_featured),
          is_published: Boolean(row.is_published),
          project: project
            ? { id: project.id, title: project.title, slug: project.slug }
            : null,
        };
        return applyTranslations(
          base,
          row.translations,
          locale,
          TESTIMONIAL_FIELDS,
        );
      });
    } catch (error) {
      if (!allowDemo) throw error;
      console.warn(
        "[content] testimonials read failed, using demonstration data:",
        error,
      );
      return demoTestimonials(limit, locale);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Site settings                                                      */
/* ------------------------------------------------------------------ */

export async function getSiteSettings(
  locale: Locale = DEFAULT_LOCALE,
): Promise<SiteSettings> {
  return cached(`site-settings:${locale}`, async () => {
    const supabase = db();

    if (!supabase) {
      const demo = DEMO_SETTINGS;
      const translated = (
        demo.translations as Record<string, Record<string, unknown>> | undefined
      )?.[locale];
      const pick = (key: string, fallback: string) => {
        const value = translated?.[key];
        return typeof value === "string" && value.trim() !== ""
          ? value
          : fallback;
      };
      return {
        ...demo,
        tagline: pick("tagline", demo.tagline),
        footerNote: pick("footerNote", demo.footerNote),
      };
    }

    const { data, error } = await supabase
      .from("site_settings")
      .select("setting_key, setting_value")
      .in("setting_key", ["studio", "studio.socials"]);

    if (error) console.error("[content] settings unavailable", error.message);
    const map = new Map(
      ((data ?? []) as unknown as { setting_key: string; setting_value: unknown }[]).map(
        (row) => [row.setting_key, row.setting_value],
      ),
    );

    const studio = (map.get("studio") ?? {}) as Record<string, unknown>;
    const socials = (map.get("studio.socials") ?? {}) as {
      items?: { platform: string; url: string }[];
    };
    const studioTranslations = (studio.translations ?? {}) as Record<
      string,
      Record<string, unknown>
    >;
    const translated = studioTranslations[locale];

    const pick = (key: string, fallback: string) => {
      const value = translated?.[key];
      return typeof value === "string" && value.trim() !== ""
        ? value
        : fallback;
    };

    return {
      studioName: (studio.name as string) ?? (allowDemo ? DEMO_SETTINGS.studioName : "ngantuqan"),
      tagline: pick("tagline", (studio.tagline as string) ?? (allowDemo ? DEMO_SETTINGS.tagline : "")),
      email: (studio.email as string) ?? (allowDemo ? DEMO_SETTINGS.email : ""),
      logoUrl: resolveMediaSrc(studio.logoUrl as string | null),
      faviconUrl: resolveMediaSrc(studio.faviconUrl as string | null),
      socials: socials.items ?? (allowDemo ? DEMO_SETTINGS.socials : []),
      footerNote: pick(
        "footerNote",
        (studio.footerNote as string) ?? (allowDemo ? DEMO_SETTINGS.footerNote : ""),
      ),
    };
  });
}
