const StatsBar = () => {
  const stats = [
    {
      value: "24-48Hr",
      label: "SHORTLIST DELIVERY",
      sub: "From role post to shortlist",
    },
    { value: "10K+", label: "ACTIVE RECRUITERS", sub: "Verified network" },
    { value: "500K+", label: "CANDIDATES", sub: "Across all functions" },
    { value: "95%", label: "PLACEMENT SUCCESS", sub: "12-month retention" },
    { value: "₹0", label: "UNTIL YOU HIRE", sub: "Pay on success only" },
  ];

  return (
    <section className="bg-primary py-4 md:py-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 text-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`py-4 ${
                index !== stats.length - 1 ? "md:border-r border-white/30" : ""
              }`}
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-white/80">{stat.label}</p>
              <p className="text-xs text-white/60 mt-1 hidden md:block">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
