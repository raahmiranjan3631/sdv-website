"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site-content";

type ImageType = { id: number; src: string; alt: string };

export default function DynamicGallery({ images }: { images: ImageType[] }) {
  return (
    <section className="relative z-[2] py-12 md:py-24 px-4 md:px-8">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between">
          <h2 className="text-4xl md:text-6xl font-display font-light tracking-tighter text-luxury-white">
            {siteConfig.home.portfolioPage.title} <span className="italic text-luxury-muted">{siteConfig.home.portfolioPage.italicWord}</span>
          </h2>
          <p className="mt-6 md:mt-0 max-w-sm text-sm text-luxury-muted leading-relaxed font-light">
            {siteConfig.home.portfolioPage.description}
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative group overflow-hidden bg-luxury-gray rounded-sm break-inside-avoid shadow-xl"
            >
              <div className="absolute inset-0 z-10 transition-colors duration-700 bg-luxury-black/10 group-hover:bg-transparent" />
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={1200}
                className="w-full h-auto md:grayscale md:opacity-85 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
