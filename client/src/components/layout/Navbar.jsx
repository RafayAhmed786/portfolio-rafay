import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // SCROLL SPY
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => {
      if (section.id) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  // SCROLL BACKGROUND EFFECT
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <div className="text-white font-bold text-lg tracking-wide">
          Dev<span className="text-[var(--primary)]">Portfolio</span>
        </div>

        {/* LINKS */}
        <nav className="hidden md:flex gap-8 text-sm">

          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative transition ${
                activeSection === link.id
                  ? "text-[var(--primary)]"
                  : "text-gray-400"
              }`}
            >
              {link.label}

              {/* ACTIVE DOT */}
              {activeSection === link.id && (
                <span className="absolute -bottom-2 left-1/2 w-1.5 h-1.5 bg-[var(--primary)] rounded-full -translate-x-1/2" />
              )}
            </a>
          ))}

        </nav>

        {/* CTA */}
        <button className="px-4 py-2 rounded-lg bg-[var(--primary)] text-black text-sm font-medium hover:scale-105 transition">
          Hire Me
        </button>

      </div>
    </header>
  );
}

export default Navbar;