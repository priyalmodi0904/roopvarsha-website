
import logo from "../assets/logo.png";
import "../styles/header.css";
import { useEffect, useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
   const [scrolled, setScrolled] = useState(false);
   useEffect(() => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;

      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href") === `#${current}`) {
        a.classList.add("active");
      }
    });
  });
}, []);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "header scrolled" : "header"}>

      
      {/* BRAND */}
      <div className="brand">
        <img src={logo} alt="RoopVarsha Logo" />
        <div className="brand-text">
          <h1>RoopVarsha</h1>
          <span>Tradition Jo Dil Se Lage</span>
        </div>
      </div>

      {/* HAMBURGER (MOBILE) */}
      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* NAVIGATION */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
  <a href="#home">Home</a>

  <div className="dropdown">
    <span className="dropbtn">
      Collections <span className="arrow">▾</span>
    </span>

    <div className="dropdown-content">
      <a href="#sarees">Sarees</a>
      <a href="#lehengas">Lehengas</a>
      <a href="#paint">Pant Collection</a>
      <a href="#shirts">Shirts</a>
      <a href="#homecollection">Home Collection</a>
    </div>
  </div>

  <a href="#visit">Visit Our Store</a>
  <a href="#about">About</a>

  <a
    href="https://wa.me/918871151877"
    className="whatsapp-btn"
    target="_blank"
    rel="noreferrer"
  >
    WhatsApp
  </a>
</nav>

    </header>
  );
}

export default Header;
