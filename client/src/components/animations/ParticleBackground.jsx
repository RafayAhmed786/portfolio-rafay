import { useEffect, useRef } from "react";
import * as THREE from "three";

function ParticleBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ================= SCENE =================
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    // ================= PARTICLES =================
    const count = 2000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      size: 0.02,
      color: Math.random() > 0.5 ? 0x22d3ee : 0xfb923c,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // ================= ANIMATION =================
    let time = 0;
    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      time += 0.01;

      particles.rotation.y += 0.001;

      renderer.render(scene, camera);
    };

    animate();

    // ================= RESIZE =================
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };

    window.addEventListener("resize", handleResize);

    // ================= CLEANUP (SAFE FIX) =================
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);

      // ❌ DO NOT assume mountRef still exists
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-20 bg-black pointer-events-none" ref={mountRef} />
  );
}

export default ParticleBackground;  