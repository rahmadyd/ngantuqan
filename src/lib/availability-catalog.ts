import type { Locale } from "@/lib/i18n/config";

/**
 * The public pages an administrator can switch on or off.
 *
 * This module is safe to import from both a Server Component and a Client
 * Component: it holds data and pure helpers only. The database read lives in
 * src/lib/queries/availability.ts.
 */
export const AVAILABILITY_PAGES = [
  {
    key: "home",
    path: "/",
    label: "Home",
    description: "The landing page at the site root.",
  },
  {
    key: "work",
    path: "/work",
    label: "Work",
    description: "The portfolio list and every project detail page.",
  },
  {
    key: "services",
    path: "/services",
    label: "Services",
    description: "The service list, service detail, and order entry points.",
  },
  {
    key: "shop",
    path: "/shop",
    label: "Shop",
    description: "The digital product list and every product detail page.",
  },
  {
    key: "about",
    path: "/about",
    label: "About",
    description: "The studio story page.",
  },
  {
    key: "contact",
    path: "/contact",
    label: "Contact",
    description: "The contact form.",
  },
  {
    key: "order",
    path: "/order",
    label: "Order brief",
    description: "The project brief form for a service.",
  },
  {
    key: "checkout",
    path: "/checkout",
    label: "Checkout",
    description: "Cart review and payment.",
  },
] as const;

export type PageKey = (typeof AVAILABILITY_PAGES)[number]["key"];

export interface MaintenanceTranslation {
  title: string;
  message: string;
}

export interface MaintenanceConfig {
  enabled: boolean;
  title: string;
  message: string;
  translations: { id: MaintenanceTranslation };
}

export interface SiteAvailability {
  maintenance: MaintenanceConfig;
  pages: Record<PageKey, boolean>;
}

const DEFAULT_TITLE = "The site is briefly offline";
const DEFAULT_MESSAGE =
  "We are making a small update and will be back shortly. Thanks for your patience.";

function defaultPages(): Record<PageKey, boolean> {
  return Object.fromEntries(
    AVAILABILITY_PAGES.map((page) => [page.key, true]),
  ) as Record<PageKey, boolean>;
}

export const DEFAULT_AVAILABILITY: SiteAvailability = {
  maintenance: {
    enabled: false,
    title: DEFAULT_TITLE,
    message: DEFAULT_MESSAGE,
    translations: {
      id: {
        title: "Situs sedang istirahat sebentar",
        message:
          "Kami sedang melakukan pembaruan singkat dan akan segera kembali. Terima kasih sudah menunggu.",
      },
    },
  },
  pages: defaultPages(),
};

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/**
 * Turns a stored `setting_value` blob into a complete config.
 *
 * A row written before a page existed, or by hand, must not break the site:
 * every missing flag falls back to enabled and the maintenance copy falls back
 * to the English defaults.
 */
export function normaliseAvailability(value: unknown): SiteAvailability {
  const root = asRecord(value);
  const maintenance = asRecord(root.maintenance);
  const translations = asRecord(maintenance.translations);
  const indonesian = asRecord(translations.id);
  const storedPages = asRecord(root.pages);

  const title = readString(
    maintenance.title,
    DEFAULT_AVAILABILITY.maintenance.title,
  );
  const message = readString(
    maintenance.message,
    DEFAULT_AVAILABILITY.maintenance.message,
  );

  const pages = defaultPages();
  for (const page of AVAILABILITY_PAGES) {
    pages[page.key] = storedPages[page.key] !== false;
  }

  return {
    maintenance: {
      enabled: maintenance.enabled === true,
      title,
      message,
      translations: {
        id: {
          title: readString(indonesian.title, title),
          message: readString(indonesian.message, message),
        },
      },
    },
    pages,
  };
}

/** The maintenance title and message for the visitor's language. */
export function resolveMaintenanceCopy(
  availability: SiteAvailability,
  locale: Locale,
): MaintenanceTranslation {
  if (locale === "id") {
    return {
      title: availability.maintenance.translations.id.title,
      message: availability.maintenance.translations.id.message,
    };
  }

  return {
    title: availability.maintenance.title,
    message: availability.maintenance.message,
  };
}
