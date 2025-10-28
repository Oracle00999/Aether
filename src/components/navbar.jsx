import React, { useState } from "react";

// Constants for maintainability
const NAV_ITEMS = ["New Arrivals", "Collections", "Men", "Women", "Sale"];

const ICONS = {
  cart: "🛒",
  menu: "☰",
  close: "✕",
};

const Navbar = ({
  className = "",
  onCartClick,
  onMenuClick,
  onNavItemClick,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavItemClick = (item) => {
    onNavItemClick?.(item);
    setIsMobileMenuOpen(false); // Close mobile menu after click
    // You could add analytics tracking here
    console.log(`Navigation item clicked: ${item}`);
  };

  const handleCartClick = () => {
    onCartClick?.();
    // Add cart-specific logic here
  };

  const handleMobileMenuClick = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    onMenuClick?.();
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full 
          bg-white/90 backdrop-blur-sm 
          border-b border-gray-100
          z-50 
          py-4 px-6 md:px-12 
          flex justify-between items-center 
          transition-all duration-300
          ${className}
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo/Brand */}
        <div
          className="text-2xl font-bold tracking-tighter text-gray-900 cursor-pointer select-none"
          role="banner"
        >
          AETHER
        </div>

        {/* Desktop Navigation */}
        <div
          className="hidden md:flex space-x-8"
          role="menubar"
          aria-label="Main menu"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="
                font-medium 
                text-gray-600 
                hover:text-gray-900 
                transition-colors 
                duration-200
                px-2 py-1
                rounded-md
                hover:bg-gray-50
              "
              onClick={(e) => {
                e.preventDefault();
                handleNavItemClick(item);
              }}
              role="menuitem"
              aria-label={`Navigate to ${item}`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
          {/* Cart Button */}
          <button
            onClick={handleCartClick}
            className="
              text-xl 
              p-2 
              rounded-full 
              hover:bg-gray-100 
              transition-colors 
              duration-200
              focus:outline-none 
              focus:ring-2 
              focus:ring-gray-300
            "
            aria-label="Shopping cart"
            title="View cart"
          >
            {ICONS.cart}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={handleMobileMenuClick}
            className="
              md:hidden 
              text-xl 
              p-2 
              rounded-full 
              hover:bg-gray-100 
              transition-colors 
              duration-200
              focus:outline-none 
              focus:ring-2 
              focus:ring-gray-300
            "
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-haspopup="true"
          >
            {isMobileMenuOpen ? ICONS.close : ICONS.menu}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          fixed inset-0 bg-black/50 backdrop-blur-sm
          transition-all duration-300 ease-in-out
          md:hidden
          z-40
          ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel */}
      <div
        className={`
          fixed top-0 right-0 w-4/5 max-w-sm h-full
          bg-white shadow-xl
          transition-transform duration-300 ease-in-out
          md:hidden
          z-40
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div className="text-xl font-bold tracking-tighter">Menu</div>
          <button
            onClick={closeMobileMenu}
            className="
              text-xl 
              p-2 
              rounded-full 
              hover:bg-gray-100 
              transition-colors 
              duration-200
            "
            aria-label="Close menu"
          >
            {ICONS.close}
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <nav className="p-6" role="navigation" aria-label="Mobile menu">
          <ul className="space-y-4">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="
                    block
                    font-medium 
                    text-gray-700 
                    hover:text-gray-900 
                    transition-colors 
                    duration-200
                    py-3 px-4
                    rounded-lg
                    hover:bg-gray-50
                    border-l-4 border-transparent
                    hover:border-gray-900
                  "
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavItemClick(item);
                  }}
                  role="menuitem"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
          <button
            onClick={handleCartClick}
            className="
              w-full
              flex items-center justify-center
              py-3 px-4
              bg-gray-900 text-white
              rounded-lg
              hover:bg-gray-800
              transition-colors 
              duration-200
              font-medium
            "
          >
            <span className="mr-2">{ICONS.cart}</span>
            View Cart
          </button>
        </div>
      </div>

      {/* Prevent body scroll when mobile menu is open */}
      {isMobileMenuOpen && (
        <style jsx global>{`
          body {
            overflow: hidden;
          }
        `}</style>
      )}
    </>
  );
};

export default Navbar;
