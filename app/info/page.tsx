import { ArrowUpRight, Loader2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageWrapper from "@/components/page-wrapper";
import { RandomizedTextEffect } from "@/components/ui/randomized-text-effect";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Info",
  description:
    "Learn more about Kaleem Bhatti, the designer and full stack developer behind Raabta AI and KALEEM & CO.",
  alternates: {
    canonical: "/info",
  },
  openGraph: {
    url: "/info",
    title: `Info | ${siteConfig.name}`,
    description:
      "Background and developer profile for Kaleem Bhatti, the developer behind Raabta AI.",
  },
};

export default function InfoPage() {
  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-176px)] flex flex-col md:flex-row gap-8 md:gap-16 py-16">
        {/* Left Column - Project Info */}
        <div className="flex flex-col justify-between md:w-5/12 md:sticky md:top-20 md:self-start md:py-8 gap-8">
          <RandomizedTextEffect
            as="p"
            content={`INFO`}
            className="text-5xl leading-tight break-all"
          />

          <RandomizedTextEffect
            as="p"
            content={`
            I'm Kaleem Bhatti, a designer and full stack developer in
            Pakistan. I build web products with Next.js and TypeScript, from
            the first sketch to the live site. <br />
            <br />
            My main project is Raabta AI, which answers customers on WhatsApp
            for Pakistani businesses. I designed and built it end to end, and
            it's now open to everyone. <br />
            <br />
            I also run KALEEM & CO, a one-person product studio that builds web
            products for other people.
            `}
          />

          <div className="flex flex-wrap gap-x-8">
            <Link
              href="/projects/raabta"
              className="inline-flex min-h-11 items-center gap-1 hover:underline"
            >
              ABOUT RAABTA AI
            </Link>
            <Link
              href="https://www.kaleemco.com"
              target="_blank"
              className="inline-flex min-h-11 items-center gap-1 hover:underline"
            >
              KALEEMCO.COM <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>

        {/* Right Column - Scrollable Project Gallery */}
        <div className="flex-1">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={
                "https://1nc21dil75.ufs.sh/f/0j4J6npV5BC4u75eGyZ1HBgUXKJ7sYjwhMO0G4qWIVZ3z6ET"
              }
              alt={"Profile Picture"}
              fill
              sizes="(max-width: 768px) 66vw, 33vw"
              className={`object-cover transition-all duration-500 origin-bottom`}
            />
            <div className="absolute inset-0 flex items-center justify-center -z-10 bg-foreground/15 dark:bg-foreground/10">
              <Loader2 className="size-4 animate-spin" />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
