import React from "react";

// Constants for maintainability
const FOOTER_SECTIONS = [
  {
    title: "Shop",
    links: [
      { name: "New Arrivals", href: "/new-arrivals" },
      { name: "Men", href: "/men" },
      { name: "Women", href: "/women" },
      { name: "Sale", href: "/sale" },
      { name: "Collections", href: "/collections" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Our Story", href: "/about" },
      { name: "Sustainability", href: "/sustainability" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "FAQs", href: "/faqs" },
      { name: "Shipping", href: "/shipping" },
      { name: "Returns", href: "/returns" },
      { name: "Size Guide", href: "/size-guide" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Accessibility", href: "/accessibility" },
      { name: "Supply Chain", href: "/supply-chain" },
    ],
  },
];

const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://instagram.com/aether", icon: "📷" },
  { name: "Twitter", href: "https://twitter.com/aether", icon: "🐦" },
  { name: "Pinterest", href: "https://pinterest.com/aether", icon: "📌" },
  { name: "LinkedIn", href: "https://linkedin.com/company/aether", icon: "💼" },
];

const Footer = ({ className = "", onLinkClick }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (link, event) => {
    event.preventDefault();
    onLinkClick?.(link);
    console.log(`Footer link clicked: ${link.name}`);

    // In a real app, you would navigate to the link.href
    // For now, we'll just log it
  };

  const handleSocialClick = (social, event) => {
    event.preventDefault();
    console.log(`Social link clicked: ${social.name}`);
    // In a real app, this would open the social media URL
    // window.open(social.href, '_blank');
  };

  return (
    <footer
      className={`
        bg-gray-900 
        text-gray-400 
        ${className}
      `}
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="text-white text-2xl font-bold mb-4 tracking-tighter">
              AETHER
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Timeless clothing for conscious living. Ethically crafted in
              California with sustainable materials and transparent production.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => handleSocialClick(social, e)}
                  className="
                    w-10 
                    h-10 
                    bg-gray-800 
                    rounded-full 
                    flex 
                    items-center 
                    justify-center 
                    hover:bg-gray-700 
                    hover:text-white 
                    transition-all 
                    duration-300 
                    transform 
                    hover:scale-110
                    focus:outline-none 
                    focus:ring-2 
                    focus:ring-white 
                    focus:ring-opacity-30
                  "
                  aria-label={`Follow us on ${social.name}`}
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>

            {/* Newsletter Signup Mini */}
            <div className="bg-gray-800 rounded-2xl p-4 max-w-xs">
              <p className="text-white text-sm font-medium mb-2">
                Stay Updated
              </p>
              <p className="text-gray-400 text-xs mb-3">
                Get early access to new collections
              </p>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  console.log("Newsletter signup clicked from footer");
                  // Scroll to newsletter section or open modal
                }}
                className="
                  w-full 
                  bg-white 
                  text-gray-900 
                  text-sm 
                  font-medium 
                  py-2 
                  px-4 
                  rounded-full 
                  hover:bg-gray-100 
                  transition-colors 
                  duration-200
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-white
                "
              >
                Join Newsletter
              </button>
            </div>
          </div>

          {/* Navigation Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3
                className="
                text-white 
                font-semibold 
                mb-4 
                text-lg
              "
              >
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(link, e)}
                      className="
                        text-gray-400 
                        hover:text-white 
                        transition-colors 
                        duration-200
                        text-sm
                        hover:translate-x-1
                        transform
                        transition-transform
                        block
                        focus:outline-none 
                        focus:text-white
                      "
                      aria-label={`Navigate to ${link.name}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center gap-8 mb-6">
            {[
              { label: "Carbon Neutral", icon: "🌱" },
              { label: "Ethically Made", icon: "✨" },
              { label: "Sustainable", icon: "♻️" },
              { label: "1% for Planet", icon: "🌎" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <span className="text-lg">{badge.icon}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
          mt-8 
          pt-8 
          border-t 
          border-gray-800 
          flex 
          flex-col 
          md:flex-row 
          justify-between 
          items-center 
          gap-4
        "
        >
          <div className="text-sm text-gray-500 text-center md:text-left">
            <p>© {currentYear} Aether Collective. All rights reserved.</p>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>We accept:</span>
            <div className="flex gap-2">
              {["💳", "🔗", "🏦", "📱"].map((method, index) => (
                <span key={index} className="text-lg" title="Payment method">
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex gap-6 text-sm">
            <a
              href="/sitemap"
              onClick={(e) =>
                handleLinkClick({ name: "Sitemap", href: "/sitemap" }, e)
              }
              className="text-gray-500 hover:text-white transition-colors"
            >
              Sitemap
            </a>
            <a
              href="/accessibility"
              onClick={(e) =>
                handleLinkClick(
                  { name: "Accessibility", href: "/accessibility" },
                  e
                )
              }
              className="text-gray-500 hover:text-white transition-colors"
            >
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
