import { useState } from "react";
import { FaReact, FaBars, FaTimes } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", to: "home" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Contact", to: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="navbar px-4 py-3"
      style={{ background: "#141212ff" }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <div
          className="d-flex align-items-center gap-2 text-light fw-bold"
          style={{
            cursor: "pointer",
            fontSize: "1.5rem", // 🔹 bigger logo text
            letterSpacing: "1px",
          }}
        >
          <FaReact size={34} color="#00f5d4" /> {/* 🔹 bigger icon */}
          RRash
        </div>

        {/* Hamburger Menu (Mobile) */}
        <button
          className="d-lg-none text-light border-0 bg-transparent"
          onClick={toggleMenu}
        >
          {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>

        {/* Links */}
        <ul
          className={`navbar-nav gap-4 d-lg-flex flex-column flex-lg-row ${
            menuOpen ? "d-flex" : "d-none d-lg-flex"
          }`}
          style={{ alignItems: "center" }}
        >
          {navLinks.map((link, i) => (
            <motion.li
              key={i}
              className="nav-item"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ScrollLink
                to={link.to}
                smooth={true}
                duration={50}
                offset={-40}
                className="nav-link text-light fw-semibold"
                style={{
                  cursor: "pointer",
                  fontSize: "1.1rem", // 🔹 larger link text
                  letterSpacing: "0.5px",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </ScrollLink>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}

export default Navbar;
