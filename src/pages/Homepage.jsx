import { Link } from "react-router-dom";
import "../assest/css/app.css";
import Navbar from "../componenst/Navbar";
const Home = () => {
  return (
     <>
      <Navbar />
    <div className="home-container">
      <h1 className="home-title">Home Page (Public)</h1>

      <p className="home-subtitle">
        Welcome to our colorful React app
      </p>

      <Link to="/login" className="home-link">
        Go to Login
      </Link>
    </div>
    </>
  );
};

export default Home;
