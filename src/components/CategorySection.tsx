import Link from "next/link";

const CATEGORIES = [
  { name: "Swedish Massage", icon: "🌸", description: "Classic relaxation technique", count: 120 },
  { name: "Deep Tissue", icon: "💆", description: "Targets deep muscle tension", count: 95 },
  { name: "Aromatherapy", icon: "🌺", description: "Essential oil healing", count: 78 },
  { name: "Thai Massage", icon: "🙏", description: "Ancient stretching therapy", count: 65 },
  { name: "Hot Stone", icon: "🪨", description: "Heat therapy & relaxation", count: 52 },
  { name: "Ayurvedic", icon: "🌿", description: "Traditional Indian healing", count: 48 },
  { name: "Reflexology", icon: "🦶", description: "Foot & pressure point therapy", count: 60 },
  { name: "Couples", icon: "💑", description: "Shared relaxation experience", count: 40 },
];

export default function CategorySection() {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
            Browse by Type
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            What Are You{" "}
            <span className="text-pink-600">Looking For?</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From traditional Ayurvedic rituals to modern Swedish techniques — find exactly what
            your body needs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={i}
              href={`/parlors?category=${encodeURIComponent(cat.name)}`}
              className="bg-white rounded-2xl p-5 text-center border border-pink-100 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-50 transition-all group hover:-translate-y-1"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">
                {cat.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-sm mb-1">{cat.name}</h3>
              <p className="text-xs text-gray-400 mb-2">{cat.description}</p>
              <span className="text-xs text-pink-500 font-semibold">{cat.count}+ parlors</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
