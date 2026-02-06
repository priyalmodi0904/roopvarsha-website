import React from "react";
import "../styles/about.css";


function Aboutus() {
  return (
    <section className="about-section" id="about" data-aos="fade-up">

      
      {/* LEFT IMAGE */}
      <div className="about-image">
        <img src="/store/owner.png" alt="RoopVarsha Owners" />

      </div>

      {/* RIGHT CONTENT */}
      <div className="about-content">

        <h2>
          About <span>RoopVarsha</span>
        </h2>

        <p className="tagline">
          Tradition Jo Dil Se Lage
        </p>

        {/* Highlight Line */}
        <p className="highlight">
          Founded in <span>2004</span> • Owned & Managed by  
          <strong> Mr. Jagdish Chandra Modi </strong>  
          &  
          <strong> Mr. Chayan Modi</strong>
        </p>

        {/* Story */}
        <p>
          RoopVarsha ki shuruaat ek simple si soch se hui — 
          <b> har pehnawa sirf kapda nahi, balki ek ehsaas ho. </b>
        </p>

        <p>
          Yahan har saree, lehenga, pant shirt aur home collection
          soch-samajhkar chuna jata hai, taki jab aap pehnein,
          to comfort ke saath parampara aur khoobsurti dono mehsoos ho.
        </p>

        <p>
          RoopVarsha sirf ek shop nahi — 
          <b> saalon ka bharosa aur parivaron ka rishta hai. </b>
        </p>

        {/* Points */}
        <div className="about-points">
          <div>✨ Quality First</div>
          <div>👨‍👩‍👧 Trusted by Families</div>
          <div>🧵 Thoughtfully Selected Designs</div>
        </div>

      </div>
    </section>
  );
}

export default Aboutus;
