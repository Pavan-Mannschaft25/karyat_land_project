import React from "react";
import { HiLocationMarker } from "react-icons/hi";

const JobsPreview = () => {
  const jobs = [
    {
      company: "G",
      name: "GOOGLE PAY",
      title: "Senior Product Designer",
      match: "98%",
      salary: "₹30-50L",
    },
    {
      company: "C",
      name: "CRED",
      title: "Data Analyst",
      match: "92%",
      salary: "₹32-45L",
    },
    {
      company: "I",
      name: "INFOSYS",
      title: "Fullstack Developer",
      match: "95%",
      salary: "₹21-38L",
    },
    {
      company: "W",
      name: "WIPRO",
      title: "Oracle Engineer",
      match: "91%",
      salary: "₹20-25L",
    },
    {
      company: "C",
      name: "CAPGEMINI",
      title: "AI/ML Engineer",
      match: "97%",
      salary: "₹30-40L",
    },
  ];

  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-sm font-semibold text-gray-500 tracking-wide">
              THE PLATFORM
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Open Roles Right Now
            </h2>
          </div>

          <button className="bg-teal-900 text-white px-6 py-3 rounded-xl font-semibold">
            Browse all Jobs
          </button>
        </div>

        {/* Job List */}
        <div className="space-y-5">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-white px-6 py-5 rounded-xl border border-gray-200"
            >
              {/* LEFT */}
              <div className="flex items-center gap-4 w-[35%]">
                <div className="w-12 h-12 bg-teal-900 text-white flex items-center justify-center rounded-xl font-bold">
                  {job.company}
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-semibold tracking-wide">
                    {job.name}
                  </p>
                  <h4 className="font-semibold text-gray-900">{job.title}</h4>
                </div>
              </div>

              {/* CENTER */}
              <div className="hidden md:flex items-center justify-center gap-3 w-[40%]">
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm text-teal-900">
                  Bangalore
                </span>
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm text-teal-900">
                  Hybrid
                </span>
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm text-teal-900">
                  {job.salary}
                </span>
              </div>

              {/* RIGHT */}
              <div className="w-[25%] text-right">
                <p className="font-semibold text-gray-900">{job.match} Match</p>
                <p className="text-xs text-gray-400">Post 1min ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobsPreview;
