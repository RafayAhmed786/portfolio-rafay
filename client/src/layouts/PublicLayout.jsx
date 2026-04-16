import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ParticleBackground from "../components/animations/ParticleBackground";

function PublicLayout() {
  return (
    <div className="relative text-white min-h-screen overflow-hidden">
      
      {/* 🔥 Background */}
      <ParticleBackground />

      <div className="relative z-10">
        <Navbar />
        <main className="pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default PublicLayout;