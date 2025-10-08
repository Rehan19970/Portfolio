import { motion } from "framer-motion";

const Introduction = () => {
  return (
    <section
      style={{
        backgroundColor: '#0B0B1F',
        color: '#f8f9fa',
        paddingTop: '2rem',
        paddingBottom: '2rem'
      }}
    >
      <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p
            style={{
              textTransform: 'uppercase',
              color: '#6c757d',
              fontWeight: 500,
              fontSize: '14px',
              letterSpacing: '2px'
            }}
          >
            Introduction
          </p>
          <h2
            style={{
              fontWeight: 'bold',
              color: '#ffffff',
              fontSize: '50px',
              marginTop: '10px',
              marginBottom: '8px', // 👈 desktop ke liye gap chhota
            }}
          >
            Overview.
          </h2>
        </motion.div>

        <motion.p
          style={{
            marginTop: '0.4rem', // 👈 paragraph upar laya gaya
            color: '#6c757d',
            fontSize: '1.125rem',
            maxWidth: '800px',
            lineHeight: '1.8',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 1 }}
        >
          I'm a skilled software developer with experience in TypeScript and
          JavaScript, and expertise in frameworks like React, Node.js, and
          Three.js. I'm a quick learner and collaborate closely with clients to
          create efficient, scalable, and user-friendly solutions that solve
          real-world problems. Let's work together to bring your ideas to life!
        </motion.p>
      </div>

      {/* 🔧 Responsive fix */}
      <style>
        {`
          @media (max-width: 768px) {
            h2 {
              font-size: 34px !important;
              margin-bottom: 4px !important; /* 👈 gap kam */
            }
            p {
              font-size: 14px !important;
              margin-top: 2px !important; /* 👈 paragraph aur bhi paas */
            }
          }

          @media (max-width: 480px) {
          hieght: 40vh;
            h2 {
            
              font-size: 26px !important;
              margin-bottom: 2px !important; /* 👈 tight spacing */
            }
            p {
              font-size: 13px !important;
              margin-top: 1px !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Introduction;
