import React, { useEffect } from "react";
import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import StatsBar from "../components/StatsBar";
import FeatureSection from "../components/FeatureSection";
import HowItWorks from "../components/HowItWorks";
import JobsPreview from "../components/JobsPreview";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import WorkflowSection from "../components/WorkflowSection ";

const Home = () => {
  // Simple scroll reveal logic
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 },
    );

    reveals.forEach((el) => observer.observe(el));

    return () => reveals.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="bg-lightBg">
      <Header />
      <HeroSlider />
      {/* <StatsBar /> */}
      <FeatureSection />
      <HowItWorks />
      <WorkflowSection />
      <JobsPreview />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;
