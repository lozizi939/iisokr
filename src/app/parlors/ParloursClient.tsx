"use client";

import { useState, useMemo } from "react";
import { Parlor } from "@/types";
import ParlourCard from "@/components/ParlourCard";

const AREAS = [
  "All Areas",
  "Andheri West",
  "Bandra West",
  "Colaba",
  "Dadar",
  "Goregaon West",
  "Juhu",
  "Lower Parel",
  "Malad West",
  "Powai",
  "Thane",
  "Vashi",
  "Worli",
];

const CATEGORIES = [
  "All Types",
  "Aromatherapy",
  "Ayurvedic",
  "Couples",
  "Deep Tissue",
  "Full Body",
  "Hot Stone",
  "Reflexology",
  "Sports",
  "Swedish",
  "Thai",
];

const PRICE_RANGES = ["All Prices", "₹", "₹₹", "₹₹₹"];
const SORT_OPTIONS = ["Most Popular", "Highest Rated", "Price: Low to High", "Price: High to Low"];

interface Props {
  parlors: Parlor[];
  initialArea?: string;
  initialCategory?: string;
  initialQuery?: string;
}

export default function ParloursClient({
  parlors,
  initialArea,
  initialCategory,
  initialQuery,
}: Props) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [area, setArea] = useState(initialArea ?? "All Areas");
  const [category, setCategory] = useState(initialCategory ?? "All Types");
  const [priceRange, setPriceRange] = useState("All Prices");
  const [sortBy, setSortBy] = useState("Most Popular");

  const filtered = useMemo(() => {
    let result = [...parlors];

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (area !== "All Areas") {
      result = result.filter((p) => p.area === area);
    }

    if (category !== "All Types") {
      result = result.filter((p) => p.categories.includes(category));
    }

    if (priceRange !== "All Prices") {
      result = result.filter((p) => p.priceRange === priceRange);
    }

    if (sortBy === "Highest Rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "Price: Low to High") {
      result.sort((a, b) => a.priceRange.length - b.priceRange.length);
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => b.priceRange.length - a.priceRange.length);
    } else {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [parlors, query, area, category, priceRange, sortBy]);

  const selectClass =
    "text-sm border border-pink-100 rounded-xl px-3 py-2.5 outline-none text-gray-700 bg-white cursor-pointer hover:border-pink-300 transition-colors focus:border-pink-400 focus:ring-2 focus:ring-pink-100";

  return (
    <div>
      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-pink-100 mb-8">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 flex items-center gap-2 border border-pink-100 rounded-xl px-4 py-2.5 focus-within:border-pink-400 focus-within:ring-2 focus-within:ring-pink-100 transition-all">
            <svg
              className="w-4 h-4 text-pink-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search parlors, areas, services..."
              className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-gray-400 hover:text-gray-600 text-lg leading-none"
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <select value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
              {AREAS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={selectClass}
            >
              {PRICE_RANGES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={selectClass}
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(area !== "All Areas" ||
          category !== "All Types" ||
          priceRange !== "All Prices" ||
          query) && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-pink-50">
            {query && (
              <span className="flex items-center gap-1.5 bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100">
                &ldquo;{query}&rdquo;
                <button onClick={() => setQuery("")} className="hover:text-pink-900">
                  ×
                </button>
              </span>
            )}
            {area !== "All Areas" && (
              <span className="flex items-center gap-1.5 bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100">
                📍 {area}
                <button onClick={() => setArea("All Areas")} className="hover:text-pink-900">
                  ×
                </button>
              </span>
            )}
            {category !== "All Types" && (
              <span className="flex items-center gap-1.5 bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100">
                {category}
                <button onClick={() => setCategory("All Types")} className="hover:text-pink-900">
                  ×
                </button>
              </span>
            )}
            {priceRange !== "All Prices" && (
              <span className="flex items-center gap-1.5 bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full border border-pink-100">
                {priceRange}
                <button onClick={() => setPriceRange("All Prices")} className="hover:text-pink-900">
                  ×
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600 text-sm">
          Showing{" "}
          <span className="font-semibold text-pink-700">{filtered.length}</span> parlors
          {area !== "All Areas" && ` in ${area}`}
        </p>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((parlor) => (
            <ParlourCard key={parlor.id} parlor={parlor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="font-serif text-2xl font-bold text-gray-800 mb-2">No parlors found</h3>
          <p className="text-gray-500 text-sm mb-6">Try adjusting your search or filters</p>
          <button
            onClick={() => {
              setQuery("");
              setArea("All Areas");
              setCategory("All Types");
              setPriceRange("All Prices");
            }}
            className="bg-pink-50 hover:bg-pink-100 text-pink-700 font-medium px-6 py-2.5 rounded-xl transition-colors border border-pink-200"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
