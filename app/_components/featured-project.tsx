import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RandomizedTextEffect } from "@/components/ui/randomized-text-effect";

export default function FeaturedProject() {
  return (
    <section
      aria-labelledby="featured-project"
      className="grid border border-border/70 bg-foreground/5 lg:grid-cols-12"
    >
      <Link
        href="/projects/raabta"
        aria-label="View the Raabta AI project"
        className="group relative isolate block aspect-video overflow-hidden lg:order-last lg:col-span-7"
      >
        <Image
          src="/projects/raabta/site.webp"
          alt="Raabta AI home page with a sample WhatsApp chat that ends in a captured order"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover object-left-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-foreground/15 dark:bg-foreground/10">
          <Loader2 className="size-4 animate-spin" />
        </div>
      </Link>

      <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:col-span-5">
        <div className="flex items-center justify-between gap-4">
          <p>[01]</p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
            LIVE, 2026
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <RandomizedTextEffect
            as="h2"
            id="featured-project"
            content="RAABTA AI"
            className="text-3xl"
          />
          <p className="leading-relaxed text-muted-foreground">
            A WhatsApp assistant for Pakistani businesses. It answers customers
            in Roman Urdu and English, and takes their orders and bookings. Out
            of beta and open to everyone.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6">
          <Link
            href="/projects/raabta"
            className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
          >
            VIEW PROJECT <ArrowRight className="size-3" />
          </Link>
          <Link
            href="https://www.raabtaai.com"
            target="_blank"
            className="inline-flex min-h-11 items-center gap-2 text-muted-foreground underline-offset-4 hover:underline"
          >
            RAABTAAI.COM <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
