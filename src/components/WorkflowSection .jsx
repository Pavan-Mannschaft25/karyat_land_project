import React from "react";

const WorkflowSection = () => {
  const steps = [
    { num: "01", title: "Create Job" },
    { num: "02", title: "Activate Recruiter Network" },
    { num: "03", title: "Receive Candidate Submissions" },
    { num: "04", title: "AI Ranking + Human Review" },
    { num: "05", title: "Interview Coordination" },
    { num: "06", title: "Hire" },
  ];

  return (
    <section className="bg-[#0b5c57] text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm tracking-widest uppercase text-white/70 mb-4">
            See Karyat in Action
          </p>

          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
            From job creation <br />
            to hiring closure <br />
            in one connected <br />
            workflow.
          </h2>

          <p className="text-white/80 max-w-lg mb-8">
            Activate the recruiter network, review AI ranked candidates,
            coordinate interviews and move from shortlist to hire without
            fragmented tools.
          </p>

          <button className="bg-white text-[#0b5c57] px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition">
            See the Platform
          </button>
        </div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border border-white/30 rounded-2xl p-6 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all"
            >
              <p className="text-sm text-white/70 mb-4">{step.num}</p>
              <h4 className="text-lg font-medium leading-snug">{step.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
