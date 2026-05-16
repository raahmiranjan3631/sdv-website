"use client";

export default function TermsOfService() {
  return (
    <div className="relative min-h-screen">
      {/* Background Layer: Clean Architectural White */}
      <div className="fixed inset-0 z-0 bg-white" />

      {/* Content Layer */}
      <div className="relative z-[2] pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto text-luxury-black">
        <h1 className="text-4xl md:text-6xl font-light tracking-tighter mb-12">
          Terms of <span className="italic text-luxury-black/40">Service</span>
        </h1>

        <div className="space-y-12 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Agreement</h2>
            <p className="text-luxury-black/70">
              By accessing the Sonu Digital Vision website and booking our services, you agree to be bound by the following terms and conditions. These terms ensure a professional and transparent relationship between the studio and our valued clients.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Bookings & Deposits</h2>
            <p className="text-luxury-black/70 mb-4">
              A non-refundable booking fee (deposit) is required to secure your event date. No date is confirmed until this fee is received. The remaining balance is due strictly 14 days prior to the event date unless otherwise agreed upon in writing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Artistic Style</h2>
            <p className="text-luxury-black/70">
              Clients acknowledge that they are familiar with Sonu Digital Vision&apos;s cinematic and editorial style. The studio maintains complete creative control over the editing and post-processing of images and films. Re-editing of final delivered products is subject to additional fees.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Intellectual Property</h2>
            <p className="text-luxury-black/70">
              Sonu Digital Vision retains the copyright to all visual content produced. Clients are granted a personal, non-commercial license to use, print, and share their media. Any commercial use or sale of the content to third parties requires explicit written permission from the studio.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Cancellations & Rescheduling</h2>
            <p className="text-luxury-black/70">
              Cancellations made less than 30 days before the event will result in the forfeiture of the total amount paid. Rescheduling is subject to studio availability and may incur a rescheduling fee.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Liability</h2>
            <p className="text-luxury-black/70">
              In the unlikely event of equipment failure, injury, or illness, Sonu Digital Vision&apos;s liability is limited to the refund of all monies paid by the client. We will make every effort to find a suitable replacement professional of equal caliber.
            </p>
          </section>

          <section className="pt-12 border-t border-black/10">
            <p className="text-xs tracking-widest uppercase text-luxury-black/40">
              Last Updated: May 2024
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
