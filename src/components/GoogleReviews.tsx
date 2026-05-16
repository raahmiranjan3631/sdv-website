import Script from "next/script";

export default function GoogleReviews() {
  return (
    <div className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs tracking-[0.3em] uppercase text-luxury-muted font-semibold">
          Client Experiences
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tighter mt-4">
          Google Reviews
        </h2>
      </div>

      <div className="flex justify-center">
        {/* Elfsight Google Reviews | SDV Google reviews */}
        <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
        <div className="elfsight-app-f65a4dc3-caa8-431e-970e-5195ba21bf12 w-full" data-elfsight-app-lazy="true"></div>

      </div>
    </div>
  );
}
