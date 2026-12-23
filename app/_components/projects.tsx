"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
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
      <CarouselContent className="-ml-4">
        {projects.map((project, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;
          const shouldDim = isAnyHovered && !isHovered;

          return (
            <CarouselItem
              key={`project-${index}-${project.image}`}
              className="pl-4 basis-5/6 md:basis-1/2"
            >
              <div
                className={`group relative flex flex-col gap-1 transition-all duration-500 ease-out ${
                  shouldDim ? "blur-sm opacity-50" : "blur-0 opacity-100"
                } ${isHovered ? "z-10" : ""}`}
              >
                <Link
                  href={project.href}
                  className="relative overflow-hidden bg-foreground/15 dark:bg-foreground/10 rounded-sm aspect-video"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} project preview`}
                    fill
                    sizes="(max-width: 768px) 83vw, 50vw"
                    className={`object-cover transition-all duration-500 origin-bottom ${
                      isHovered ? "shadow-md shadow-white/20" : "shadow-none"
                    } ${shouldDim ? "scale-y-[0.85]" : "scale-y-100"}`}
                  />
                  <div className="absolute h-full w-full flex items-center justify-center -z-10">
                    <Loader2 className="size-4 animate-spin" />
                  </div>
                </Link>
                <div className="flex items-center justify-between">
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
                <p className="text-muted-foreground">
                  {project.description}, {project.year}
                </p>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className="flex items-center gap-2 mt-4 md:hidden">
        <CarouselPrevious className="static translate-y-0" />
        <CarouselNext className="static translate-y-0" />
      </div>
    </Carousel>
  );
}
