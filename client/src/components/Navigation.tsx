import { useState } from "react";
import { Link, useLocation } from "wouter";
import gdrfLogo from "../assets/gdrf-new-logo.png";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/work", label: "Our Work" },
    { href: "/computer-centre", label: "Computer Centre" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "News" },
    { href: "/archives", label: "Archives" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <img 
                src={gdrfLogo} 
                alt="GDRF Logo" 
                className="h-16 w-16 mr-3 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="text-2xl font-inter font-bold text-primary hidden">GDRF</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-neutral-900 hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#donate"
                className="bg-accent hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Donation and CSI partnership opportunities available. Contact us to learn more about supporting our Computer Centre and community programs.");
                }}
              >
                Donate/CSI
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-neutral-900 hover:text-primary focus:outline-none focus:text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-neutral-900 hover:text-primary"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#donate"
                className="bg-accent text-white block px-3 py-2 text-base font-medium rounded-lg mx-3 mt-2 text-center"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  alert("Donation and CSI partnership opportunities available. Contact us to learn more about supporting our Computer Centre and community programs.");
                }}
              >
                Donate/CSI
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
