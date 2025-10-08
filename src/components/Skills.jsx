import { motion } from "framer-motion";

const skills = [
  { title: "React.Js Developer", icon: "/icons/react.png.png" },
  { title: "Next.Js Developer", icon: "/icons/next.png.png" },
  { title: "Node Developer", icon: "/icons/node.png.png" },
  { title: "Three.Js Developer", icon: "/icons/three.png.png" },
];

function Skills() {
  return (
    <section
      id="skills"
      style={{ padding: "60px 20px" }}
    >
      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap", // 👈 mobile par wrap
          flexDirection: "row", // 👈 sab cards ek line me
        }}
      >
        {skills.map((skill, index) => {
          const [first, second] = skill.title.split(" ");
          return (
            <motion.div
              key={index}
              style={{
                width: "calc(25% - 22.5px)", // 👈 4 cards ek line me, gap ke hisaab se adjust
                minWidth: "220px",          // 👈 mobile par responsive
                transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
                flexShrink: 0,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                rotateX: 8,
                rotateY: -8,
                scale: 1.1,
                transition: { type: "spring", stiffness: 200, damping: 15 },
              }}
            >
              {/* Gradient border wrapper */}
              <div
                style={{
                  width: "100%",
                  padding: "2px",
                  borderRadius: "20px",
                  background:
                    "linear-gradient(90deg, #00f5d4, #9b5de5, #f15bb5, #fee440)",
                  boxShadow: "0px 8px 20px rgba(0,0,0,0.5)",
                }}
              >
                {/* Inner Card */}
                <div
                  style={{
                    background: "#1a1a2e",
                    borderRadius: "20px",
                    padding: "40px 30px",
                    minHeight: "280px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-evenly",
                  }}
                >
                  <img
                    src={skill.icon}
                    alt={skill.title}
                    style={{
                      width: "64px",
                      height: "64px",
                      objectFit: "contain",
                      marginBottom: "15px",
                    }}
                  />
                  <h3
                    style={{
                      color: "#fff",
                      fontSize: "20px",
                      fontWeight: "bold",
                      textAlign: "center",
                      fontFamily: "'Poppins', sans-serif",
                      lineHeight: "1.4",
                    }}
                  >
                    {first} <br /> {second}
                  </h3>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile CSS tweaks */}
      <style>
        {`
          @media (max-width: 768px) {
            section {
              padding: 40px 15px;
            }
            div[style*="flexWrap: wrap"] {
              gap: 20px;
              justify-content: center;
            }
            div[style*="calc(25% - 22.5px)"] {
              width: 100% !important; /* mobile par full width */
              max-width: 300px;
              margin: 0 auto;
            }
            h3 {
              font-size: 18px !important;
            }
            img {
              width: 50px !important;
              height: 50px !important;
            }
            div[style*="padding: 40px 30px"] {
              padding: 25px 20px !important;
              min-height: 220px !important;
            }
          }
        `}
      </style>
    </section>
  );
}

export default Skills;
