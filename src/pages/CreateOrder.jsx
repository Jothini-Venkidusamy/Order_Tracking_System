import { useState } from "react";
import axios from "axios";

const CreateOrder = () => {
  const [productId, setProductId] = useState("");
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
    label: {
      display: "block",
      marginBottom: "5px",
      fontSize: "14px",
    },
    input: {
      width: "250px",
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #aaa",
      marginBottom: "10px",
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
    msg: {
      marginTop: "12px",
      fontSize: "14px",
      color: "#0a7a2d",
    },
    error: {
      marginTop: "12px",
      fontSize: "14px",
      color: "red",
    },
  };

  const saveOrderToLocalStorage = (order) => {
    const existing = localStorage.getItem("orders");
    let orders = [];
    if (existing) {
      orders = JSON.parse(existing);
    }
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
  };

  const generateOrderId = () => {
    return "ORD-" + Math.floor(100000 + Math.random() * 900000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!productId) {
      setMessage("Please enter a product ID");
      return;
    }

    try {
      const res = await axios.get(
        `https://dummyjson.com/products/${productId}`
      );
      const product = res.data;

      const newOrder = {
        orderId: generateOrderId(),
        productId: product.id,
        productName: product.title,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      saveOrderToLocalStorage(newOrder);
      setMessage(
        `Order created! Order ID: ${newOrder.orderId} for product "${newOrder.productName}".`
      );
      setProductId("");
    } catch (err) {
      setMessage("Product not found. Try a valid product ID.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create Order</h2>
      <form onSubmit={handleCreate}>
        <label style={styles.label}>Product ID (from Products page)</label>
        <input
          style={styles.input}
          placeholder="Enter Product ID (e.g., 1)"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <br />
        <button style={styles.button}>Create Order</button>
      </form>

      {message && <div style={message.startsWith("Order") ? styles.msg : styles.error}>{message}</div>}
    </div>
  );
};

export default CreateOrder;
