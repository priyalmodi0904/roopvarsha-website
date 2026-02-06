import "../styles/footer.css";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";


function Footer() {
  return (
    <footer className="footer">
      
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">
          <h3>RoopVarsha</h3>
          <p>Tradition Jo Dil Se Lage</p>
          <span>Since 2004</span>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#visit">Visit Store</a>
          <a href="#about">About</a>
        </div>

        {/* CONTACT */}
        <div className="social-icons">

  <a
    href="https://wa.me/918871151877"
    target="_blank"
    rel="noreferrer"
    aria-label="WhatsApp"
  >
    <FaWhatsapp />
  </a>

  <a
    href="https://instagram.com/roopvarsha__garoth"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram />
  </a>

</div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 RoopVarsha • Made with ❤️ in India
      </div>

    </footer>
  );
}

export default Footer;
