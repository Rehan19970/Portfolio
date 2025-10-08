import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine); // slim build for performance
  }, []);

  const isMobile = window.innerWidth < 768; // ✅ detect mobile screen

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true },
        background: { color: "transparent" },
        fpsLimit: 50, // smooth motion, no lag
        detectRetina: true,
        particles: {
          number: {
            value: isMobile ? 25 : 90, // ✅ mobile: fewer, desktop: more
            density: { enable: true, area: 800 },
          },
          color: { value: "#00f5d4" },
          links: {
            enable: true,
            color: "#3a4949ff",
            distance: isMobile ? 80 : 130, // ✅ tighter links on mobile
            opacity: 0.3,
          },
          move: {
            enable: true,
            speed: isMobile ? 0.6 : 1.2, // ✅ smooth speed on both
            outModes: "out",
          },
          size: {
            value: { min: 1, max: isMobile ? 2 : 4 }, // ✅ small on mobile
          },
          opacity: { value: 0.4 },
        },
        interactivity: {
          events: {
            onHover: { enable: false },
            onClick: { enable: false },
          },
        },
      }}
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
    />
  );
}
