import fs from "fs";
import path from "path";
import VideoShowcase from "@/components/VideoShowcase";
import CTA from "@/components/CTA";
import { siteConfig } from "@/config/site-content";

export default function VideoShowcasePage() {
  // Server-side: auto-scan the /public/videos/ folder for local video files
  const videosDir = path.join(process.cwd(), "public", "videos");
  let localVideos: { src: string; name: string }[] = [];

  try {
    if (fs.existsSync(videosDir)) {
      const files = fs.readdirSync(videosDir);
      localVideos = files
        .filter((file) => /\.(mp4|webm|mov|avi|mkv)$/i.test(file))
        .map((file) => ({
          src: `/videos/${file}`,
          name: file,
        }));
    }
  } catch (e) {
    console.error("Error reading videos directory:", e);
  }

  return (
    <div className="relative z-[2] pt-24">
      <VideoShowcase localVideos={localVideos} youtubeVideos={siteConfig.videos.youtubeVideos} />
      <CTA />
    </div>
  );
}
