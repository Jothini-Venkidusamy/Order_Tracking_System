import { useState, useEffect } from "react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [orders, setOrders] = useState([]);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const styles = {
    container: {
      padding: "25px",
    },
    title: {
      fontSize: "22px",
      marginBottom: "10px",
      color: "#123a63",
    },
    input: {
      padding: "10px",
      width: "260px",
      borderRadius: "6px",
      border: "1px solid #aaa",
      marginRight: "8px",
    },
    button: {
      padding: "10px 16px",
      borderRadius: "6px",
      border: "none",
      background: "#123a63",
      color: "white",
      cursor: "pointer",
      fontSize: "14px",
    },
    card: {
      marginTop: "20px",
      padding: "15px",
      borderRadius: "10px",
      background: "white",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      maxWidth: "500px",
    },
    field: {
      marginBottom: "6px",
      fontSize: "14px",
    },
    message: {
      marginTop: "12px",
      color: "red",
      fontSize: "14px",
    },
  };

  useEffect(() => {
    const existing = localStorage.getItem("orders");
    if (existing) {
      setOrders(JSON.parse(existing));
    }
  }, []);

  const handleTrack = () => {
    setMessage("");
    setResult(null);

    if (!orderId) {
      setMessage("Please enter an Order ID");
      return;
    }

    const found = orders.find((o) => o.orderId === orderId.trim());
    if (!found) {
      setMessage("Order not found. Check the Order ID.");
    } else {
      setResult(found);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Track Order</h2>

      <div style={{ marginTop: "10px" }}>
        <input
          style={styles.input}
          placeholder="Enter Order ID (e.g., ORD-123456)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button style={styles.button} onClick={handleTrack}>
          Track
        </button>
      </div>

      {message && <div style={styles.message}>{message}</div>}

      {result && (
        <div style={styles.card}>
          <div style={styles.field}>
            <b>Order ID:</b> {result.orderId}
          </div>
          <div style={styles.field}>
            <b>Product:</b> {result.productName}
          </div>
          <div style={styles.field}>
            <b>Status:</b> {result.status}
          </div>
          <div style={styles.field}>
            <b>Created At:</b>{" "}
            {new Date(result.createdAt).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
