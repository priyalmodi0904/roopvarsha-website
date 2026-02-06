import "../styles/loader.css";
import logo from "../assets/logo.png";

function Loader() {
  return (
    <div className="loader-wrapper">
      
      <div className="loader-content">
        <img src={logo} alt="RoopVarsha Logo" />

        <h1 className="brand-name">
          RoopVarsha
        </h1>

        <p>Tradition Jo Dil Se Lage</p>
      </div>

    </div>
  );
}

export default Loader;
