import { skills } from "../../data/mockData";

function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-32 md:py-40 px-6 text-white overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full top-10 right-10" />
      <div className="absolute w-[350px] h-[350px] bg-orange-500/10 blur-[140px] rounded-full bottom-10 left-10" />

      <div className="relative max-w-5xl mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          My{" "}
          <span className="text-cyan-400">Skills</span>
        </h2>

        <p className="text-center text-gray-400 mt-4">
          Technologies I use to build modern web applications
        </p>

        {/* SKILLS GRID */}
        <div className="mt-12 space-y-6">

          {skills.map((skill, i) => (
            <div key={i}>

              {/* LABEL */}
              <div className="flex justify-between text-sm text-gray-300 mb-2">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>

              {/* BAR BACKGROUND */}
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                {/* BAR FILL */}
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default SkillsSection;