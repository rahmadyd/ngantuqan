import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/lib/i18n/client";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { getSiteSettings } from "@/lib/queries/content";
import { LOCALE_HTML_LANG } from "@/lib/i18n/config";
import "./globals.css";

// Space Grotesk is display and figures only: titles at 28px and up, section
// numbers, prices. DM Sans reads: body, UI, buttons, captions. The split is
// deliberate, because a characterful grotesque at 14px is a liability.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const settings = await getSiteSettings(locale);
  const { faviconUrl } = settings;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "ngantuqan: Independent Illustrator",
      template: "%s | ngantuqan",
    },
    description:
      "ngantuqan is an independent illustrator creating original artwork.",
    keywords: [
      "illustrator",
      "original artwork",
      "custom illustration",
      "independent illustrator",
      "artwork",
    ],
    openGraph: {
      type: "website",
      siteName: "ngantuqan",
      locale: "en_US",
      url: siteUrl,
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: faviconUrl
      ? { icon: faviconUrl, shortcut: faviconUrl, apple: faviconUrl }
      : {
          icon: [
            { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
            { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
          ],
          apple: { url: "/images/brand/apple-touch-icon.png", sizes: "180x180" },
        },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The language tag has to be right in the first byte of HTML, so it is read
  // on the server rather than patched in the browser.
  const locale = await getLocale();
  const dictionary = await getDictionary();

  return (
    <html
      lang={LOCALE_HTML_LANG[locale]}
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-body text-text">
        <LocaleProvider locale={locale} dictionary={dictionary}>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
