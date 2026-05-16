"use client";

import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="relative z-[2] min-h-screen pt-24 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto space-y-12">
        
        {/* Hero Skeleton */}
        <div className="space-y-6">
          <Skeleton className="h-16 w-3/4 md:w-1/2" />
          <Skeleton className="h-4 w-1/2 md:w-1/4" />
        </div>

        {/* Big Feature Skeleton */}
        <Skeleton className="w-full aspect-[21/9] rounded-xl" />

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>

        {/* Text Section Skeleton */}
        <div className="py-20 space-y-8 flex flex-col items-center">
          <Skeleton className="h-10 w-64" />
          <div className="space-y-3 w-full max-w-2xl">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4 mx-auto" />
          </div>
        </div>

      </div>

      {/* Shimmer Effect Style */}
      <style jsx global>{`
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .animate-pulse {
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.03) 25%,
            rgba(255, 255, 255, 0.08) 50%,
            rgba(255, 255, 255, 0.03) 75%
          );
          background-size: 1000px 100%;
          animation: shimmer 2s infinite linear;
        }
      `}</style>
    </div>
  );
}
