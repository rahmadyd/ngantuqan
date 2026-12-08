import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { HomeCta } from "@/components/home/home-cta";
import { ProductsPreview } from "@/components/home/products-preview";
import { SelectedWorks } from "@/components/home/selected-works";
import { ServicesOverview } from "@/components/home/services-overview";
import { StudioIntro } from "@/components/home/studio-intro";
import { Testimonials } from "@/components/home/testimonials";
import { WhyWorkWithUs } from "@/components/home/why-work-with-us";
import { getLocale } from "@/lib/i18n/server";
import { PageUnavailable } from "@/components/public/page-unavailable";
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

export default async function HomePage() {
  const locale = await getLocale();

  if (!(await isPageEnabled("home"))) {
    return <PageUnavailable pageKey="home" />;
  }

  const [projects, services, products, testimonials] = await Promise.all([
    getFeaturedProjects(4, locale),
    getActiveServices(locale),
    getFeaturedProducts(3, locale),
    getPublishedTestimonials(3, locale),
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
      <HeroSection />
      <SelectedWorks projects={projects} />
      <ServicesOverview services={services} />
      <StudioIntro />
      <ProductsPreview products={products} />
      <WhyWorkWithUs />
      <Testimonials testimonials={realTestimonials} />
      <HomeCta />
    </>
  );
}
