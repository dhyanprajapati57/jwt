import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}> Home Page (Public)</h1>

      <p style={styles.subtitle}>
        Welcome to our colorful React app 
      </p>

      <Link to="/login" style={styles.link}>
        Go to Login
      </Link>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    color: "white",
    textAlign: "center",
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
  },
  link: {
    padding: "12px 30px",
    backgroundColor: "#ff9f43",
    color: "white",
    textDecoration: "none",
    borderRadius: "25px",
    fontWeight: "bold",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  },
};

export default Home;
