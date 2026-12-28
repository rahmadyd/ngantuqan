import { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import PublicLoading from "@/components/public/public-loading";
import { HeroSection } from "@/components/home/hero-section";
import { Container } from "@/components/layout/primitives";
import { HomeCta } from "@/components/home/home-cta";
import { ProductsPreview } from "@/components/home/products-preview";
import { SelectedWorks } from "@/components/home/selected-works";
import { ServicesOverview } from "@/components/home/services-overview";
import { StudioIntro } from "@/components/home/studio-intro";
import { Testimonials } from "@/components/home/testimonials";
import { WhyWorkWithUs } from "@/components/home/why-work-with-us";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { PageUnavailable } from "@/components/public/page-unavailable";
import { readHome } from "@/lib/queries/home";
import { isPageEnabled } from "@/lib/queries/availability";
import {
  getActiveServices,
  getFeaturedProducts,
  getFeaturedProjects,
  getPublishedTestimonials,
} from "@/lib/queries/content";

export const metadata: Metadata = {
  title: { absolute: "ngantuqan: Independent Illustrator" },
  description:
    "ngantuqan is an independent illustrator creating original artwork.",
};

export default function HomePage() {
  return (
    <Suspense fallback={<PublicLoading />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  if (!(await isPageEnabled("home"))) {
    return <PageUnavailable pageKey="home" />;
  }

  const [locale, t, { sections }] = await Promise.all([
    getLocale(),
    getDictionary(),
    readHome(),
  ]);
  return (
    <>
      {sections.hero.visible ? <HeroSection /> : <h1 className="sr-only">ngantuqan</h1>}
      <Container className="pt-6 md:pt-10">
        <a
          href="https://imaginezee.xyz/"
          className="block overflow-hidden rounded-sm border-2 border-[#c79a51] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9bf75]"
        >
          <Image
            src={locale === "id" ? "/images/imagine-z-banner.webp" : "/images/imagine-z-banner-en.webp"}
            alt={locale === "id" ? "Imagine Z Photobooth Online. Mulai foto." : "Imagine Z Online Photobooth. Start snapping."}
            width={1800}
            height={600}
            className="block h-auto w-full"
            unoptimized
          />
        </a>
      </Container>
      <Suspense
        fallback={
          <div role="status" className="min-h-screen">
            <span className="sr-only">{t.common.loading}</span>
          </div>
        }
      >
        <HomeSections />
      </Suspense>
    </>
  );
}

async function HomeSections() {
  const [locale, { sections }] = await Promise.all([getLocale(), readHome()]);
  const [projects, services, products, testimonials] = await Promise.all([
    sections.works.visible ? getFeaturedProjects(4, locale) : [],
    sections.servicesOverview.visible ? getActiveServices(locale) : [],
    sections.products.visible ? getFeaturedProducts(3, locale) : [],
    sections.testimonials.visible ? getPublishedTestimonials(3, locale) : [],
  ]);

  // Sample quotes are filtered out before they reach the section: a homepage
  // built from invented reviews is worse than a homepage without reviews
  // (R-18, R-38). The demo dataset labels every row with a DEMO prefix, so real
  // content passes through and demo content does not.
  const realTestimonials = testimonials.filter(
    (row) => !row.customer_name.trim().toUpperCase().startsWith("DEMO"),
  );

  return (
    <>
      {sections.works.visible && <SelectedWorks projects={projects} />}
      {sections.servicesOverview.visible && <ServicesOverview services={services} />}
      {sections.studio.visible && <StudioIntro />}
      {sections.products.visible && <ProductsPreview products={products} />}
      {sections.why.visible && <WhyWorkWithUs />}
      {sections.testimonials.visible && <Testimonials testimonials={realTestimonials} />}
      {sections.cta.visible && <HomeCta />}
    </>
  );
}
