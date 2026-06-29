import Image from "next/image";
import Link from "next/link";
import { Parlor } from "@/types";
import StarRating from "./StarRating";

interface ParlourCardProps {
  parlor: Parlor;
}

export default function ParlourCard({ parlor }: ParlourCardProps) {
  const lowestPrice = Math.min(...parlor.services.map((s) => s.price));

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-pink-100 hover:border-pink-300 shadow-sm hover:shadow-xl hover:shadow-pink-100/60 transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={parlor.images[0]}
          alt={parlor.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {parlor.isFeatured && (
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
              ⭐ Featured
            </span>
          )}
          {parlor.isVerified && (
            <span className="bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Verified
            </span>
          )}
        </div>
        {/* Price Range */}
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-pink-700 text-sm font-bold px-2.5 py-1 rounded-full shadow-sm">
            {parlor.priceRange}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Name & Area */}
        <div className="mb-2">
          <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-pink-700 transition-colors leading-tight">
            {parlor.name}
          </h3>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
            <svg className="w-3.5 h-3.5 text-pink-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {parlor.area}, Mumbai
          </p>
        </div>

        {/* Rating */}
        <div className="mb-3">
          <StarRating rating={parlor.rating} showCount count={parlor.reviewCount} />
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {parlor.categories.slice(0, 3).map((cat) => (
            <span
              key={cat}
              className="bg-pink-50 text-pink-700 text-xs font-medium px-2.5 py-0.5 rounded-full border border-pink-100"
            >
              {cat}
            </span>
          ))}
          {parlor.categories.length > 3 && (
            <span className="bg-gray-50 text-gray-500 text-xs font-medium px-2.5 py-0.5 rounded-full border border-gray-100">
              +{parlor.categories.length - 3}
            </span>
          )}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-pink-50">
          <div>
            <p className="text-xs text-gray-400">Starting from</p>
            <p className="text-base font-bold text-pink-700">
              ₹{lowestPrice.toLocaleString("en-IN")}
            </p>
          </div>
          <Link
            href={`/parlors/${parlor.slug}`}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-semibold px-5 py-2 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all hover:shadow-lg hover:shadow-pink-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
