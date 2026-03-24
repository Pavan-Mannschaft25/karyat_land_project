import React, { useState, useEffect } from "react";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
import logo from "../assets/images/logo-k.png";
import arrowIcon from "../assets/images/hero-pattern.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({
    name: "India",
    flag: "🇮🇳",
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Platform", href: "#" },
    { name: "Enterprise", href: "#" },
    { name: "Recruiter Network", href: "#" },
    { name: "Candidate", href: "#" },
  ];

  const countries = [
    { name: "India", flag: "🇮🇳" },
    { name: "USA", flag: "🇺🇸" },
    { name: "UK", flag: "🇬🇧" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* LOGO */}
          <a href="#" className="flex items-center">
            <img src={logo} alt="KaryaT Logo" className="h-10 w-auto" />
          </a>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 text-textDark hover:text-primary transition-all font-medium group"
              >
                {link.name}
                <img
                  src={arrowIcon}
                  alt="arrow"
                  className="w-3 h-3 opacity-100 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </a>
            ))}
          </nav>

          {/* RIGHT SECTION */}
          <div className="hidden md:flex items-center gap-4 relative">
            {/* COUNTRY SELECTOR */}
            <div className="relative">
              <button
                onClick={() => setCountryOpen(!countryOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary bg-white hover:bg-gray-50 transition shadow-sm"
              >
                <span>{selectedCountry.flag}</span>
                <span className="text-sm font-medium">
                  {selectedCountry.name}
                </span>
                <HiChevronDown className="w-4 h-4 text-gray-500" />
              </button>

              {/* DROPDOWN */}
              {countryOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-50">
                  {countries.map((country) => (
                    <div
                      key={country.name}
                      onClick={() => {
                        setSelectedCountry(country);
                        setCountryOpen(false);
                      }}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                    >
                      <span>{country.flag}</span>
                      {country.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LOGIN BUTTON */}
            <button className="btn-primary bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
              LOGIN
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg">
          <nav className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-textDark hover:text-primary transition-colors font-medium py-2"
              >
                {link.name}
              </a>
            ))}

            {/* Country Selector Mobile */}
            <div className="flex items-center gap-2 px-2 py-2">
              <span>{selectedCountry.flag}</span>
              <span>{selectedCountry.name}</span>
            </div>

            <button className="btn-primary bg-primary text-white px-6 py-2.5 rounded-full font-semibold text-sm mt-2">
              LOGIN
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
