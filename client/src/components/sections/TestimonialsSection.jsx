import { testimonials } from "../../data/mockData";

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-32 md:py-40 px-6 text-white overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full top-10 left-10" />
      <div className="absolute w-[400px] h-[400px] bg-orange-500/10 blur-[150px] rounded-full bottom-10 right-10" />

      <div className="relative max-w-5xl mx-auto text-center">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Testimonials
        </h2>

        <p className="text-gray-400 mt-4">
          What clients say about my work
        </p>

        {/* GRID */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[var(--primary)]/40:border-white/20 hover:border-[var(--primary)]/40:scale-[1.02] transition border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-[var(--primary)]/40:bg-white/10 transition"
            >

              {/* MESSAGE */}
              <p className="text-gray-300 text-sm leading-relaxed">
                “{t.message}”
              </p>

              {/* NAME */}
              <div className="mt-6 text-left">
                <h4 className="text-white font-semibold">
                  {t.name}
                </h4>

                <p className="text-xs text-gray-400">
                  {t.role}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default TestimonialsSection;