const STATS = [
  { value: "500+", label: "Parlors Listed", icon: "🏪" },
  { value: "50K+", label: "Happy Customers", icon: "😊" },
  { value: "20+", label: "Mumbai Areas", icon: "📍" },
  { value: "4.7★", label: "Average Rating", icon: "⭐" },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-pink-700 via-pink-600 to-rose-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-4xl font-bold text-white font-serif mb-1">{stat.value}</div>
              <div className="text-pink-200 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
