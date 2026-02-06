import { useEffect, useState } from "react";
import "../styles/hero.css";

function Hero() {
  const [slide, setSlide] = useState(0);

  /* 👉 ONLY 2 SLIDES */
  const slides = [
    { type: "image", src: "/hero.png" },
    { type: "video", src: "/video3.mp4" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  

  return (
    <section className="hero" id="home">

      {/* SLIDER */}
      {slides.map((item, index) => (
        <div
          key={index}
          className={`slide ${index === slide ? "active" : ""}`}
        >
          {item.type === "image" ? (
            <img src={item.src} alt="" />
          ) : (
            <video
              src={item.src}
              autoPlay
              muted
              loop
              playsInline
            />
          )}
        </div>
      ))}

      {/* OVERLAY */}
      <div className="hero-overlay">
        <div className="hero-content">

          <h1 className="hero-title">
            Har pehnawa ek <span>ehsaas</span> hota hai
          </h1>

          <p>
            Jo tradition se jude, aur aapki khoobsurti ko
            naturally nikhare.
            <br />
            Sarees, Lehengas, Pant Shirts & Home Collection —
            sab kuch ek hi jagah.
          </p>

          <div className="hero-buttons">
            <a href="#collections" className="btn primary">
              Explore Collection
            </a>

            <a
              href="https://wa.me/918871151877"
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              WhatsApp for Designs
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
