// import React, { useState, useEffect } from "react";
// import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
// import logo from "../assets/images/logo-k.png";
// import arrowIcon from "../assets/images/hero-pattern.png";

// const Header = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [countryOpen, setCountryOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [selectedCountry, setSelectedCountry] = useState({
//     name: "India",
//     flag: "🇮🇳",
//   });

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.pageYOffset > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // const navLinks = [
//   //   { name: "Platform", href: "#" },
//   //   { name: "Enterprise", href: "#" },
//   //   { name: "Recruiter Network", href: "#" },
//   //   { name: "Candidate", href: "#" },
//   // ];
//   const navLinks = [
//     {
//       name: "Platform",
//       dropdown: ["Assisted AI", "Agentic AI", "Embedded AI"],
//     },
//     {
//       name: "Enterprise",
//       dropdown: [
//         "Hire Faster",
//         "Verified Recruiter Network",
//         "Outcome-based Hiring",
//       ],
//     },
//     {
//       name: "Recruiter Network",
//       dropdown: [
//         "Access Enterprise Demand",
//         "Collaborative Workflows",
//         "Transparent Payouts",
//       ],
//     },
//     {
//       name: "Candidate",
//       dropdown: ["Verified Profile", "AI Matching", "Faster Interviews"],
//     },
//   ];

//   const countries = [
//     { name: "India", flag: "🇮🇳" },
//     { name: "USA", flag: "🇺🇸" },
//     { name: "UK", flag: "🇬🇧" },
//   ];

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16 md:h-20">
//           {/* LOGO */}
//           <a href="#" className="flex items-center">
//             <img src={logo} alt="KaryaT Logo" className="h-10 w-auto" />
//           </a>

//           {/* NAV */}
//           {/* <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className="flex items-center gap-2 text-textDark hover:text-primary transition-all font-medium group"
//               >
//                 {link.name}
//                 <img
//                   src={arrowIcon}
//                   alt="arrow"
//                   className="w-3 h-3 opacity-100 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
//                 />
//               </a>
//             ))}
//           </nav> */}
//           <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <div
//                 key={link.name}
//                 className="relative"
//                 onMouseEnter={() => setActiveDropdown(link.name)}
//                 onMouseLeave={() => setActiveDropdown(null)}
//               >
//                 {/* NAV ITEM */}
//                 <button className="flex items-center gap-2 text-textDark hover:text-primary transition-all font-medium group">
//                   {link.name}{" "}
//                   <img
//                     src={arrowIcon}
//                     alt="arrow"
//                     className="w-3 h-3 opacity-100 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
//                   />
//                   {/* <HiChevronDown className="w-4 h-4 group-hover:rotate-180 transition" /> */}
//                 </button>

//                 {/* DROPDOWN */}
//                 {activeDropdown === link.name && (
//                   <div className="absolute left-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-xl p-2 z-50">
//                     {link.dropdown.map((item, index) => (
//                       <div
//                         key={index}
//                         className="px-4 py-2 text-sm hover:bg-gray-100 rounded-lg cursor-pointer transition"
//                       >
//                         {item}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </nav>

//           {/* RIGHT SECTION */}
//           <div className="hidden md:flex items-center gap-4 relative">
//             {/* COUNTRY SELECTOR */}
//             <div className="relative">
//               <button
//                 onClick={() => setCountryOpen(!countryOpen)}
//                 className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary bg-white hover:bg-gray-50 transition shadow-sm"
//               >
//                 <span>{selectedCountry.flag}</span>
//                 <span className="text-sm font-medium">
//                   {selectedCountry.name}
//                 </span>
//                 <HiChevronDown className="w-4 h-4 text-gray-500" />
//               </button>

//               {/* DROPDOWN */}
//               {countryOpen && (
//                 <div className="absolute right-0 mt-2 w-36 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-50">
//                   {countries.map((country) => (
//                     <div
//                       key={country.name}
//                       onClick={() => {
//                         setSelectedCountry(country);
//                         setCountryOpen(false);
//                       }}
//                       className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
//                     >
//                       <span>{country.flag}</span>
//                       {country.name}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* LOGIN BUTTON */}
//             <button className="btn-primary bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
//               LOGIN
//             </button>
//           </div>

