import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact iisokr – List Your Parlor or Get Help",
  description:
    "Get in touch with the iisokr team to list your massage parlor or spa, or for any queries.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20 bg-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-700 to-rose-600 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-[14rem] font-serif flex items-center justify-center select-none pointer-events-none">
          💌
        </div>
        <div className="relative z-10">
          <h1 className="font-serif text-5xl font-bold text-white mb-3">Get In Touch</h1>
          <p className="text-pink-100 text-lg">We&apos;d love to hear from you</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-5">
              Let&apos;s Connect
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you want to list your massage parlor on iisokr, have a question about a
              listing, or just want to say hello — we&apos;re always happy to chat.
            </p>

            <div className="space-y-3 mb-10">
              {[
                { icon: "📍", title: "Location", value: "Mumbai, Maharashtra, India" },
                { icon: "📧", title: "Email", value: "hello@iisokr.com" },
                { icon: "📱", title: "WhatsApp", value: "+91 98200 00000" },
                { icon: "⏰", title: "Response Time", value: "Within 24 hours" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-pink-100"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                      {item.title}
                    </p>
                    <p className="text-gray-800 font-semibold text-sm mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Why list CTA */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">
                🌸 Why List on iisokr?
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  "Reach thousands of wellness seekers in Mumbai",
                  "Free basic listing — no upfront cost",
                  "Verified badge builds customer trust",
                  "Direct calls & WhatsApp from your profile",
                  "Pan-India expansion coming soon",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-pink-500 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 border border-pink-100 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-4" action="#" method="POST">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                    Name <span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all placeholder-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">
                  Email <span className="text-pink-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all placeholder-gray-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Subject</label>
                <select
                  name="subject"
                  className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all text-gray-700 bg-white cursor-pointer"
                >
                  <option value="">Select a subject</option>
                  <option value="list">List My Parlor</option>
                  <option value="update">Update an Existing Listing</option>
                  <option value="review">Review / Report Issue</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">
                  Message <span className="text-pink-500">*</span>
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us more about your inquiry..."
                  className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all resize-none placeholder-gray-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3.5 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-200/50 text-sm"
              >
                Send Message 💌
              </button>

              <p className="text-xs text-gray-400 text-center">
                We typically respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
