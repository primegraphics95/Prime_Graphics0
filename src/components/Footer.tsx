import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services#post-design", label: "Post Design" },
  { href: "/services#logo-design", label: "Logo Design" },
  { href: "/services#print-design", label: "Print Design" },
  { href: "/services#packaging-design", label: "Packaging Design" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://wa.me/1234567890", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#303030]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">
                PRIME
              </span>
              <span className="text-2xl font-light tracking-tight text-[#8A8A8A]">
                GRAPHICS
              </span>
            </Link>
            <p className="text-[#8A8A8A] text-sm leading-relaxed max-w-xs">
              Premium graphic design solutions for businesses that want to stand
              out, attract more customers, and grow faster.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8A8A8A] hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8A8A8A] hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Follow Us
            </h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8A8A8A] hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#303030]/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#8A8A8A] text-xs">
            © {new Date().getFullYear()} Prime Graphics. All rights reserved.
          </p>
          <p className="text-[#8A8A8A] text-xs">
            Crafted with passion for premium design.
          </p>
        </div>
      </div>
    </footer>
  );
}
