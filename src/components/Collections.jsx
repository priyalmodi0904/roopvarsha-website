import { useState } from "react";
import "../styles/collections.css";

/* ===== SAREES ===== */
// SAREES
import saree1 from "../assets/collections/sarees/saree1.webp";
import saree2 from "../assets/collections/sarees/saree2.jpeg";
import saree3 from "../assets/collections/sarees/saree3.webp";

// LEHENGAS
import lehenga1 from "../assets/collections/lehengas/lehenga1.jpeg";
import lehenga2 from "../assets/collections/lehengas/lehenga2.jpg";
import lehenga3 from "../assets/collections/lehengas/lehenga3.webp";

// PAINTS
import paint1 from "../assets/collections/paints/paint1.webp";
import paint2 from "../assets/collections/paints/paint2.webp";
import paint3 from "../assets/collections/paints/paint3.webp";

// SHIRTS
import shirt1 from "../assets/collections/shirts/shirt1.webp";
import shirt2 from "../assets/collections/shirts/shirt2.webp";
import shirt3 from "../assets/collections/shirts/shirt3.avif";

// HOME
import bed1 from "../assets/collections/home/bed1.webp";
import bed2 from "../assets/collections/home/bed2.webp";
import bed3 from "../assets/collections/home/bed3.jpg";


const collections = [
  {
    title: "Sarees",
    images: [saree1, saree2, saree3],
    line: "Har pallu mein parampara ki kahani.",
    trust: "Pure fabrics • Timeless elegance",
    msg: "Hi RoopVarsha, mujhe Sarees ke designs dekhne hain."
  },
  {
    title: "Lehengas",
    images: [lehenga3, lehenga1, lehenga2],
    line: "Har jashn ke liye kuch khaas.",
    trust: "Wedding & festive favourites",
    msg: "Hi RoopVarsha, mujhe Lehengas ke designs chahiye."
  },
  {
    title: "Pant Shirts",
    images: [paint1, paint2, paint3],
    line: "Jahan fashion milta hai art se.",
    trust: "Hand-panted • Unique styles",
    msg: "Hi RoopVarsha, mujhe Paint Shirts dekhni hain."
  },
  {
    title: "Shirts",
    images: [shirt1, shirt2, shirt3],
    line: "Everyday comfort, classic look.",
    trust: "Smart • Stylish • Comfortable",
    msg: "Hi RoopVarsha, mujhe Shirts ke designs chahiye."
  },
  {
    title: "Home Collection",
    images: [bed1, bed2, bed3],
    line: "Ghar ki khoobsurti, RoopVarsha ke saath.",
    trust: "Bedsheets • Towels • More",
    msg: "Hi RoopVarsha, mujhe Home Collection dekhni hai."
  }
];

function Collections() {
  const [active, setActive] = useState(null);

  return (
    <section className="collections" id="collections"  data-aos="fade-up">
      <div id="sarees"></div>
   <div id="lehengas"></div>
  <div id="paint"></div>
  <div id="shirts"></div>
  <div id="home"></div>
      <h2 data-aos="fade-right">Explore Our Collection</h2>
      <p className="sub"  data-aos="fade-left"
  data-aos-delay="200">Tradition • Style • Comfort</p>

      <div className="card-grid">
        {collections.map((item, i) => (
          <div
            className="card"
            key={i}
              data-aos="zoom-in"
      data-aos-delay={i * 150}
            onClick={() => setActive(item)}
          >
            <img src={item.images[0]} alt={item.title} />
            <div className="overlay">
              <span>{item.title}</span>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div className="modal">
          <div className="modal-box" >
            <button className="close" onClick={() => setActive(null)}>×</button>

            <h3>{active.title}</h3>
            <p className="poetic">{active.line}</p>
            <p className="trust">{active.trust}</p>

            <div className="modal-images">
              {active.images.map((img, i) => (
                <img src={img} key={i}  data-aos="fade-up"
      data-aos-delay={i * 50}/>
              ))}
            </div>

            <a
              href={`https://wa.me/918871151877?text=${encodeURIComponent(active.msg)}`}
              target="_blank"
              rel="noreferrer"
              className="whatsapp"
            >
              WhatsApp for {active.title}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
{/* CATEGORY ANCHORS FOR HEADER SCROLL */}



export default Collections;
