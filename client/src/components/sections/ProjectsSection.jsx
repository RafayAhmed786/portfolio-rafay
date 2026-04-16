import { projects } from "../../data/mockData";

function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 md:py-40 px-6 text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full top-10 left-10" />
      <div className="absolute w-[400px] h-[400px] bg-orange-500/10 blur-[140px] rounded-full bottom-10 right-10" />

      <div className="relative max-w-6xl mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Featured{" "}
          <span className="text-cyan-400">Projects</span>
        </h2>

        <p className="text-center text-gray-400 mt-4">
          A collection of things I’ve built with MERN stack
        </p>

        {/* GRID */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[var(--primary)]:border-white/20 hover:border-[var(--primary)]:scale-[1.02] transition p-5 hover:border-[var(--primary)]:bg-white/10 transition duration-300"
            >

              {/* IMAGE */}
              <div className="h-40 rounded-xl bg-black/30 mb-4 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:border-[var(--primary)]:scale-105 transition duration-300"
                />
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>

              {/* DESC */}
              <p className="text-sm text-gray-400 mt-2">
                {project.description}
              </p>

              {/* TECH */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* LINKS */}
              <div className="flex justify-between mt-5 text-sm">
                <a
                  href={project.live}
                  target="_blank"
                  className="text-cyan-400 hover:border-[var(--primary)]:underline"
                >
                  Live
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  className="text-gray-400 hover:border-[var(--primary)]:text-white transition"
                >
                  Code
                </a>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;