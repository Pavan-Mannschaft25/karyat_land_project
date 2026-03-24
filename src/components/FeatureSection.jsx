import React from "react";
import {
  HiLightningBolt,
  HiShieldCheck,
  HiCalendar,
  HiChartBar,
  HiCurrencyRupee,
  HiClipboardCheck,
  HiRefresh,
  HiClock,
} from "react-icons/hi";
import BeyondStatus from "./BeyondStatus";

const FeatureSection = () => {
  const participants = [
    {
      icon: HiLightningBolt,
      title: "Enterprises",
      desc: "Hire faster through a verified recruiter network with AI-assisted shortlisting and outcome-based delivery.",
      btn: "Hire Talent",
      color: "primary",
    },
    {
      icon: HiShieldCheck,
      title: "Recruiter Network",
      desc: "Grow your recruiting business with access to enterprise demand, workflow tools and transparent payouts.",
      btn: "Join Network",
      color: "primary",
    },
    {
      icon: HiClipboardCheck,
      title: "Candidate",
      desc: "Get discovered by trusted recruiters & match to relevant roles with faster interview cycles.",
      btn: "Find Jobs",
      color: "primary",
    },
  ];

  const features = [
    {
      icon: HiLightningBolt,
      title: "AI Matching",
      desc: "Smart candidate matching",
      color: "primary",
    },
    {
      icon: HiShieldCheck,
      title: "Verified Network",
      desc: "Trusted recruiters",
      color: "accent",
    },
    {
      icon: HiCalendar,
      title: "Interview Coordination",
      desc: "Automated scheduling",
      color: "success",
    },
    {
      icon: HiChartBar,
      title: "Hiring Analytics",
      desc: "Data-driven insights",
      color: "primary",
    },
    {
      icon: HiCurrencyRupee,
      title: "Outcome-Based",
      desc: "Pay on success",
      color: "accent",
    },
    {
      icon: HiClipboardCheck,
      title: "Verified Candidates",
      desc: "Pre-screened talent",
      color: "success",
    },
    {
      icon: HiRefresh,
      title: "Integrations",
      desc: "ATS & HRIS sync",
      color: "primary",
    },
    {
      icon: HiClock,
      title: "Faster Hiring",
      desc: "Reduce time-to-hire",
      color: "accent",
    },
  ];

  return (
    <>
      {/* Participants Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-textDark mb-4">
              Multiple Participants.
              <br />
              <span className="text-accent">One Hiring Outcome.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {participants.map((item, idx) => (
              <div
                key={idx}
                className="reveal bg-lightBg rounded-xl p-8 card-hover border"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div
                  className={`w-14 h-14 bg-${item.color}/10 rounded-2xl flex items-center justify-center mb-6`}
                >
                  <item.icon className={`w-7 h-7 text-${item.color}`} />
                </div>
                <h3 className="font-display font-bold text-xl text-textDark mb-2">
                  {item.title}
                </h3>
                <p className="text-textMuted mb-6">{item.desc}</p>
                <button
                  className={`btn-primary bg-${item.color} text-white px-6 py-3 rounded-xl font-semibold focus:outline-none w-full`}
                >
                  {item.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="py-16 md:py-24 bg-lightBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <span className="inline-block text-primary font-semibold text-sm mb-4">
              PLATFORM FEATURES
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-textDark mb-4">
              Beyond Job Boards and Agencies.
            </h2>
            <p className="text-textMuted max-w-2xl mx-auto">
              Karyat combines AI-powered tools, a curated recruiter network and
              outcome-based delivery, so hiring teams move with confidence and
              speed.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="reveal bg-white rounded-2xl p-6 card-hover"
                style={{ transitionDelay: `${idx * 0.05}s` }}
              >
                <div
                  className={`w-10 h-10 bg-${feat.color}/10 rounded-xl flex items-center justify-center mb-4`}
                >
                  <feat.icon className={`w-5 h-5 text-${feat.color}`} />
                </div>
                <h4 className="font-semibold text-textDark mb-1">
                  {feat.title}
                </h4>
                <p className="text-sm text-textMuted">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BeyondStatus />
    </>
  );
};

export default FeatureSection;
