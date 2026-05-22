import fs from "fs";
import path from "path";
import Hero from "@/components/Hero";
import FeaturedGallery from "@/components/FeaturedGallery";
import HomeVideoPreview from "@/components/HomeVideoPreview";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import { siteConfig } from "@/config/site-content";

export default function Home() {
  // Server-side logic to read image folders dynamically for the services section
  const servicesWithImages = siteConfig.services.items.map((service) => {
    const folderPath = path.join(process.cwd(), "public", "images", "services", service.slug);
    let images: string[] = [];

    try {
      if (fs.existsSync(folderPath)) {
        const files = fs.readdirSync(folderPath);
        images = files
          .filter(file => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
          .map(file => `/images/services/${service.slug}/${file}`);
      }
    } catch (e) {
      console.error(`Error reading directory for ${service.slug}`, e);
    }

    return {
      ...service,
      images,
    };
  });

  // Read portfolio folder for the home page showcase
  const portfolioDir = path.join(process.cwd(), "public", "images", "portfolio");
  let homePortfolioData: any[] | undefined = undefined;

  try {
    if (fs.existsSync(portfolioDir)) {
      const files = fs.readdirSync(portfolioDir).filter(file => {
        const lower = file.toLowerCase();
        return lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.png') || lower.endsWith('.webp');
      });
      if (files.length > 0) {
        // Map the first 4 images to the home page layout pattern
        homePortfolioData = files.slice(0, 4).map((file, index) => {
          const patterns = [
            { colSpan: "col-span-12 md:col-span-8", height: "h-[56.25vw] md:h-[60vh]" },
            { colSpan: "col-span-12 md:col-span-4", height: "h-[56.25vw] md:h-[60vh]" },
            { colSpan: "col-span-12 md:col-span-4", height: "h-[56.25vw] md:h-[50vh]" },
            { colSpan: "col-span-12 md:col-span-8", height: "h-[56.25vw] md:h-[50vh]" },
          ];
          const pattern = patterns[index] || patterns[0];
          return {
            id: index + 1,
            src: `/images/portfolio/${file}`,
            alt: file.split('.')[0].replace(/-/g, ' '),
            ...pattern
          };
        });
      }
    }
  } catch (e) {
    console.error("Error reading portfolio for home page", e);
  }

  return (
    <>
      <Hero />
      <FeaturedGallery />
      <Services servicesData={servicesWithImages} />
      <HomeVideoPreview />
      <Process />
      <CTA />
    </>
  );
}
