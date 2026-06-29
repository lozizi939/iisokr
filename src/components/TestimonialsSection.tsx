const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Bandra",
    initials: "PS",
    rating: 5,
    text: "iisokr helped me find the most amazing spa near my house! I never knew such a gem existed just 5 minutes from home. The reviews were spot-on and the parlor was exactly as described.",
    parlor: "Serenity Spa & Wellness",
  },
  {
    name: "Rahul Mehta",
    location: "Andheri",
    initials: "RM",
    rating: 5,
    text: "As someone who needs regular muscle recovery, iisokr is my go-to app. The Mumbai listings are brilliantly curated. Found my regular spa here and I've been going every two weeks!",
    parlor: "Bliss Body Studio",
  },
  {
    name: "Sneha Patel",
    location: "Powai",
    initials: "SP",
    rating: 5,
    text: "Booked a couple's package for our anniversary through iisokr. The experience was flawless from discovery to the actual treatment. Highly recommend this platform to everyone!",
    parlor: "Royal Relaxation Spa",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-pink-500 text-sm font-semibold uppercase tracking-widest">
            Happy Customers
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            What Mumbaikars{" "}
            <span className="text-pink-600">Say About Us</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-pink-50 rounded-2xl p-6 border border-pink-100 hover:border-pink-200 hover:shadow-lg hover:shadow-pink-50 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">
                    {t.location} · via {t.parlor}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
