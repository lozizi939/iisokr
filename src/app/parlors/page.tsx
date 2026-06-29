import { parlors } from "@/data/parlors";
import ParloursClient from "./ParloursClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Massage Parlors in Mumbai | iisokr",
  description:
    "Explore all verified massage parlors, spas, and wellness centers across Mumbai. Filter by area, service type, and price range.",
};

export default async function ParloursPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string; category?: string; query?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen bg-pink-50 pt-20 pb-16">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-pink-700 to-rose-600 py-16 mb-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-[16rem] flex items-center justify-center select-none pointer-events-none font-serif">
          ✿
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-3">
            Massage Parlors in Mumbai
          </h1>
          <p className="text-pink-100 text-lg">
            {parlors.length} verified parlors across all Mumbai areas
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ParloursClient
          parlors={parlors}
          initialArea={params.area}
          initialCategory={params.category}
          initialQuery={params.query}
        />
      </div>
    </div>
  );
}
