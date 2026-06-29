import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About iisokr – Mumbai's Massage Parlor Directory",
  description:
    "Learn about iisokr's mission to help Mumbaikars find the best massage parlors and wellness centers in their city.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-pink-800 via-pink-600 to-rose-500 py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 text-[20rem] font-serif select-none pointer-events-none">
          ✿
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Our Story
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-4">
            Making Wellness Accessible
          </h1>
          <p className="text-pink-100 text-xl">To every Mumbaikar, one parlor at a time.</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 space-y-20">
        {/* Mission */}
        <div id="mission" className="text-center scroll-mt-24">
          <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
            Our Mission
          </span>
          <h2 className="font-serif text-4xl font-bold text-gray-900 mt-3 mb-6">
            Connecting You to Wellness
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            iisokr was born from a simple idea — finding a great massage parlor in Mumbai
            shouldn&apos;t be hard. We created a platform that brings transparency, trust, and ease to
            the wellness discovery process. Whether you&apos;re looking for a quick stress-buster or a
            luxurious spa day, iisokr helps you find the perfect match.
          </p>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              emoji: "🔍",
              title: "Transparency",
              desc: "No hidden agendas. Every listing is honest, every review is genuine, and every parlor is exactly as described.",
            },
            {
              emoji: "🛡️",
              title: "Trust & Safety",
              desc: "We personally verify every parlor on our platform to ensure quality, hygiene, and professionalism.",
            },
            {
              emoji: "💗",
              title: "Wellness for All",
              desc: "From budget-friendly neighborhood parlors to five-star luxury spas — everyone deserves great care.",
            },
          ].map((v, i) => (
            <div key={i} className="text-center p-8 bg-pink-50 rounded-2xl border border-pink-100">
              <div className="text-5xl mb-4">{v.emoji}</div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div>
          <div className="text-center mb-12">
            <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
              Simple Process
            </span>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mt-2">How iisokr Works</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Search",
                desc: "Browse parlors by area, service type, price, or rating. Use our smart filters to narrow down your perfect match.",
              },
              {
                step: "02",
                title: "Compare",
                desc: "Read genuine reviews, check services and prices, and view verified photos before making your decision.",
              },
              {
                step: "03",
                title: "Connect",
                desc: "Call or WhatsApp the parlor directly from their listing. No booking fees, no middlemen — just direct connection.",
              },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-serif font-bold text-lg shadow-md shadow-pink-200">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mumbai Focus */}
        <div className="bg-gradient-to-r from-pink-600 to-rose-500 rounded-3xl p-10 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 text-[15rem] flex items-center justify-center select-none pointer-events-none">
            🏙️
          </div>
          <div className="relative z-10">
            <div className="text-5xl mb-4">🏙️</div>
            <h2 className="font-serif text-3xl font-bold mb-4">
              Starting with Mumbai, Growing Pan-India
            </h2>
            <p className="text-pink-100 text-lg leading-relaxed max-w-2xl mx-auto">
              We began our journey in Mumbai — India&apos;s city of dreams. Our plan is to expand to
              every major Indian city, bringing the same quality, trust, and ease to wellness
              seekers everywhere. Stay tuned! 🌸
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3">
            Own a massage parlor?
          </h3>
          <p className="text-gray-500 mb-6">
            Join hundreds of verified parlors on iisokr and reach thousands of wellness seekers in
            Mumbai.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold px-10 py-4 rounded-2xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-300/30"
          >
            Get Listed Today
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
