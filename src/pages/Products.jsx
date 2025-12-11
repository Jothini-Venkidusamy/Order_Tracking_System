import { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const styles = {
    container: {
      padding: "25px",
    },
    title: {
      fontSize: "22px",
      marginBottom: "10px",
      color: "#123a63",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "15px",
      marginTop: "15px",
    },
    card: {
      background: "white",
      borderRadius: "10px",
      padding: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
    },
    img: {
      width: "100%",
      height: "150px",
      borderRadius: "8px",
      objectFit: "cover",
      marginBottom: "8px",
    },
    name: {
      fontSize: "15px",
      fontWeight: "bold",
      marginBottom: "4px",
    },
    price: {
      fontSize: "14px",
      color: "#0a7a2d",
      marginBottom: "4px",
    },
    smallText: {
      fontSize: "12px",
      color: "#555",
    },
    error: {
      color: "red",
    },
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products || []);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Products</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Products</h2>
        <p style={styles.error}>{error}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Products (from DummyJSON API)</h2>

      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            <img src={p.thumbnail} alt={p.title} style={styles.img} />
            <div style={styles.name}>{p.title}</div>
            <div style={styles.price}>${p.price}</div>
            <div style={styles.smallText}>ID: {p.id}</div>
            <div style={styles.smallText}>Category: {p.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
