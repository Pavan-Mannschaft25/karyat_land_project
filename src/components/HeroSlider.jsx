import React, { useState, useEffect, useCallback } from "react";
import { heroSlides } from "../data/heroSlides";
import { HiCheckCircle, HiLocationMarker } from "react-icons/hi";
import { FaBriefcase, FaRupeeSign } from "react-icons/fa";
import profileImg from "../assets/images/candidate-icon.png";
import candidateImg from "../assets/images/candidate-photo.png";
import dashboardImg from "../assets/images/platform-dashboard.png";
import StatsBar from "../components/StatsBar";

const CandidateCard = () => (
  <div className="relative w-full h-110 max-w-sm">
    {/* MAIN PERSON IMAGE */}
    <img src={candidateImg} alt="candidate" className="w-full object-contain" />

    {/* INFO CARD */}
    <div className="absolute bottom-20 right-0 bg-white shadow-xl rounded-2xl p-4 w-72">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={profileImg}
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />
        <h3 className="font-bold text-md">Kavya Suresh</h3>
      </div>

      <p className="text-sm text-gray-600">
        Hi, I’m a Data Scientist Engineer with 6 Years of Experience.
      </p>
    </div>

    {/* STAR RATING */}
    <div className="absolute bottom-2 left-5 bg-white px-4 py-2 rounded-xl shadow-md flex gap-1">
      {Array(5)
        .fill()
        .map((_, i) => (
          <span key={i}>⭐</span>
        ))}
    </div>
  </div>
);

const DashboardCard = () => (
  <div className="w-full max-w-lg card-hover">
    <img
      src={dashboardImg}
      alt="Dashboard Preview"
      className="w-full h-auto rounded-3xl shadow-2xl object-cover"
    />
  </div>
);
const JobListCard = () => {
  // Data matching the image content precisely
  const jobs = [
    {
      id: 1,
      logo: "G",
      logoBg: "bg-blue-100 text-blue-600",
      title: "Senior Product Designer",
      company: "Google Pay",
      match: "98%",
      isHighMatch: true,
      location: "Bangalore",
      type: "Hybrid",
      salary: "30-50L",
      posted: "1min ago",
      border: "border-success",
    },
    {
      id: 2,
      logo: "C",
      logoBg: "bg-orange-100 text-orange-600",
      title: "Data Analyst",
      company: "CRED",
      match: "92%",
      isHighMatch: false,
      location: "Bangalore",
      type: "Hybrid",
      salary: "32-45L",
      posted: "1min ago",
      border: "border-primary",
    },
    {
      id: 3,
      logo: "W",
      logoBg: "bg-purple-100 text-purple-600",
      title: "Fullstack Developer",
      company: "Wipro",
      match: "95%",
      isHighMatch: false,
      location: "Bangalore",
      type: "Hybrid",
      salary: "21-38L",
      posted: "1min ago",
      border: "border-primary",
    },
    {
      id: 4,
      logo: "C",
      logoBg: "bg-teal-100 text-teal-600",
      title: "AI/ML Engineer",
      company: "Capgemini",
      match: "97%",
      isHighMatch: true,
      location: "Bangalore",
      type: "Hybrid",
      salary: "30-40L",
      posted: "1min ago",
      border: "border-primary",
    },
  ];

  return (
    <div className="w-full max-w-lg h-110 bg-primary rounded-3xl shadow-2xl p-5 relative">
      {/* Scrollable Container */}
      <div className="h-105 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {jobs.map((job) => (
          <div
            key={job.id}
            className={`bg-white rounded-2xl p-4 border-l-4 ${job.border} 
                        transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer`}
          >
            <div className="flex gap-4">
              {/* Left: Company Logo */}
              <div
                className={`w-12 h-12 rounded-xl ${job.logoBg} flex items-center justify-center font-bold text-lg shrink-0`}
              >
                {job.logo}
              </div>

              {/* Right: Content */}
              <div className="flex-1 flex flex-col justify-between">
                {/* Top Section: Title & Badge */}
                <div>
                  <div className="flex items-start justify-between mb-1 gap-2">
                    <h4 className="font-display font-bold text-textDark text-sm leading-tight">
                      {job.title}
                    </h4>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full shrink-0 ${
                        job.isHighMatch
                          ? "bg-gradient-to-r from-success to-emerald-400 text-white shadow-sm"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {job.match} Match
                    </span>
                  </div>
                  <p className="text-xs text-textMuted">{job.company}</p>
                </div>

                {/* Middle Section: Meta Tags */}
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-textMuted my-3">
                  <span className="flex items-center gap-1">
                    <HiLocationMarker className="w-3 h-3" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaBriefcase className="w-3 h-3" /> {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaRupeeSign className="w-3 h-3" /> {job.salary}
                  </span>
                </div>

                {/* Bottom Section: Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="text-xs text-textMuted">
                    Posted {job.posted}
                  </span>
                  <button className="bg-primary text-white text-xs px-4 py-1.5 rounded-lg font-semibold hover:bg-accent transition-colors focus:outline-none">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const totalSlides = heroSlides.length;
  const SLIDE_DURATION = 5000;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setProgress(0);
  }, [totalSlides]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 2;
      });
    }, SLIDE_DURATION / 50);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const renderVisual = (type) => {
    switch (type) {
      case "candidate":
        return <CandidateCard />;
      case "dashboard":
        return <DashboardCard />;
      case "jobs":
        return <JobListCard />;
      default:
        return null;
    }
  };

  return (
    <section className=" bg-lightBg min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 pattern-dots opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #0A3D3D 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="relative min-h-[500px]">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`transition-opacity duration-500 ${currentSlide === index ? "opacity-100 relative" : "opacity-0 absolute inset-0"}`}
            >
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 lg:py-20">
                <div className="order-2 lg:order-1">
                  <span
                    className="animate-fade-up inline-flex items-center gap-2 bg-primary text-white px-6 py-1.5 rounded-full text-sm font-semibold mb-6"
                    style={{ animationDelay: "0.1s" }}
                  >
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    {slide.badge}
                  </span>
                  <h1
                    className="animate-fade-up font-display text-4xl sm:text-2xl lg:text-4xl font-bold text-textDark leading-tight"
                    style={{ animationDelay: "0.2s" }}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className="animate-fade-up text-lg text-textMuted mb-8 max-w-lg"
                    style={{ animationDelay: "0.3s" }}
                  >
                    {slide.description}
                  </p>
                  <div
                    className="animate-fade-up"
                    style={{ animationDelay: "0.4s" }}
                  >
                    <button className="btn-primary bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg focus:outline-none">
                      {slide.buttonText}
                    </button>
                  </div>
                </div>
                <div
                  className="order-1 lg:order-2 flex justify-center lg:justify-end animate-slide-right"
                  style={{ animationDelay: "0.3s" }}
                >
                  {renderVisual(slide.type)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-start gap-3 pb-4">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-4 h-1 rounded-full transition-all ${currentSlide === i ? "bg-primary w-8" : "bg-gray-300"}`}
            />
          ))}
        </div>
      </div>
      <StatsBar />
    </section>
  );
};

export default HeroSlider;
