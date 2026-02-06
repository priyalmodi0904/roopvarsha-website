import Header from "./components/Header";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import VisitStore from "./components/VisitStore";
import Aboutus from "./components/Aboutus";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
   const [loading, setLoading] = useState(true);

   useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2500); // 2.5 sec loader
  }, []);

  if (loading) {
    return <Loader />;
  }
 


  

  

  return (
    <>
      <Header />
      {/* <div style={{ padding: "40px" }}>Content will come here</div> */}
        <Hero />
        <Collections />
        <VisitStore />
        <Aboutus />
      <Footer />




    </>
  );
}

export default App;
