import React, { useEffect, useState, useMemo } from "react";
import flywheelImg from "../assets/images/accent-circle.png";

// Custom Hook for Media Queries
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    window.addEventListener("resize", listener);
    return () => window.removeEventListener("resize", listener);
  }, [matches, query]);
  return matches;
};

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "New Opportunities",
      desc: "Source roles from verified employers",
    },
    {
      num: "02",
      title: "Hiring Closure",
      desc: "Offer management & onboarding",
    },
    {
      num: "03",
      title: "Interview Coordination",
      desc: "Automated scheduling & prep",
    },
    {
      num: "04",
      title: "AI Prescreening",
      desc: "Smart filtering & candidate ranking",
    },
    { num: "05", title: "Role Inputs", desc: "Deep requirement mapping" },
    {
      num: "06",
      title: "Continuous Feedback",
      desc: "Data loops that improve every cycle",
    },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Configuration
  const TOTAL_STEPS = steps.length;
  const ANIMATION_DURATION = 9; // seconds for one full rotation
  const STEP_INTERVAL = (ANIMATION_DURATION / TOTAL_STEPS) * 1000;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TOTAL_STEPS);
    }, STEP_INTERVAL);
    return () => clearInterval(interval);
  }, [STEP_INTERVAL]);

  // Calculate positions dynamically (Clockwise starting from Top)
  // 0 deg = Right, -90 deg = Top.
  // We want 0 index at Top (-90), so formula is: (Index * 60) - 90
  const positions = useMemo(() => {
    return steps.map((_, i) => {
      const angle = (i * (360 / TOTAL_STEPS) - 90) * (Math.PI / 180);
      const radius = 42; // % of container
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      return { left: `${x}%`, top: `${y}%` };
    });
  }, [steps]);

  return (
    <section className="py-20 md:py-32 bg-[#f8fafc] relative overflow-hidden font-body">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-16 relative z-10">
        <p className="text-primary font-semibold text-sm mb-3 tracking-widest uppercase">
          How It Works
        </p>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-textDark mb-4">
          The Data-Driven Hiring Flywheel
        </h2>
        <p className="text-textMuted max-w-2xl mx-auto text-lg">
          Each cycle feeds the next – making every hire smarter than the last
        </p>
      </div>

      {/* Mobile View: Clean Vertical List */}
      <div className="md:hidden max-w-md mx-auto px-4 space-y-4">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`bg-white p-6 rounded-2xl border transition-all duration-300 ${
              activeStep === i
                ? "border-primary shadow-lg scale-[1.02]"
                : "border-border opacity-70"
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${
                  activeStep === i
                    ? "bg-primary text-white"
                    : "bg-lightBg text-primary"
                }`}
              >
                {step.num}
              </div>
              <div>
                <h4 className="font-display font-bold text-textDark">
                  {step.title}
                </h4>
                <p className="text-sm text-textMuted">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View: Orbit System */}
      <div className="hidden md:block relative max-w-6xl mx-auto h-[600px]">
        {/* 1. Background Decorative Elements */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[75%] h-[75%]">
            {/* The Orbit Ring Image */}
            <img
              src={flywheelImg}
              alt="Flywheel Orbit"
              className="w-full h-full object-contain opacity-20"
            />
            {/* Center Gradient Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl"></div>
          </div>
        </div>

        {/* 2. Center Hub */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="relative">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-primary to-accent text-white flex flex-col items-center justify-center text-2xl font-display font-bold shadow-2xl z-10 relative">
              <span>Karyat</span>
            </div>
            {/* Pulse effect */}
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping z-0"></div>
          </div>
        </div>

        {/* 3. Orbiting Dot (Synchronized Animation) */}
        <div
          className="absolute top-1/2 left-1/2 w-0 h-0 z-30"
          style={{
            animation: `orbitSpin ${ANIMATION_DURATION}s linear infinite`,
            transformOrigin: "center center",
          }}
        >
          <div
            className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_5px_rgba(16,185,129,0.6)]"
            style={{ transform: "translate(-50%, -50%) translateX(250px)" }}
          />
        </div>

        {/* 4. Step Cards */}
        {steps.map((step, i) => (
          <div
            key={i}
            className="absolute w-64 transition-all duration-500 ease-out z-10"
            style={{
              ...positions[i],
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className={`bg-white rounded-2xl p-5 border transition-all duration-300 backdrop-blur-sm ${
                activeStep === i
                  ? "shadow-2xl scale-110 border-primary"
                  : "shadow-md border-border opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                    activeStep === i
                      ? "bg-primary text-white"
                      : "bg-lightBg text-primary"
                  }`}
                >
                  {step.num}
                </div>
                <div>
                  <h4 className="font-display font-bold text-textDark text-md mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-textMuted leading-snug">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
