import { userData, skills } from "../../data/mockData";

function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-32 md:py-40 px-6 text-white overflow-hidden"
    >
      {/* BACKGROUND GLOW (SUBTLE) */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full top-10 left-10" />
      <div className="absolute w-[300px] h-[300px] bg-orange-500/10 blur-[120px] rounded-full bottom-10 right-10" />

      <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT TEXT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold">
            About{" "}
            <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-6 text-gray-400 leading-relaxed">
            {userData.bio}
          </p>

          <p className="mt-4 text-gray-500 text-sm leading-relaxed">
            I focus on building scalable MERN applications with clean UI/UX,
            performance optimization, and modern frontend architecture.
          </p>

          <div className="mt-6 text-sm text-gray-400">
            📍 {userData.location}
          </div>
        </div>

        {/* RIGHT SKILLS */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">
            Skills
          </h3>

          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm text-gray-300">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="w-full h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;