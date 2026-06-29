import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-800 via-pink-600 to-rose-500" />

      {/* Decorative blobs */}
      <div className="absolute top-16 right-16 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 left-16 w-80 h-80 bg-rose-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-pink-300/10 rounded-full blur-2xl pointer-events-none" />

      {/* Floating petals */}
      <div
        className="absolute top-28 left-12 text-7xl opacity-10 pointer-events-none animate-bounce"
        style={{ animationDuration: "4s" }}
      >
        ✿
      </div>
      <div
        className="absolute bottom-36 right-16 text-5xl opacity-10 pointer-events-none animate-bounce"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      >
        ❀
      </div>
      <div
        className="absolute top-1/2 right-10 text-4xl opacity-10 pointer-events-none animate-bounce"
        style={{ animationDuration: "6s", animationDelay: "0.5s" }}
      >
        ✾
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-5 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Mumbai&apos;s #1 Massage Parlor Directory
        </div>

        {/* Headline */}
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Find Your Perfect
          <br />
          <span className="text-pink-200">Relaxation Retreat</span>
          <br />
          in Mumbai
        </h1>

        {/* Subtext */}
        <p className="text-pink-100/90 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover verified massage parlors, luxury spas, and wellness centers across Mumbai.
          Real reviews. Genuine relaxation. Right near you.
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl p-2 shadow-2xl shadow-pink-900/30 max-w-2xl mx-auto flex flex-col sm:flex-row gap-2 mb-12">
          <div className="flex items-center gap-2 flex-1 px-4 py-2">
            <svg className="w-5 h-5 text-pink-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-gray-400 text-sm flex-1 text-left">Search parlors, areas, services...</span>
          </div>
          <Link
            href="/parlors"
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all text-sm whitespace-nowrap text-center shadow-md"
          >
            Find Parlors →
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <span>500+ Parlors Listed</span>
          </div>
          <div className="w-px h-4 bg-white/30 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-xl">⭐</span>
            <span>50,000+ Verified Reviews</span>
          </div>
          <div className="w-px h-4 bg-white/30 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-xl">✅</span>
            <span>100% Free to Browse</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1440 40 1080 0 720 0C360 0 0 40 0 40V80Z" fill="#fdf2f8" />
        </svg>
      </div>
    </section>
  );
}
