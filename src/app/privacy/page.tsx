"use client";

export default function PrivacyPolicy() {
  return (
    <div className="relative min-h-screen">
      {/* Background Layer: Clean Architectural White */}
      <div className="fixed inset-0 z-0 bg-white" />

      {/* Content Layer */}
      <div className="relative z-[2] pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto text-luxury-black">
        <h1 className="text-4xl md:text-6xl font-light tracking-tighter mb-12">
          Privacy <span className="italic text-luxury-black/40">Policy</span>
        </h1>

        <div className="space-y-12 font-light leading-relaxed">
          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Introduction</h2>
            <p className="text-luxury-black/70">
              At Sonu Digital Vision, we respect your privacy and are committed to protecting the personal data of our clients. This policy explains how we collect, use, and safeguard your information when you visit our website or book our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Information We Collect</h2>
            <p className="text-luxury-black/70 mb-4">
              We may collect the following information to provide you with a personalized experience:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-luxury-black/70">
              <li>Name and contact details (email, phone number, address).</li>
              <li>Event details (wedding dates, locations, schedules).</li>
              <li>Visual content captured during our sessions (photos and videos).</li>
              <li>Communication history regarding your inquiries and bookings.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">How We Use Your Data</h2>
            <p className="text-luxury-black/70 mb-4">
              Your information is used solely for the following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-luxury-black/70">
              <li>To fulfill our contractual obligations (capturing and delivering your media).</li>
              <li>To communicate with you regarding your event and follow-ups.</li>
              <li>With your explicit consent, to feature our work on our portfolio or social media.</li>
              <li>To improve our services and website user experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Image Rights & Usage</h2>
            <p className="text-luxury-black/70">
              As a creative studio, we take pride in our work. We may use selected images/videos for self-promotion on our website and social media unless you explicitly request otherwise in writing prior to the session. We never sell your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium mb-4 uppercase tracking-widest text-xs">Data Security</h2>
            <p className="text-luxury-black/70">
              We implement industry-standard security measures to protect your data. Your heirloom media is stored on secure, encrypted servers and backed up to ensure its safety for years to come.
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
