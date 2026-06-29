import Link from "next/link";

const FOOTER_LINKS = {
  Explore: [
    { href: "/parlors", label: "Browse Parlors" },
    { href: "/parlors?area=Bandra+West", label: "Bandra West" },
    { href: "/parlors?area=Andheri+West", label: "Andheri West" },
    { href: "/parlors?area=Juhu", label: "Juhu" },
    { href: "/parlors?area=Worli", label: "Worli" },
  ],
  Services: [
    { href: "/parlors?category=Swedish", label: "Swedish Massage" },
    { href: "/parlors?category=Thai", label: "Thai Massage" },
    { href: "/parlors?category=Aromatherapy", label: "Aromatherapy" },
    { href: "/parlors?category=Couples", label: "Couples Package" },
    { href: "/parlors?category=Ayurvedic", label: "Ayurvedic" },
  ],
  Company: [
    { href: "/about", label: "About iisokr" },
    { href: "/contact", label: "Contact Us" },
    { href: "/contact", label: "List Your Parlor" },
    { href: "/about#mission", label: "Our Mission" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✿</span>
              </div>
              <span className="text-2xl font-serif font-bold text-white">iisokr</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Mumbai&apos;s most trusted directory for massage parlors, spas, and wellness
              centers. Find your perfect relaxation, right in your city.
            </p>
            <div className="flex gap-3">
              {[
                { label: "Instagram", icon: "📸" },
                { label: "Facebook", icon: "👍" },
                { label: "Twitter", icon: "🐦" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-9 h-9 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors text-sm"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4 text-sm tracking-wide">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-pink-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 iisokr. Made with ❤️ for Mumbai.
          </p>
          <div className="flex gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
