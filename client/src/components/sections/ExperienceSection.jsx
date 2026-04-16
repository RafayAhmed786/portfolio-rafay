import { experience } from "../../data/mockData";

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-32 md:py-40 px-6 text-white overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full top-10 left-10" />
      <div className="absolute w-[400px] h-[400px] bg-orange-500/10 blur-[150px] rounded-full bottom-10 right-10" />

      <div className="relative max-w-4xl mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Experience
        </h2>

        <p className="text-center text-gray-400 mt-4">
          My professional journey so far
        </p>

        {/* TIMELINE */}
        <div className="mt-16 relative border-l border-white/10 pl-6 space-y-10">

          {experience.map((exp, i) => (
            <div key={i} className="relative">

              {/* DOT */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 bg-[var(--primary)] rounded-full shadow-lg shadow-cyan-400/30" />

              {/* CONTENT */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition">

                <h3 className="text-xl font-semibold text-white">
                  {exp.role}
                </h3>

                <p className="text-sm text-[var(--primary)]  mt-1">
                  {exp.company}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {exp.duration}
                </p>

                <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                  {exp.description}
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;