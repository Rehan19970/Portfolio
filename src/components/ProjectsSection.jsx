import { useRef } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Car Rent",
    description: "A platform to rent cars online from multiple vendors.",
    image: "/icons/cer.png",
    tags: ["React", "MongoDB", "Tailwind"],
    className: "card-1",
  },
  {
    title: "Jobify",
    description: "Find tech jobs with location-based search and filters.",
    image: "/icons/jobify.png",
    tags: ["React", "REST API", "SCSS"],
    className: "card-2",
  },
  {
    title: "Hotel Reservation",
    description: "Book hotels, flights, and cars for travel with ease.",
    image: "/icons/hotel.png",
    tags: ["Next.js", "MongoDB", "CSS"],
    className: "card-3",
  },
];

const tagColors = {
  React: "#61dafb",
  MongoDB: "#4DB33D",
  Tailwind: "#38BDF8",
  "REST API": "#10b981",
  SCSS: "#CD6799",
  "Next.js": "#000000",
  CSS: "#264de4",
};

// Function to return left/right initial x position
const getInitialX = (index) => (index % 2 === 0 ? -200 : 200);

const TiltCard = ({ project, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -25;
    const rotateY = ((x - centerX) / centerX) * 25;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = `rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={project.className}
      style={{
        backgroundColor: "#1f1f1f",
        borderRadius: "12px",
        overflow: "hidden",
        width: "100%",
        maxWidth: "360px",
        height: "476px",
        padding: "20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transformStyle: "preserve-3d",
        perspective: "1000px",
        flex: "1 1 300px",
        cursor: "default",
      }}
      initial={{ x: getInitialX(index), opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{
        rotateX: 8,
        rotateY: -8,
        scale: 1.05,
        transition: { type: "spring", stiffness: 200, damping: 15 },
      }}
    >
      {/* Image */}
      <div
        style={{
          width: "100%",
          height: "230px",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "12px",
            display: "block",
          }}
        />
      </div>

      {/* Text */}
      <div style={{ marginTop: "20px" }}>
        <h3
          style={{
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "10px",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "14px",
            color: "#bbb",
            marginBottom: "12px",
            lineHeight: "1.5",
          }}
        >
          {project.description}
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: "12px",
                color: tagColors[tag] || "#888",
                backgroundColor: "#2a2a2a",
                padding: "4px 8px",
                borderRadius: "8px",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "60px 20px",
        backgroundColor: "#0f0f0f",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          textAlign: "left",
          marginBottom: "40px",
          maxWidth: "800px",
          marginInline: "auto",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            letterSpacing: "2px",
            color: "#9ca3af",
            marginBottom: "10px",
            textTransform: "uppercase",
          }}
        >
          My Work
        </p>
        <h2
          style={{
            fontSize: "48px",
            fontWeight: "800",
            marginBottom: "20px",
          }}
        >
          Projects<span style={{ color: "#38BDF8" }}>.</span>
        </h2>
        <p
          style={{
            color: "#9ca3af",
            fontSize: "16px",
            lineHeight: "1.8",
            maxWidth: "700px",
          }}
        >
          Following projects showcase my skills and experience through
          real-world examples. Each project is briefly described with links
          to live demos and code repositories.
        </p>
      </div>

      {/* Cards container */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {projects.map((project, index) => (
          <TiltCard key={index} project={project} index={index} />
        ))}
      </div>

      <style>
        {`
          #projects img {
            width: 100% !important;
            height: auto !important;
            object-fit: cover !important;
          }

          @media (max-width: 768px) {
            #projects img {
              height: auto !important;
              max-height: 230px !important;
              object-fit: cover !important;
            }
          }
        `}
      </style>
    </section>
  );
}
