import "../styles/visitstore.css";

function VisitStore() {
  return (
    <section className="visit-store" id="visit" data-aos="fade-up">
      <div className="visit-container">

        {/* LEFT : STORE IMAGES */}
        <div className="store-images">
          <img
            src="/store/ro1.jpeg"
            alt="RoopVarsha Store Front"
            className="main-img"
             data-aos="zoom-in"
  data-aos-duration="1200"
          />

          <div className="small-images">
            <img src="/store/ro6.jpeg" alt="Store Inside"  data-aos="zoom-in"
  data-aos-duration="1200" />
            <img src="/store/ro5.jpeg" alt="Store at Night"  data-aos="zoom-in"
  data-aos-duration="1200"/>
          </div>
        </div>

        {/* RIGHT : STORE DETAILS */}
        <div className="store-details" data-aos="fade-left">
          <h2 data-aos="fade-right">
  Visit Our Store
</h2>

          <p className="tagline">
            Jahan rang, parampara aur vishwas ek saath milte hain
          </p>

          <div className="info">
            <h3>RoopVarsha Saree Center</h3>
            <p>
              Behind Old Bus Stand  <br />
              Garoth – 458880
            </p>

            <p className="timing">
              🕒 Open Daily: 10:30 AM – 9:00 PM
            </p>

            <p className="highlight">
              Pure fabrics • Wide variety • Trusted by generations
            </p>
          </div>

          <div className="buttons" data-aos="fade-up"
  data-aos-delay="200">
            <a
              href="https://wa.me/918871151877?text=Hi RoopVarsha, I want to visit your store."
              target="_blank"
              rel="noreferrer"
              className="btn whatsapp"
            >
              Chat on WhatsApp
            </a>

            <a
              href="https://maps.app.goo.gl/BC6iF6J3fP1Y7cmFA?g_st=aw"
              target="_blank"
              rel="noreferrer"
              className="btn maps"
            >
              Get Directions
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default VisitStore;
