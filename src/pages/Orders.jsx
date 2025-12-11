import { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const styles = {
    container: {
      padding: "25px",
    },
    title: {
      fontSize: "22px",
      marginBottom: "10px",
      color: "#123a63",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "15px",
      background: "white",
    },
    th: {
      padding: "10px",
      borderBottom: "1px solid #ccc",
      textAlign: "left",
      fontSize: "14px",
      background: "#f0f4f9",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #eee",
      fontSize: "14px",
    },
    button: {
      padding: "6px 10px",
      borderRadius: "6px",
      border: "none",
      background: "#123a63",
      color: "white",
      cursor: "pointer",
      fontSize: "13px",
    },
    disabledBtn: {
      padding: "6px 10px",
      borderRadius: "6px",
      border: "none",
      background: "gray",
      color: "white",
      fontSize: "13px",
    },
    noData: {
      marginTop: "15px",
    },
  };

  const STATUS_FLOW = ["Pending", "Processing", "Shipped", "Delivered"];

  const loadOrders = () => {
    const existing = localStorage.getItem("orders");
    if (existing) {
      setOrders(JSON.parse(existing));
    } else {
      setOrders([]);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const saveOrders = (newOrders) => {
    localStorage.setItem("orders", JSON.stringify(newOrders));
    setOrders(newOrders);
  };

  const handleUpdateStatus = (orderId) => {
    const updated = orders.map((o) => {
      if (o.orderId === orderId) {
        const currentIndex = STATUS_FLOW.indexOf(o.status);
        if (currentIndex < STATUS_FLOW.length - 1) {
          return { ...o, status: STATUS_FLOW[currentIndex + 1] };
        }
      }
      return o;
    });

    saveOrders(updated);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Orders (Admin Status Update)</h2>

      {orders.length === 0 ? (
        <p style={styles.noData}>No orders found. Create some orders first.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Order ID</th>
              <th style={styles.th}>Product Name</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Created At</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const isDelivered = o.status === "Delivered";
              return (
                <tr key={o.orderId}>
                  <td style={styles.td}>{o.orderId}</td>
                  <td style={styles.td}>{o.productName}</td>
                  <td style={styles.td}>{o.status}</td>
                  <td style={styles.td}>
                    {new Date(o.createdAt).toLocaleString()}
                  </td>
                  <td style={styles.td}>
                    <button
                      style={isDelivered ? styles.disabledBtn : styles.button}
                      onClick={() => !isDelivered && handleUpdateStatus(o.orderId)}
                      disabled={isDelivered}
                    >
                      {isDelivered ? "Completed" : "Update Status"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;
