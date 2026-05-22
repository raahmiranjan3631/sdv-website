import fs from "fs";
import path from "path";
import FeaturedGallery from "@/components/FeaturedGallery";
import DynamicGallery from "@/components/DynamicGallery";

// This is a Server Component. It will read the files at request time (in dev)
// or build time (in production).
export default async function PortfolioPage() {
  const portfolioDir = path.join(process.cwd(), "public", "images", "portfolio");
  
  let images: { id: number; src: string; alt: string }[] = [];

  try {
    // Read the directory
    if (fs.existsSync(portfolioDir)) {
      const files = fs.readdirSync(portfolioDir);
      
      // Filter for image files
      const imageFiles = files.filter(file => 
        file.toLowerCase().endsWith('.jpg') || 
        file.toLowerCase().endsWith('.jpeg') || 
        file.toLowerCase().endsWith('.png') || 
        file.toLowerCase().endsWith('.webp')
      );

      images = imageFiles.map((file, index) => ({
        id: index + 1,
        src: `/images/portfolio/${file}`,
        alt: file.split('.')[0].replace(/-/g, ' '), 
      }));
    }
  } catch (error) {
    console.error("Error reading portfolio directory:", error);
  }

  // If the folder is empty (only has README.txt), fallback to the original FeaturedGallery component 
  if (images.length === 0) {
    return (
      <div className="relative z-[2] pt-24 text-center min-h-screen">
         <FeaturedGallery showButton={false} />
         <p className="text-luxury-muted pb-24">
            Upload images to the <code>public/images/portfolio</code> folder to see them auto-arrange here!
         </p>
      </div>
    );
  }

  return (
    <div className="relative z-[2] pt-24 min-h-screen">
      <DynamicGallery images={images} />
    </div>
  );
}
