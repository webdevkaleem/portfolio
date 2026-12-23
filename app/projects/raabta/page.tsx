import { ArrowUpRight, Loader2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageWrapper from "@/components/page-wrapper";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@/components/ui/carousel";
import { RandomizedTextEffect } from "@/components/ui/randomized-text-effect";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Raabta AI Project",
  description:
    "Raabta AI answers a business's customers on WhatsApp in Roman Urdu and English. Designed and built by Kaleem Bhatti, and open to everyone.",
  alternates: {
    canonical: "/projects/raabta",
  },
  openGraph: {
    url: "/projects/raabta",
    title: `Raabta AI | ${siteConfig.name}`,
    description:
      "Case study and gallery for Raabta AI, a WhatsApp assistant for Pakistani businesses by Kaleem Bhatti.",
  },
};

const details = [
  { label: "YEAR", value: "2026" },
  { label: "STATUS", value: "LIVE, OPEN TO EVERYONE" },
  { label: "SERVICES", value: "DESIGN | DEVELOPMENT" },
];

const links = [
  {
    label: "LIVE SITE",
    value: "RAABTAAI.COM",
    href: "https://www.raabtaai.com",
  },
  {
    label: "STUDIO",
    value: "KALEEM & CO",
    href: "https://www.kaleemco.com",
  },
];

const stack = [
  "NEXT.JS",
  "TYPESCRIPT",
  "CONVEX",
  "CLERK",
  "AI SDK",
  "WHATSAPP CLOUD API",
  "POLAR",
];

const gallery = [
  {
    src: "/projects/raabta/site.webp",
    alt: "Raabta AI home page with a sample WhatsApp chat that ends in a captured order",
    title: "THE CHAT",
    caption:
      "A customer asks for a price in Roman Urdu, gives an address, and the order is saved. Nobody at the shop had to type a reply.",
  },
  {
    src: "/projects/raabta/dashboard.webp",
    alt: "Raabta AI dashboard home page with messages by the hour and orders that need attention",
    title: "THE DAY",
    caption:
      "The dashboard opens on what needs a person first, then what's ready to pack.",
  },
  {
    src: "/projects/raabta/orders.webp",
    alt: "Raabta AI orders list with WooCommerce, WhatsApp, manual and imported orders",
    title: "ORDERS",
    caption:
      "WhatsApp, WooCommerce, CSV uploads and orders added by hand all land in one list. Cash on delivery customers are asked to confirm on WhatsApp, and WooCommerce stays in sync both ways.",
  },
  {
    src: "/projects/raabta/analytics.webp",
    alt: "Raabta AI analytics page showing the path from first message to delivered order",
    title: "ANALYTICS",
    caption:
      "One chart follows customers from their first message to a delivered order, so it's easy to see where they drop off.",
  },
  {
    src: "/projects/raabta/automations.webp",
    alt: "Raabta AI automations page with follow-ups and appointment reminders on a timeline",
    title: "FOLLOW-UPS",
    caption:
      "Follow-ups and appointment reminders sit on a timeline, with the exact message each customer will get.",
  },
];

const rowClassName =
  "flex flex-wrap flex-col lg:flex-row justify-between lg:gap-8 gap-1";

export default function RaabtaPage() {
  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-176px)] flex flex-col md:flex-row gap-8 md:gap-16 py-16">
        {/* Left Column - Project Info */}
        <div className="flex flex-col justify-between md:w-4/12 md:sticky md:top-20 md:self-start md:py-8">
          <RandomizedTextEffect
            as="h1"
            content="RAABTA AI"
            className="text-5xl leading-tight"
          />

          <div className="flex flex-col gap-8 py-8">
            {details.map(({ label, value }) => (
              <div key={label} className={rowClassName}>
                <RandomizedTextEffect
                  as="h2"
                  content={label}
                  className="text-muted-foreground shrink-0"
                />
                <RandomizedTextEffect as="p" content={value} />
              </div>
            ))}

            {links.map(({ label, value, href }) => (
              <div key={label} className={rowClassName}>
                <RandomizedTextEffect
                  as="h2"
                  content={label}
                  className="text-muted-foreground shrink-0"
                />
                <Link
                  href={href}
                  target="_blank"
                  className="flex items-center gap-1 hover:underline"
                >
                  <RandomizedTextEffect as="p" content={value} />
                  <ArrowUpRight className="size-3" />
                </Link>
              </div>
            ))}

            <div className="flex flex-col gap-2">
              <RandomizedTextEffect
                as="h2"
                content="STACK"
                className="text-muted-foreground"
              />
              <ul className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="border border-border/70 px-2 py-1 text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-1">
              <RandomizedTextEffect
                as="h2"
                content="More Information"
                className="text-muted-foreground"
              />
              <RandomizedTextEffect
                as="p"
                content="Raabta AI answers a business's customers on WhatsApp, in Roman Urdu and English. It works from the business's own price list and documents, takes orders and bookings, and hands the chat to a person when it isn't sure. <br /><br /> I designed and built it end to end. It's out of beta now, so any business can sign up."
              />
            </div>
          </div>
        </div>

        {/* Right Column - Scrollable Project Gallery */}
        <div className="flex-1 min-w-0 md:pr-2">
          {/* Mobile: carousel */}
          <Carousel className="md:hidden w-full">
            <CarouselContent className="-ml-3">
              {gallery.map((item, idx) => (
                <CarouselItem key={item.src} className="basis-[90%] pl-3">
                  <GalleryFigure {...item} sizes="90vw" priority={idx === 0} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselControls total={gallery.length} />
          </Carousel>

          {/* Desktop: stacked full-width images */}
          <div className="hidden md:grid grid-cols-1 gap-12">
            {gallery.map((item, idx) => (
              <GalleryFigure
                key={item.src}
                {...item}
                sizes="60vw"
                priority={idx === 0}
              />
            ))}
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            The names, orders and numbers in these screens are sample data.
          </p>
        </div>
      </div>
    </PageWrapper>
  );
}

function GalleryFigure({
  src,
  alt,
  title,
  caption,
  sizes,
  priority,
}: (typeof gallery)[number] & { sizes: string; priority: boolean }) {
  return (
    <figure className="flex h-full flex-col max-md:overflow-hidden max-md:rounded-sm max-md:border max-md:border-border/70 max-md:bg-foreground/5 md:gap-3">
      <div className="relative aspect-video overflow-hidden border-border/60 max-md:border-b md:rounded-sm md:border">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
        />
        <div className="absolute bg-foreground/15 dark:bg-foreground/10 h-full w-full flex items-center justify-center -z-10">
          <Loader2 className="size-4 animate-spin" />
        </div>
      </div>
      <figcaption className="flex flex-col gap-1 leading-relaxed max-md:gap-2 max-md:p-4 lg:grid lg:grid-cols-4 lg:gap-4">
        <span>{title}</span>
        <span className="text-muted-foreground lg:col-span-3">{caption}</span>
      </figcaption>
    </figure>
  );
}
