"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@/components/ui/carousel";

const projects = [
  {
    image:
      "https://1nc21dil75.ufs.sh/f/0j4J6npV5BC4cDwxDC5uHvsqYGMgWbSA6kaReXUyl5p8VQB9",
    href: "/projects/uploadthingui",
    name: "UPLOADTHING UI",
    description: "Open source upload components",
    year: "2025",
  },
  {
    image:
      "https://1nc21dil75.ufs.sh/f/0j4J6npV5BC42hUG06AaIkQh1tS3WsYjKoi8C4TzNuqm92Pr",
    href: "/projects/shopnextify",
    name: "SHOPNEXTIFY",
    description: "Ecommerce template",
    year: "2026",
  },
];

// Raabta AI is [01] in the featured section above.
const FIRST_PROJECT_NUMBER = 2;

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <Carousel
      opts={{
        align: "start",
        slidesToScroll: "auto",
      }}
      className="w-full select-none"
    >
      <CarouselContent className="-ml-3 md:-ml-4">
        {projects.map((project, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;
          const shouldDim = isAnyHovered && !isHovered;

          return (
            <CarouselItem
              key={`project-${index}-${project.image}`}
              className="basis-[90%] pl-3 md:basis-1/2 md:pl-4"
            >
              <div
                className={`group relative flex h-full flex-col transition-all max-md:overflow-hidden max-md:rounded-sm max-md:border max-md:border-border/70 max-md:bg-foreground/5 md:gap-1 duration-500 ease-out ${
                  shouldDim ? "blur-sm opacity-50" : "blur-0 opacity-100"
                } ${isHovered ? "z-10" : ""}`}
              >
                <Link
                  href={project.href}
                  className="relative overflow-hidden bg-foreground/15 dark:bg-foreground/10 aspect-video max-md:border-b md:rounded-sm"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} project preview`}
                    fill
                    sizes="(max-width: 768px) 90vw, 50vw"
                    className={`object-cover transition-all duration-500 origin-bottom ${
                      isHovered ? "shadow-md shadow-white/20" : "shadow-none"
                    } ${shouldDim ? "scale-y-[0.85]" : "scale-y-100"}`}
                  />
                  <div className="absolute h-full w-full flex items-center justify-center -z-10">
                    <Loader2 className="size-4 animate-spin" />
                  </div>
                </Link>
                <div className="flex items-center justify-between max-md:px-4 max-md:pt-4">
                  <p
                    className={`transition-opacity duration-500 ${shouldDim ? "opacity-40" : "opacity-100"}`}
                  >
                    [{String(index + FIRST_PROJECT_NUMBER).padStart(2, "0")}]{" "}
                    {project.name}
                  </p>

                  <div className="hidden md:block opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                    <Link
                      href={project.href}
                      className={buttonVariants({
                        variant: "link",
                      })}
                    >
                      VIEW PROJECT <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
                <p className="text-muted-foreground max-md:px-4 max-md:pt-1 max-md:pb-4">
                  {project.description}, {project.year}
                </p>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselControls total={projects.length} className="md:hidden" />
    </Carousel>
  );
}
