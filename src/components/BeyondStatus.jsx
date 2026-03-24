const BeyondStatus = () => {
  const stats = [
    {
      value: "24 – 48 Hours",
      label: "Shortlist Delivery",
    },
    {
      value: "10,000+",
      label: "Recruiters",
    },
    {
      value: "500,000+",
      label: "Candidates",
    },
  ];

  return (
    <div className="bg-[#0F5C56] rounded-2xl px-6 py-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 text-center text-white">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`py-4 ${
              index !== stats.length - 1 ? "md:border-r border-white/30" : ""
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
              {item.value}
            </h2>
            <p className="text-sm mt-2 tracking-widest uppercase text-white/80">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BeyondStatus;
