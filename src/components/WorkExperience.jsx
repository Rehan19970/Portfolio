import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "MERN Developer",
    company: "Heapware",
    icon: "/icons/heapware.png.png",
    iconBg: "#383E56",
    date: "Sep 2023 ",
    points: [
      "Build scalable RESTful APIs and handle server-side logic.",
      "Manage integrations between frontend and backend efficiently.",
      "Collaborated with cross-functional teams, including product managers, designers, and backend developers.",
      "Worked closely with UI/UX designers and product managers to refine software designs.",
    ],
  },
  {
    title: "Full stack Developer & Trainer",
    company: "Ideoversity",
    icon: "/icons/ideoversity.png",
    iconBg: "#E6DEDD",
    date: "July 2021 ",
    points: [
      "Provide hands-on training and mentorship to junior developers.",
      "Collaborate with team members to solve technical challenges.",
      "Develop and deliver training modules focusing on real-world applications.",
    ],
  },
  {
    title: "MERN Developer",
    company: "CodeUpscale",
    icon: "/icons/codeupscale.svg",
    iconBg: "#E6DEDD",
    date: "July 2022 - Sep 2024",
    points: [
      "Implemented scalable, high-speed, responsive components with MERN stack.",
      "Adopted Next.js SSR for better SEO & speed (30% traffic increase).",
      "Implemented responsive design & ensured cross-browser compatibility.",
      "Participated in code reviews and feedback cycles.",
    ],
  },
  {
    title: "React.js Developer",
    company: "SehatGhar",
    icon: "/icons/sehatghar.png",
    iconBg: "#383E56",
    date: "March 2020 - April 2022",
    points: [
      "Developing and maintaining web applications using React.js.",
      "Collaborated with cross-functional teams to create high-quality products.",
      "Implemented responsive design and ensured cross-browser compatibility.",
      "Participated in code reviews and provided feedback.",
    ],
  },
];

function WorkExperience() {
  return (
    <section
    id="experience"
      style={{
        padding: "60px 20px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "40px" }}
      >
        <p
          style={{
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: "#aaa",
          }}
        >
          What I have done so far
        </p>
        <h2
          style={{
            color: "#fff",
            fontSize: "40px",
            fontWeight: "900",
          }}
        >
          Work Experience.
        </h2>
      </motion.div>

      {/* Timeline */}
      <VerticalTimeline>
        {experiences.map((exp, index) => (
          <VerticalTimelineElement
            key={index}
            contentStyle={{
              background: "#1d1836",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
            contentArrowStyle={{ borderRight: "7px solid #232631" }}
            date={exp.date}
            iconStyle={{ background: exp.iconBg }}
            icon={
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                  height: "100%",
                }}
              >
                <img
                  src={exp.icon}
                  alt={exp.company}
                  style={{
                    width: "60%",
                    height: "60%",
                    objectFit: "contain",
                  }}
                />
              </div>
            }
          >
            <h3
              style={{
                color: "#fff",
                fontSize: "24px",
                fontWeight: "bold",
                marginBottom: "5px",
              }}
            >
              {exp.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: "16px",
                fontWeight: "600",
                color: "#aaa",
                marginBottom: "10px",
              }}
            >
              {exp.company}
            </p>

            <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
              {exp.points.map((point, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: "16px",
                    color: "#ddd",
                    marginBottom: "8px",
                    lineHeight: "1.5",
                  }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>

      {/* Mobile CSS tweaks */}
      <style>
        {`
          @media (max-width: 768px) {
            section {
              padding: 40px 15px;
            }
            h2 {
              font-size: 32px !important;
            }
            .vertical-timeline-element-content {
              padding: 15px !important;
            }
            .vertical-timeline-element-content h3 {
              font-size: 20px !important;
            }
            .vertical-timeline-element-content p {
              font-size: 14px !important;
            }
            .vertical-timeline-element-content ul li {
              font-size: 14px !important;
            }
            .vertical-timeline-element-date {
              font-size: 12px !important;
            }
            .vertical-timeline-element-icon {
              width: 40px !important;
              height: 40px !important;
            }
          }
        `}
      </style>
    </section>
  );
}

export default WorkExperience;
