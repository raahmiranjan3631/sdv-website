"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Film } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

type VideoItem = {
  src: string;
  name: string;
};

type YouTubeItem = {
  id: string;
  title: string;
};

interface VideoShowcaseProps {
  localVideos: VideoItem[];
  youtubeVideos: YouTubeItem[];
}

export default function VideoShowcase({ localVideos, youtubeVideos }: VideoShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeVideo, setActiveVideo] = useState<{ type: "local" | "youtube"; src: string; title: string } | null>(null);

  const getYouTubeID = (url: string) => {
    if (!url.includes('http')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : url;
  };

  const totalItems = localVideos.length + youtubeVideos.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });

    return () => clearTimeout(timer);
  }, [localVideos, youtubeVideos]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeVideo]);

  let cardIndex = 0;

  return (
    <section ref={sectionRef} className="relative z-[2] py-24 md:py-32 px-4 md:px-8 text-luxury-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-sm tracking-[0.3em] uppercase text-luxury-muted mb-4 font-semibold">Cinematic Work</h2>
          <p className="text-4xl md:text-5xl font-light tracking-tighter">
            {siteConfig.videos.title} <span className="italic text-luxury-muted">{siteConfig.videos.italicWord}</span>
          </p>
          <p className="text-luxury-muted max-w-2xl mx-auto mt-6 font-light leading-relaxed">
            {siteConfig.videos.description}
          </p>
        </div>

        {/* YouTube Videos Section */}
        {youtubeVideos.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Film size={18} className="text-luxury-muted" />
              <h3 className="text-xs tracking-[0.3em] uppercase text-luxury-muted font-semibold">Featured Films</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {youtubeVideos.map((video, i) => {
                const idx = cardIndex++;
                const videoId = getYouTubeID(video.id);
                return (
                  <div
                    key={`yt-${i}`}
                    ref={(el) => { cardsRef.current[idx] = el; }}
                    onClick={() => setActiveVideo({ type: "youtube", src: videoId, title: video.title })}
                    className="group cursor-pointer relative rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
                  >
                    {/* YouTube Thumbnail */}
                    <div className="relative aspect-video">
                      <img
                        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                          <Play size={24} fill="white" className="text-white ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="p-4 bg-[#0a0a0a]">
                      <p className="text-sm font-light tracking-wide">{video.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Local Videos Section */}
        {localVideos.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Play size={18} className="text-luxury-muted" />
              <h3 className="text-xs tracking-[0.3em] uppercase text-luxury-muted font-semibold">Studio Reels</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {localVideos.map((video, i) => {
                const idx = cardIndex++;
                return (
                  <div
                    key={`local-${i}`}
                    ref={(el) => { cardsRef.current[idx] = el; }}
                    onClick={() => setActiveVideo({ type: "local", src: video.src, title: video.name })}
                    className="group cursor-pointer relative rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
                  >
                    <div className="relative aspect-video bg-[#0a0a0a]">
                      <video
                        src={video.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                        onMouseLeave={(e) => { const v = e.target as HTMLVideoElement; v.pause(); v.currentTime = 0; }}
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 pointer-events-none" />
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                          <Play size={24} fill="white" className="text-white ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Name */}
                    <div className="p-4 bg-[#0a0a0a]">
                      <p className="text-sm font-light tracking-wide capitalize">
                        {video.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {totalItems === 0 && (
          <div className="flex flex-col items-center justify-center text-center py-32 border border-dashed border-white/10 rounded-lg">
            <Film size={48} className="text-luxury-muted mb-6" />
            <p className="text-luxury-muted font-light italic mb-2 text-lg">Your showcase is being prepared...</p>
            <p className="text-xs tracking-widest uppercase text-luxury-white/40 max-w-md">
              Drop video files into <strong>/public/videos/</strong> and add YouTube IDs to <strong>src/config/site-content.ts</strong>
            </p>
          </div>
        )}

      </div>

      {/* Video Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {activeVideo.type === "youtube" ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.src}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                  className="w-full h-full"
                  title={activeVideo.title}
                />
              ) : (
                <video
                  src={activeVideo.src}
                  controls
                  autoPlay
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </motion.div>

            {/* Close hint */}
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 text-xs tracking-widest uppercase text-luxury-white/60 hover:text-luxury-white transition-colors"
            >
              Press ESC or click to close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
