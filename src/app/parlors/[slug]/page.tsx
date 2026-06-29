import { getParlourBySlug, parlors } from "@/data/parlors";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import StarRating from "@/components/StarRating";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return parlors.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parlor = getParlourBySlug(slug);
  if (!parlor) return { title: "Parlor Not Found | iisokr" };
  return {
    title: `${parlor.name} – ${parlor.area} | iisokr`,
    description: parlor.description,
  };
}

export default async function ParlourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parlor = getParlourBySlug(slug);
  if (!parlor) notFound();

  return (
    <div className="min-h-screen bg-pink-50 pt-20">
      {/* Hero Image */}
      <div className="relative h-72 lg:h-96">
        <Image
          src={parlor.images[0]}
          alt={parlor.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Badges */}
        <div className="absolute top-6 left-6 flex gap-2">
          {parlor.isFeatured && (
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              ⭐ Featured
            </span>
          )}
          {parlor.isVerified && (
            <span className="bg-white/90 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
              ✅ Verified
            </span>
          )}
        </div>

        {/* Breadcrumb + Title */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/parlors" className="hover:text-white transition-colors">
              Parlors
            </Link>
            <span>/</span>
            <span className="text-white/90">{parlor.name}</span>
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white">{parlor.name}</h1>
          <p className="text-pink-200 text-sm mt-1 italic">{parlor.tagline}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ─── Main Content ─── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Card */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <StarRating rating={parlor.rating} showCount count={parlor.reviewCount} size="lg" />
                <span className="text-pink-700 font-bold text-xl">{parlor.priceRange}</span>
              </div>
              <p className="text-gray-500 flex items-start gap-1.5 text-sm mb-4">
                <svg
                  className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
                {parlor.fullAddress}
              </p>
              <div className="flex flex-wrap gap-2">
                {parlor.categories.map((cat) => (
                  <span
                    key={cat}
                    className="bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <h2 className="font-serif text-2xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed">{parlor.description}</p>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <h2 className="font-serif text-2xl font-bold text-gray-900 mb-5">
                Services &amp; Prices
              </h2>
              <div className="space-y-1">
                {parlor.services.map((service, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-pink-50 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{service.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{service.duration}</p>
                    </div>
                    <span className="font-bold text-pink-700 text-base">
                      ₹{service.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <h2 className="font-serif text-2xl font-bold text-gray-900 mb-4">Opening Hours</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-pink-50">
                  <span className="text-gray-500 text-sm">Monday – Friday</span>
                  <span className="font-semibold text-gray-800 text-sm">
                    {parlor.openingHours.weekdays}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-pink-50">
                  <span className="text-gray-500 text-sm">Saturday – Sunday</span>
                  <span className="font-semibold text-gray-800 text-sm">
                    {parlor.openingHours.weekends}
                  </span>
                </div>
                {parlor.openingHours.holidays && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-500 text-sm">Holidays</span>
                    <span className="font-semibold text-gray-800 text-sm">
                      {parlor.openingHours.holidays}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <h2 className="font-serif text-2xl font-bold text-gray-900 mb-6">
                Customer Reviews
              </h2>
              <div className="space-y-6">
                {parlor.reviews.map((review) => (
                  <div key={review.id} className="border-b border-pink-50 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {review.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-800 text-sm">{review.author}</p>
                          <span className="text-gray-300 hidden sm:inline">·</span>
                          <p className="text-gray-400 text-xs">{review.date}</p>
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {[...Array(5)].map((_, j) => (
                            <svg
                              key={j}
                              className={`w-3.5 h-3.5 ${
                                j < review.rating ? "text-amber-400" : "text-gray-200"
                              }`}
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Sidebar ─── */}
          <div className="space-y-6">
            {/* Contact / Book */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100 lg:sticky lg:top-24">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-5">Book a Session</h3>
              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${parlor.phone}`}
                  className="flex items-center gap-3 w-full bg-pink-50 hover:bg-pink-100 rounded-xl px-4 py-3.5 transition-colors"
                >
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-xs text-gray-500">Call Now</p>
                    <p className="text-sm font-semibold text-pink-700">{parlor.phone}</p>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${parlor.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full bg-emerald-50 hover:bg-emerald-100 rounded-xl px-4 py-3.5 transition-colors"
                >
                  <span className="text-2xl">💬</span>
                  <div>
                    <p className="text-xs text-gray-500">WhatsApp</p>
                    <p className="text-sm font-semibold text-emerald-700">Chat Now</p>
                  </div>
                </a>
                {parlor.email && (
                  <a
                    href={`mailto:${parlor.email}`}
                    className="flex items-center gap-3 w-full bg-blue-50 hover:bg-blue-100 rounded-xl px-4 py-3.5 transition-colors"
                  >
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm font-semibold text-blue-700">{parlor.email}</p>
                    </div>
                  </a>
                )}
              </div>

              <div className="border-t border-pink-50 pt-4">
                <h4 className="font-semibold text-gray-800 text-sm mb-3">Quick Hours</h4>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Weekdays</span>
                    <span className="text-gray-700 font-medium">{parlor.openingHours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Weekends</span>
                    <span className="text-gray-700 font-medium">{parlor.openingHours.weekends}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 border border-pink-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {parlor.amenities.map((amenity, i) => (
                  <span
                    key={i}
                    className="bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100 flex items-center gap-1"
                  >
                    <span className="text-emerald-500">✓</span> {amenity}
                  </span>
                ))}
              </div>
            </div>

            {/* Gallery */}
            {parlor.images.length > 1 && (
              <div className="bg-white rounded-2xl p-6 border border-pink-100">
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Gallery</h3>
                <div className="grid grid-cols-2 gap-2">
                  {parlor.images.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <Image
                        src={img}
                        alt={`${parlor.name} photo ${i + 2}`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Back Link */}
            <Link
              href="/parlors"
              className="flex items-center gap-2 text-pink-600 hover:text-pink-800 text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to all parlors
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
