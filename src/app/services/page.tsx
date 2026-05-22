import fs from "fs";
import path from "path";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import { siteConfig } from "@/config/site-content";

export default function ServicesPage() {
  // Server-side logic to read image folders dynamically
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

  return (
    <div className="relative z-[2] pt-24">
      <Services servicesData={servicesWithImages} />
      <CTA />
    </div>
  );
}
