/**
 * SONU DIGITAL VISION - SITE CONTENT CONFIGURATION
 * 
 * This is your "Command Center". 
 * You can change almost all the text and links on your website from here.
 * 
 * RULES:
 * 1. Always keep the text inside quotes: "Like This"
 * 2. Don't remove the commas at the end of lines.
 * 3. Use &apos; for single quotes (e.g., Let&apos;s instead of Let's) to avoid code errors.
 */

export const siteConfig = {
  // --- BRANDING ---
  brand: {
    name: "Sonu Digital",
    suffix: " Vision",
    fullName: "Sonu Digital Vision",
    tagline: "Crafting stories that cherished for life",
    description: "Your all-in-one cinematic photography and videography studio. Capturing every cherished moment with trusted, creative professionals.",
  },

  // --- CONTACT INFORMATION ---
  contact: {
    email: "sdvision656@gmail.com",
    phones: [
      { label: "Primary", number: "+91 8984655149", link: "tel:+918984655149" },
      { label: "Secondary", number: "+91 9861655149", link: "tel:+919861655149" },
    ],
    address: {
      line1: "D-Block, Market Road",
      line2: "Sector-8, Rourkela",
      city: "Odisha",
      country: "India",
      googleMapsLink: "https://maps.google.com/maps?q=22.2499796,84.841335&t=&z=17&ie=UTF8&iwloc=&output=embed",
    },
  },

  // --- SOCIAL MEDIA LINKS ---
  socials: {
    instagram: "https://www.instagram.com/sonu_digital_vision/",
    facebook: "https://www.facebook.com/SDvisionstudio/",
    youtube: "https://www.youtube.com/@sonudigitalvision65",
    whatsapp: "https://wa.me/+918984655149",
  },

  // --- HOME PAGE CONTENT ---
  home: {
    hero: {
      title: "Crafting stories",
      italicWord: "that cherished for life",
      subtitle: "Crafting heirloom visuals for weddings, newborns, and your most celebrated moments.",
      videoPath: "", // Cleared so your slideshow can show!
      imagePath: "", // If no video, this single image is used
      images: ["/images/portfolio/Z5A_9309.jpg",
        "/images/portfolio/Z6A_2379.jpg",
        "/images/portfolio/Z6B_1329.jpg"
      ], // If no video or imagePath, these cycle as a slideshow
    },

    portfolio: {
      title: "Selected",
      italicWord: "Works",
      description: "A curated collection of our most evocative stories. Each frame thoughtfully composed to preserve the emotion of your day.",
      items: [
        {
          id: 1,
          images: [
            "/images/portfolio/Z5A_9309.jpg",
            "/images/portfolio/Z6A_2379.jpg",
            "/images/portfolio/Z6B_1329.jpg"
          ],
          alt: "The Wedding Shots",
          colSpan: "col-span-12 md:col-span-8",
          height: "md:h-[80vh]",
          isCarousel: true
        },
        {
          id: 2,
          src: "/images/portfolio/DSC_4646.jpg",
          alt: "pre-Weddings",
          colSpan: "col-span-12 md:col-span-4",
          height: "md:h-[80vh]",
        },
        {
          id: 3,
          src: "/images/portfolio/Z5B_4208.jpg",
          alt: "Editorial Portraits",
          colSpan: "col-span-12 md:col-span-4",
          height: "md:h-[70vh]",
        },
        {
          id: 4,
          images: [
            "/images/portfolio/Z5B_4187.jpg",
            "/images/portfolio/Z6A_0296.jpg",
            "/images/portfolio/Z6A_0442.jpg"
          ],
          alt: "The Wedding moments",
          colSpan: "col-span-12 md:col-span-8",
          height: "md:h-[70vh]",
          isCarousel: true
        },
      ]
    },

    process: {
      title: "Our",
      italicWord: "Process",
      steps: [
        { num: "01", title: "Discovery", desc: "An initial consultation to understand your vision, aesthetic preferences, and the unique dynamics of your celebration." },
        { num: "02", title: "Planning", desc: "Collaborating with your planners to build a seamless timeline that ensures unhurried, natural moments." },
        { num: "03", title: "Shooting", desc: "Unobtrusive editorial coverage on your wedding day, directing gently only when necessary for perfect composition." },
        { num: "04", title: "Editing", desc: "Meticulous color grading and retouching, bringing our signature cinematic aesthetic to your visual narrative." },
        { num: "05", title: "Delivery", desc: "Presenting your heirloom gallery and films, crafted to be relived for generations to come." },
      ],
    },

    portfolioPage: {
      title: "The Visual",
      italicWord: "Legacy",
      description: "An uncurated look at our recent captures, automatically arranged to showcase the breadth of our storytelling.",
    },

    cta: {
      title: "Let's Create Something",
      italicWord: "Unforgettable",
      buttonText: "Inquire Availability",
    },
  },

  // --- ABOUT PAGE CONTENT ---
  about: {
    title: "The Art of",
    italicWord: "Storytelling",
    label: "The Studio",
    storyTitle: "Our Story",
    storyDescription: "Founded with a passion for preserving life's most fleeting moments, Sonu Digital Vision has grown into a premier destination for cinematic wedding photography and soulful videography. We don't just take pictures; we capture the atmosphere, the unspoken glances, and the raw emotions that make your story unique.",
    approachTitle: "Our Approach",
    approachDescription: "We blend an editorial eye with a documentary heart. Our goal is to be unobtrusive yet present, ensuring we catch the natural flow of your day while gently guiding you to look your absolute best in the light.",
  },

  // --- SERVICES CONTENT ---
  services: {
    title: "Creative",
    italicWord: "Offerings",
    description: "From intimate elopements to grand multi-day celebrations, we provide bespoke visual storytelling tailored to your legacy.",
    items: [
      {
        slug: "wedding",
        title: "Wedding Shoot",
        description: "Cinematic, editorial-style coverage documenting the authentic emotion and refined details of your entire celebration.",
        extendedDescription: "Your wedding day is a masterpiece waiting to be captured. We blend into the background to catch every fleeting glance, joyful tear, and grand celebration, delivering a stunning, editorial-quality album that tells your unique love story.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
      },
      {
        slug: "pre-post-wedding",
        title: "Pre & Post-Wedding",
        description: "Stylized portrait sessions focusing on your intimate connection before the main event, and relaxed cinematic sessions after the wedding madness.",
        extendedDescription: "Celebrate the anticipation and the joyful aftermath. Our pre-wedding shoots are designed to capture the raw, intimate connection between you and your partner, while post-wedding sessions offer a relaxed, cinematic experience in stunning destination locations.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      },
      {
        slug: "engagement",
        title: "Engagement Shoot",
        description: "Capture the raw emotion of the exact moment you say yes with our unobtrusive and natural approach.",
        extendedDescription: "The moment you say &apos;yes&apos; is a memory you&apos;ll want to relive forever. With an unobtrusive approach, we capture the surprise, the emotion, and the profound joy of your engagement in its purest, most natural form.",
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=2070&auto=format&fit=crop",
      },
      {
        slug: "events",
        title: "Events & Functions",
        description: "Comprehensive coverage for multi-day celebrations, corporate events, and grand functions.",
        extendedDescription: "From grand multi-day celebrations to high-profile corporate events, our team provides comprehensive, cinematic coverage. We ensure that every important detail and vibrant moment is preserved with the highest professional standard.",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop",
      },
      {
        slug: "maternity-newborn",
        title: "Maternity & Newborn",
        description: "Elegant, timeless photography celebrating the beautiful journey into motherhood and capturing the fleeting moments of your baby&apos;s earliest days.",
        extendedDescription: "Motherhood is a profound journey. We create elegant, timeless portraits that celebrate your glowing anticipation, followed by delicate, heartwarming sessions that freeze the beautiful, fleeting moments of your newborn&apos;s earliest days.",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=2070&auto=format&fit=crop",
      },
      {
        slug: "family",
        title: "Family & Birthday",
        description: "Joyful, candid sessions designed to freeze time on your family&apos;s most cherished milestones.",
        extendedDescription: "Family milestones are the chapters of your life story. We focus on joyful, candid photography that captures genuine laughter and connection, creating beautiful heirlooms for you to pass down through generations.",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
      },
    ],
  },

  // --- TESTIMONIALS CONTENT ---
  testimonials: {
    title: "Client",
    italicWord: "Kindness",
    items: [
      {
        quote: "They didn&apos;t just take pictures; they captured the very soul of our wedding day. Every image feels like a masterpiece from a high-end editorial magazine.",
        author: "Elena & James",
        location: "Amalfi Coast",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
      },
      {
        quote: "The way they use light and shadow is purely cinematic. Looking at our album is like reliving the most beautiful movie we&apos;ve ever starred in.",
        author: "Sarah & Michael",
        location: "New York City",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      },
      {
        quote: "Utterly professional, unobtrusive, and brilliantly talented. The final film exceeded every expectation we had for a wedding video.",
        author: "Isabella & Thomas",
        location: "Paris",
        image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop",
      },
    ],
  },

  // --- VIDEOS CONTENT ---
  videos: {
    title: "Cinematic",
    italicWord: "Films",
    description: "Experience the rhythm, the sound, and the motion of your story through our dedicated cinematography showcase.",
    youtubeVideos: [
      { id: "eIfStxIqVmU", title: "Soumyashree's Haldi", startTime: 40 },
      { id: "i1OuytObI4s", title: "Preeti & Abir Pre-wedding", startTime: 60 },
      { id: "OFPQBgN-axU", title: "Rajesh's Wedding Look", startTime: 45 },
      { id: "CJYeffppn1k", title: "Jagannath's Wedding Highlights", startTime: 20 },
      { id: "Y6Z6PvEKwRg", title: "Arpita's Wedding Look", startTime: 10 },
    ],
  },

  // --- FOOTER CONTENT ---
  footer: {
    exploreLinks: [
      { name: "Portfolio", href: "/portfolio" },
      { name: "Videos Showcase", href: "/videoshowcase" },
      { name: "About Us", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Testimonials", href: "/testimonials" },
    ],
  },
};
