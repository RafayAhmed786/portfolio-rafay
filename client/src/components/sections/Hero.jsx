import { useEffect, useState } from "react";
import { userData } from "../../data/mockData";

function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-screen flex items-center overflow-hidden px-10">

      {/* 🔥 BACKGROUND GLOWS (DEPTH) */}
      <div className="absolute w-[600px] h-[600px] bg-[var(--primary)]/20 blur-[150px] rounded-full top-[-10%] left-[-10%]" />
      <div className="absolute w-[500px] h-[500px] bg-[var(--accent)]/10 blur-[150px] rounded-full bottom-[-10%] right-[-10%]" />

      {/* CONTENT */}
      <div
        className={`relative z-10 max-w-3xl transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >

        {/* NAME */}
        <h1 className="text-6xl md:text-7xl font-bold leading-tight text-white">
          I build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">
            modern web apps
          </span>
          <br />
          that feel alive.
        </h1>

        {/* TITLE */}
        <p className="mt-6 text-xl text-gray-300">
          {userData.title}
        </p>

        {/* BIO */}
        <p className="mt-5 text-gray-400 leading-relaxed max-w-xl">
          {userData.bio}
        </p>

        {/* CTA */}
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 rounded-xl bg-[var(--primary)] text-black font-medium hover:scale-105 transition">
            View Projects
          </button>

          <button className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition">
            Contact Me
          </button>
        </div>

        {/* SOCIAL */}
        <div className="mt-8 flex gap-6 text-sm text-gray-400">
          <a href={userData.socials.github}>GitHub</a>
          <a href={userData.socials.linkedin}>LinkedIn</a>
          <a href={userData.socials.twitter}>Twitter</a>
        </div>

      </div>

      {/* RIGHT SIDE VISUAL ENERGY */}
      <div className="absolute right-10 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/20 to-orange-500/10 blur-3xl rounded-full animate-pulse" />

    </section>
  );
}

export default Hero;