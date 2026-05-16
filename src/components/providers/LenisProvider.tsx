"use client";

import { ReactLenis } from 'lenis/react';
import { ReactNode } from 'react';

export default function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.04, duration: 1.8, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
