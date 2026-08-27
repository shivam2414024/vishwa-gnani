export default function PillarsSection() {
  const pillars = [
    {
      title: "Vision",
      tag: "OUR VISION",
      icon: "👁️",
      description:
        "To build an inclusive, educated, empowered and compassionate society where every individual has the opportunity to live with dignity, equality and hope.",
    },
    {
      title: "Mission",
      tag: "OUR MISSION",
      icon: "🎯",
      description:
        "Viswagnani Seva Trust is committed to serving society through education, community development, social welfare, skill development and support for economically and socially disadvantaged communities. We strive to create sustainable opportunities and encourage individuals to become responsible and contributing members of society.",
    },
    {
      title: "Objectives",
      tag: "CORE OBJECTIVE",
      icon: "📌",
      description:
        "To promote cultural, social and educational activities for community development.",
    },
    {
      title: "Community Empowerment",
      tag: "PILLAR",
      icon: "🤝",
      description:
        "Fostering local engagement, youth development, and socio-economic support across rural and urban communities.",
    },
    {
      title: "Sustainable Impact",
      tag: "PILLAR",
      icon: "🌱",
      description:
        "Creating structured, transparent, and long-term programs designed to enable self-reliance and lasting growth.",
    },
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Pillars & Objectives
          </h2>
          <p className="mt-3 text-base text-gray-500">
            Governed by structured trust statutes for transparent community impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl border border-gray-200 bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                index === 1 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}