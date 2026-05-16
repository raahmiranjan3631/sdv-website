import Testimonials from "@/components/Testimonials";
import GoogleReviews from "@/components/GoogleReviews";
import CTA from "@/components/CTA";

export default function TestimonialsPage() {
  return (
    <div className="relative z-[2] pt-24 text-luxury-white">
      <Testimonials />
      <div className="border-t border-white/10">
        <GoogleReviews />
      </div>
      <CTA />
    </div>
  );
}
