import { Link } from "react-router-dom";

const Home = () => {
  const styles = {
    page: {
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#e6f0fa",
      padding: "20px",
    },
    card: {
      background: "white",
      padding: "40px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
      maxWidth: "600px",
      width: "90%",
    },
    title: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#123a63",
      marginBottom: "15px",
    },
    subtitle: {
      fontSize: "18px",
      color: "#444",
      marginBottom: "25px",
    },
    button: {
      padding: "10px 24px",
      borderRadius: "8px",
      border: "none",
      background: "#123a63",
      color: "white",
      textDecoration: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Order Tracking System</h1>
        <p style={styles.subtitle}>
          Place orders, update their status, and track them like a real
          e-commerce system.
        </p>

        <Link to="/login" style={styles.button}>
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default Home;
