import ParticleBackground from "../../components/animations/ParticleBackground";

import Hero from "../../components/sections/Hero";
import AboutSection from "../../components/sections/AboutSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import SkillsSection from "../../components/sections/SkillsSection";
import ExperienceSection from "../../components/sections/ExperienceSection";
import TestimonialsSection from "../../components/sections/TestimonialsSection";
import ContactSection from "../../components/sections/ContactSection";
import FadeIn from "../../components/animations/FadeIn";


function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <ParticleBackground />

      <div className="relative z-10">
        <FadeIn>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
        
        </FadeIn>
      </div>
    </div>
  );
}

export default Home;