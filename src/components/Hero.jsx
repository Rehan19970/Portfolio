import { motion } from "framer-motion";
import ParticlesBackground from "../components/ParticlesBackground";

function Hero() {
  return (
    <section
      id="home"
      className="hero d-flex align-items-center text-light position-relative overflow-hidden"
      style={{ minHeight: "70vh", background: "" }}
    >
      {/* 🔹 Particles Background */}
      <ParticlesBackground />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
          {/* 🔹 Left Side Text */}
          <div className="col-md-6">
            <motion.h1
              className="display-3 fw-bold mb-3 text-start"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                background: "linear-gradient(90deg, #00f5d4, #00c3ff, #00f5d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% 200%",
                animation: "gradientMove 4s ease infinite",
              }}
            >
              Hi, I’m Rehan
            </motion.h1>

            <motion.p
              className="lead mb-4 text-secondary text-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              I create interactive, animated & modern web experiences 🚀
            </motion.p>

            {/* 🔹 Buttons */}
            <motion.div
              className="d-flex gap-3 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              style={{
                marginTop: "20px",
              }}
            >
              {/* Projects Button */}
              <a
                href="#projects"
                className="btn btn-primary btn-lg"
                style={{
                  padding: "12px 28px",
                  borderRadius: "8px",
                  fontWeight: "500",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.querySelector("#projects");
                  section.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Projects
              </a>

              {/* Experience Button */}
              <a
                href="#experience"
                className="btn btn-outline-light btn-lg"
                style={{
                  padding: "12px 28px",
                  borderRadius: "8px",
                  fontWeight: "500",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.querySelector("#experience");
                  if (section) {
                    const yOffset = -80; // Navbar height
                    const y =
                      section.getBoundingClientRect().top +
                      window.pageYOffset +
                      yOffset;
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
              >
                Experience
              </a>
            </motion.div>
          </div>

          {/* 🔹 Right Side Empty */}
          <div className="col-md-6"></div>
        </div>
      </div>

      {/* 🔹 Responsive spacing fix */}
      <style>
        {`
          @media (max-width: 768px) {
            .hero {
              text-align: center !important;
              padding: 60px 20px !important;
            }

            .hero .d-flex {
              justify-content: center !important;
            }

            .hero .btn {
              width: auto !important;
              margin: 6px 0 !important; /* ✅ button gap fix */
              padding: 10px 22px !important; /* ✅ smaller padding */
              font-size: 15px !important;
            }

            .hero h1 {
              font-size: 2.2rem !important;
            }

            .hero p {
              font-size: 1rem !important;
            }
          }

          @media (max-width: 480px) {
            .hero .btn {
              padding: 8px 18px !important;
              font-size: 14px !important;
            }
          }
        `}
      </style>
    </section>
  );
}

export default Hero;
