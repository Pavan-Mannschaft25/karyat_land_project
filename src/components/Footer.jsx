import React from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0C] text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-12">
          {/* LEFT BRAND */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Karyat</h2>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Recruitment Reimagined -Where AI, Data & Human Expertise Converge
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-5 text-xl text-gray-400">
              <FaFacebookF className="cursor-pointer hover:text-white transition" />
              <FaXTwitter className="cursor-pointer hover:text-white transition" />
              <FaLinkedinIn className="cursor-pointer hover:text-white transition" />
            </div>
          </div>

          {/* PLATFORM */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Enterprise</li>
              <li>Recruiters</li>
              <li>Jobseekers</li>
            </ul>
          </div>

          {/* SOLUTIONS */}
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>AI Recruiting</li>
              <li>Talent Sourcing</li>
              <li>Candidate Experience</li>
              <li>Candidate Onboarding</li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Hire Developers</li>
              <li>Hire Teams</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <HiOutlinePhone /> +91 7899793657
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineMail /> info@karyat.in
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>Copyright @ 2026 KaryaT. All rights reserved Terms.</p>

          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-white">
              Privacy Policy
            </span>
            <span className="cursor-pointer hover:text-white">
              Terms of Use
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
