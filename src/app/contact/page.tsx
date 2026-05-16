"use client";

import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/config/site-content";

export default function ContactPage() {
  return (
    <div className="relative z-[2] pt-32 pb-24 px-4 md:px-8 text-luxury-white min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info & Map */}
        <div className="flex flex-col h-full">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-light tracking-tighter mb-6">
              Let&apos;s <span className="italic text-luxury-muted">Connect</span>
            </h1>
            <p className="text-luxury-muted font-light leading-relaxed max-w-md">
              Whether it&apos;s a grand wedding or a delicate newborn shoot, we&apos;re here to capture your story. Reach out to schedule a consultation.
            </p>
          </div>

          <div className="space-y-8 mb-12 flex-grow">
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxury-muted mb-2 font-semibold">Email</h3>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-xl font-light hover:text-luxury-muted transition-colors">
                {siteConfig.contact.email}
              </a>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxury-muted mb-2 font-semibold">Phone</h3>
              {siteConfig.contact.phones.map((phone, i) => (
                <a key={i} href={phone.link} className="text-xl font-light hover:text-luxury-muted transition-colors block mt-2 first:mt-0">
                  {phone.number}
                </a>
              ))}
            </div>
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxury-muted mb-2 font-semibold">Location</h3>
              <p className="text-xl font-light">
                {siteConfig.contact.address.line1}<br />{siteConfig.contact.address.line2}<br />{siteConfig.contact.address.city}, {siteConfig.contact.address.country}
              </p>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-luxury-muted mb-4 font-semibold">Follow Our Journey</h3>
              <div className="flex items-center space-x-6">
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
                <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="w-full h-64 bg-white/5 rounded-sm overflow-hidden border border-white/10">
            <iframe 
              src="https://maps.google.com/maps?q=22.2499796,84.841335&t=&z=17&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[80%] contrast-125 opacity-80"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />

      </div>
    </div>
  );
}
