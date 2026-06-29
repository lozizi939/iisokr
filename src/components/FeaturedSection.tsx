import { getFeaturedParlors } from "@/data/parlors";
import ParlourCard from "./ParlourCard";
import Link from "next/link";

export default function FeaturedSection() {
  const featured = getFeaturedParlors();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
            Hand-picked for you
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Featured <span className="text-pink-600">Parlors</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Our top-rated, verified massage parlors trusted by thousands of happy customers across
            Mumbai.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((parlor) => (
            <ParlourCard key={parlor.id} parlor={parlor} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/parlors"
            className="inline-flex items-center gap-2 bg-pink-50 hover:bg-pink-100 text-pink-700 font-semibold px-8 py-3.5 rounded-2xl transition-all border border-pink-200 hover:border-pink-300"
          >
            View All Parlors
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
