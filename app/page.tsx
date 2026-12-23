import type { Metadata } from "next";
import PageWrapper from "@/components/page-wrapper";
import { siteConfig } from "@/lib/seo";
import FeaturedProject from "./_components/featured-project";
import Hero from "./_components/hero";
import Projects from "./_components/projects";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description:
    "Portfolio of Kaleem Bhatti (webdevkaleem), the full stack developer behind Raabta AI. Selected projects, product-focused UI and Next.js work.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: siteConfig.title,
    description:
      "Portfolio of Kaleem Bhatti (webdevkaleem), the full stack developer behind Raabta AI. Selected projects, product-focused UI and Next.js work.",
  },
};

export default function Home() {
  return (
    <PageWrapper className="pb-12">
      <Hero />
      <FeaturedProject />
      <Projects />
    </PageWrapper>
  );
}
