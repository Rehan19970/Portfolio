function Footer() {
  return (
    <footer
      className="text-white text-center mt-5"
      style={{
        background: "#0d0d0d",
        padding: "1.5rem 0",
        fontSize: "clamp(0.9rem, 2vw, 1rem)", // ✅ responsive text size
      }}
    >
      <p className="m-0">
        © {new Date().getFullYear()} <strong>My Portfolio</strong>. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
