import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const styles = {
    container: {
      padding: "30px",
      width: "100%",
    },
    title: {
      fontSize: "26px",
      fontWeight: "600",
      marginBottom: "8px",
      color: "#123a63",
    },
    subtitle: {
      fontSize: "16px",
      color: "#555",
      marginBottom: "30px",
    },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "25px",
      alignItems: "stretch",
    },
    card: {
      background: "white",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "0.2s",
    },
    cardHover: {
      transform: "translateY(-4px)",
      boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
    },
    cardTitle: {
      fontSize: "18px",
      fontWeight: "600",
      marginBottom: "8px",
      color: "#123a63",
    },
    cardText: {
      fontSize: "14px",
      color: "#666",
      marginBottom: "20px",
    },
    button: {
      padding: "10px 15px",
      background: "#123a63",
      color: "white",
      borderRadius: "6px",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "500",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard</h1>
      <p style={styles.subtitle}>
        Welcome <b>{user?.email}</b>. Manage and track your orders below.
      </p>

      <div style={styles.cardGrid}>
        <div
          style={styles.card}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          <div>
            <h3 style={styles.cardTitle}>View Products</h3>
            <p style={styles.cardText}>
              Browse products from DummyJSON fake API.
            </p>
          </div>
          <Link to="/products" style={styles.button}>
            Go to Products
          </Link>
        </div>

        <div
          style={styles.card}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          <div>
            <h3 style={styles.cardTitle}>Create Order</h3>
            <p style={styles.cardText}>Place a new order using product ID.</p>
          </div>
          <Link to="/create-order" style={styles.button}>
            Create Order
          </Link>
        </div>

        <div
          style={styles.card}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          <div>
            <h3 style={styles.cardTitle}>Orders (Admin)</h3>
            <p style={styles.cardText}>
              View and update order status manually.
            </p>
          </div>
          <Link to="/orders" style={styles.button}>
            View Orders
          </Link>
        </div>

        <div
          style={styles.card}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          <div>
            <h3 style={styles.cardTitle}>Track Order</h3>
            <p style={styles.cardText}>
              Track order status using the Order ID.
            </p>
          </div>
          <Link to="/track-order" style={styles.button}>
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
