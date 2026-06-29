export default function NewsletterSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-700 via-pink-600 to-rose-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-rose-300/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <div className="text-5xl mb-6">💌</div>
        <h2 className="font-serif text-4xl font-bold text-white mb-4">Stay in the Loop</h2>
        <p className="text-pink-100 mb-8 text-lg">
          Get the latest offers, new parlor listings, and wellness tips delivered to your inbox.
        </p>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-2 flex flex-col sm:flex-row gap-2 border border-white/20">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent text-white placeholder-white/60 px-4 py-3 outline-none text-sm"
          />
          <button className="bg-white text-pink-700 font-semibold px-6 py-3 rounded-xl hover:bg-pink-50 transition-colors text-sm whitespace-nowrap">
            Subscribe Now
          </button>
        </div>
        <p className="text-pink-200/70 text-xs mt-3">No spam, ever. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
