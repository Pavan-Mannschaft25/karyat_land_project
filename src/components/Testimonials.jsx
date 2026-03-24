import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      initials: "RS",
      name: "Rahul Sharma",
      role: "FOUNDER",
      tag: "ENTERPRISE",
      color: "primary",
      quote:
        "Karyat didn't just find us a developer. They found us the person who built our entire product. That is not hiring - that is magic.",
    },
    {
      initials: "VN",
      name: "Vijay Nair",
      role: "INDEPENDENT RECRUITER",
      tag: "RECRUITER",
      color: "primary",
      quote:
        "The transparency and quality of mandates is incomparable. I earn more, place faster and actually enjoy recruitment again.",
    },
    {
      initials: "AK",
      name: "Ananya Krishnan",
      role: "SENIOR ANALYST",
      tag: "CANDIDATE",
      color: "primary",
      quote:
        "Karyat found my dream role in just 6 days. I finally feel like I found my Karya - work that genuinely means something.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-primary font-semibold text-sm mb-4">
            PARTICIPANT STORIES
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-textDark">
            Real <span className="text-accent">People.</span> Real{" "}
            <span className="text-accent">Results.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="reveal bg-lightBg rounded-3xl p-8 card-hover"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-full bg-${t.color} flex items-center justify-center text-white font-bold text-lg`}
                >
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-textDark">{t.name}</h4>
                  <p className="text-sm text-textMuted">{t.role}</p>
                  <span
                    className={`text-xs bg-${t.color}/10 text-${t.color} px-2 py-0.5 rounded`}
                  >
                    {t.tag}
                  </span>
                </div>
              </div>
              <p className="text-textMuted italic leading-relaxed">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
