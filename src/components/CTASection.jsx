import React from "react";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="reveal">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Recruitment Reimagined
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Where AI, Data & Human Expertise Converge
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/90">
              Hire Talent
            </button>
            <button className="btn-primary bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10">
              Join Recruiter Network
            </button>
            <button className="btn-primary bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10">
              Find Jobs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
