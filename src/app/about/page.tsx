import About from "@/components/About";
import Process from "@/components/Process";
import CTA from "@/components/CTA";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      {/* Background Layer (Behind Particles) */}
      <div className="fixed inset-0 bg-luxury-white z-0" />
      
      {/* Content Layer (Above Particles) */}
      <div className="relative z-[2] pt-24">
        <About />
        <Process theme="light" />
        <CTA theme="light" />
      </div>
    </div>
  );
}
