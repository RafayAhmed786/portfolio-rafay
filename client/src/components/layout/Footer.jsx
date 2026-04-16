import { userData } from "../../data/mockData";

function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[400px] h-[400px] bg-[var(--primary)]/10 blur-[150px] rounded-full bottom-0 left-0" />
      <div className="absolute w-[300px] h-[300px] bg-[var(--accent)]/10 blur-[150px] rounded-full top-0 right-0" />

      <div className="relative max-w-6xl mx-auto px-6 py-12">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold">
              {userData.name}
            </h2>

            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              {userData.bio}
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-sm text-gray-300 mb-4">Quick Links</h3>

            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-[var(--primary)] transition">Home</a></li>
              <li><a href="#about" className="hover:text-[var(--primary)] transition">About</a></li>
              <li><a href="#projects" className="hover:text-[var(--primary)] transition">Projects</a></li>
              <li><a href="#contact" className="hover:text-[var(--primary)] transition">Contact</a></li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-sm text-gray-300 mb-4">Connect</h3>

            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <a href={userData.socials.github} className="hover:text-[var(--primary)] transition">
                GitHub
              </a>
              <a href={userData.socials.linkedin} className="hover:text-[var(--primary)] transition">
                LinkedIn
              </a>
              <a href={userData.socials.twitter} className="hover:text-[var(--primary)] transition">
                Twitter
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} {userData.name}. All rights reserved.
          </p>

          <p className="mt-2 md:mt-0">
            Built with MERN Stack ⚡
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;