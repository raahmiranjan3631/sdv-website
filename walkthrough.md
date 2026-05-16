# Project Walkthrough: Sonu Digital Vision

This document details the architecture and advanced features of the Sonu Digital Vision digital flagship.

---

## 1. Core Architecture: The Command Center
The entire application is driven by a central configuration pattern.
- **File**: `src/config/site-content.ts`
- **Purpose**: Decouples content from code. It manages hero backgrounds, services metadata, video links, and brand identity.

## 2. Cinematic Background System
The Hero section uses a prioritized rendering engine:
- **Prioritization**: Video > Image > Slideshow.
- **Slideshow Engine**: Uses `AnimatePresence` for seamless cross-fades.
- **Performance**: Integrated `will-change` and `translateZ(0)` to force GPU hardware acceleration, ensuring high-res photos don't cause UI lag.

## 3. Responsive Editorial Layouts
Unlike standard grids, this site uses "Content-Aware" formatting:
- **Mobile Widescreen**: Carousels are locked to a 16:9 cinematic aspect ratio.
- **Mobile Portrait**: Single editorial shots use a 2:3 portrait ratio to maximize screen usage and visual impact.
- **Desktop Masonry**: The full portfolio uses a CSS-column masonry layout to handle mixed aspect ratios without alignment gaps.

## 4. Smart Navigation
The "Liquid Glass" navigation system reacts to its environment:
- **Context Awareness**: On light pages (About/Services), the navbar uses dark text.
- **Menu Logic**: On mobile, the navbar background vanishes when the menu is open to provide a clean, distraction-free interface.
- **Lenis Smooth Scroll**: Integrated for a premium, heavy-weight scrolling feel common in luxury brand sites.

## 5. Automated Media Discovery
The site performs server-side directory scanning:
- **Automation**: Simply dropping files into `public/portfolio` or `public/services/[slug]` populates the corresponding UI components automatically.
- **Optimization**: All images use hardware-accelerated CSS to maintain 60FPS performance even with professional-grade photography.

---

**Status**: Deployment Ready.
**Performance Score**: High-Optimized (GPU Accelerated).
