const FEATURES = [
  {
    icon: "🔍",
    title: "Easy Discovery",
    description:
      "Find the perfect massage parlor near you with our smart search and filters. Browse by area, service, price, and rating.",
  },
  {
    icon: "✅",
    title: "Verified Listings",
    description:
      "Every parlor is personally verified by our team for quality, hygiene, and professionalism. Your safety is our priority.",
  },
  {
    icon: "⭐",
    title: "Genuine Reviews",
    description:
      "Read honest reviews from real customers. No fake ratings, no paid promotions — just authentic experiences.",
  },
  {
    icon: "📱",
    title: "Direct Connect",
    description:
      "Connect directly with parlors via phone or WhatsApp. No middlemen, no booking fees. 100% free for customers.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
            Why iisokr?
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Your Wellness Journey{" "}
            <span className="text-pink-600">Simplified</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We make it effortless to find, compare, and connect with the best massage parlors in
            Mumbai.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-2xl bg-white border border-pink-100 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-50 transition-all group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