//           {/* MOBILE MENU BUTTON */}
//           <button
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? (
//               <HiX className="w-6 h-6" />
//             ) : (
//               <HiMenu className="w-6 h-6" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-white border-t border-border shadow-lg">
//           <nav className="flex flex-col p-4 gap-3">
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className="text-textDark hover:text-primary transition-colors font-medium py-2"
//               >
//                 {link.name}
//               </a>
//             ))}

//             {/* Country Selector Mobile */}
//             <div className="flex items-center gap-2 px-2 py-2">
//               <span>{selectedCountry.flag}</span>
//               <span>{selectedCountry.name}</span>
//             </div>

//             <button className="btn-primary bg-primary text-white px-6 py-2.5 rounded-full font-semibold text-sm mt-2">
//               LOGIN
//             </button>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
import logo from "../assets/images/logo-k.png";
import arrowIcon from "../assets/images/hero-pattern.png";
import indiaFlag from "../assets/images/IN.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);

  // Desktop hover state
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Mobile accordion state (stores the name of the open accordion)
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);

  const [selectedCountry, setSelectedCountry] = useState({
    name: "India",
    flag: indiaFlag,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      name: "Platform",
      dropdown: ["Assisted AI", "Agentic AI", "Embedded AI"],
    },
    {
      name: "Enterprise",
      dropdown: [
        "Hire Faster",
        "Verified Recruiter Network",
        "Outcome-based Hiring",
      ],
    },
    {
      name: "Recruiter Network",
      dropdown: [
        "Access Enterprise Demand",
        "Collaborative Workflows",
        "Transparent Payouts",
      ],
    },
    {
      name: "Candidate",
      dropdown: ["Verified Profile", "AI Matching", "Faster Interviews"],
    },
  ];

  const countries = [
    { name: "India", flag: "🇮🇳" },
    { name: "USA", flag: "🇺🇸" },
    { name: "UK", flag: "🇬🇧" },
  ];

  // Toggle accordion for mobile
  const toggleMobileDropdown = (name) => {
    setMobileActiveDropdown(mobileActiveDropdown === name ? null : name);
  };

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

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* NAV ITEM */}
                <button className="flex items-center gap-1 text-textDark hover:text-primary transition-all font-medium group">
                  {link.name}
                  {/* <HiChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeDropdown === link.name ? "rotate-180" : ""
                    }`}
                  /> */}
                  <img
                    src={arrowIcon}
                    alt="arrow"
                    className="ml-1 w-3 h-3 opacity-100 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                  />
                </button>

                {/* DESKTOP DROPDOWN */}
                <div
                  className={`absolute left-0 top-full mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-2xl p-2 z-50 transition-all duration-200 origin-top ${
                    activeDropdown === link.name
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible"
                  }`}
                >
                  {link.dropdown.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg transition"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* RIGHT SECTION (Desktop) */}
          <div className="hidden md:flex items-center gap-4 relative">
            {/* COUNTRY SELECTOR */}
            <div className="relative">
              <button
                onClick={() => setCountryOpen(!countryOpen)}
                onBlur={() => setTimeout(() => setCountryOpen(false), 100)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition shadow-sm"
              >
                <img
                  src={selectedCountry.flag}
                  alt={selectedCountry.name}
                  className="w-5 h-5 rounded-sm"
                />
                <span className="text-sm font-medium text-gray-700">
                  {selectedCountry.name}
                </span>
                <HiChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform ${
                    countryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* COUNTRY DROPDOWN */}
              {countryOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50">
                  {countries.map((country) => (
                    <div
                      key={country.name}
                      onClick={() => {
                        setSelectedCountry(country);
                        setCountryOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition"
                    >
                      <img
                        src={country.flag}
                        alt={country.name}
                        className="w-5 h-5 rounded-sm"
                      />
                      <span className="text-sm text-gray-700">
                        {country.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LOGIN BUTTON */}
            <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
              LOGIN
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <HiX className="w-6 h-6 text-gray-700" />
            ) : (
              <HiMenu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg pb-4">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-gray-50">
                {/* Mobile Top Level Button */}
                <button
                  className="w-full flex items-center justify-between px-4 py-3 text-textDark font-medium"
                  onClick={() => toggleMobileDropdown(link.name)}
                >
                  {link.name}
                  <HiChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                      mobileActiveDropdown === link.name ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Mobile Dropdown Content (Accordion) */}
                {mobileActiveDropdown === link.name && (
                  <div className="bg-gray-50 px-4 py-2 flex flex-col gap-1">
                    {link.dropdown.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="block py-2 px-2 text-sm text-gray-600 hover:text-primary"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Country & Login Section */}
            <div className="px-4 pt-4 mt-2 border-t border-gray-100 flex flex-col gap-4">
              <div className="flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{selectedCountry.flag}</span>
                  <span className="text-sm font-medium">
                    {selectedCountry.name}
                  </span>
                </div>
                {/* Simple country switcher for mobile buttons can be added here if needed, 
                    or just display current selection */}
              </div>

              <button className="w-full bg-primary text-white px-6 py-3 rounded-lg font-semibold text-sm">
                LOGIN
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
