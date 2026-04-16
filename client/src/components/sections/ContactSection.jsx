import { userData } from "../../data/mockData";

function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-32 md:py-40 px-6 text-white overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full top-10 right-10" />
      <div className="absolute w-[400px] h-[400px] bg-orange-500/10 blur-[150px] rounded-full bottom-10 left-10" />

      <div className="relative max-w-3xl mx-auto text-center">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Let’s{" "}
          <span className="text-cyan-400">Work Together</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Have a project in mind? Let’s build something amazing.
        </p>

        {/* EMAIL CARD */}
        <div className="mt-12 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition backdrop-blur-xl border border-white/10 hover:border-white/20 hover:scale-[1.02] transition border border-white/10 rounded-2xl p-8 backdrop-blur-xl">

          <p className="text-gray-300 text-sm mb-4">
            You can reach me directly at:
          </p>

          <a
            href={`mailto:${userData.email}`}
            className="text-xl md:text-2xl text-[var(--primary)] font-semibold hover:underline"
          >
            {userData.email}
          </a>

          {/* BUTTON */}
          <div className="mt-8">
            <button className="px-6 py-3 rounded-xl bg-[var(--primary)] text-black font-medium hover:scale-105 transition">
              Send Message
            </button>
          </div>

        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-10 flex justify-center gap-6 text-sm text-gray-400">
          <a href={userData.socials.github} className="hover:text-white transition">
            GitHub
          </a>
          <a href={userData.socials.linkedin} className="hover:text-white transition">
            LinkedIn
          </a>
          <a href={userData.socials.twitter} className="hover:text-white transition">
            Twitter
          </a>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;