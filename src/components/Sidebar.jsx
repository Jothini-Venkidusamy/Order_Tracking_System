import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Sidebar = () => {
  const location = useLocation();
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const styles = {
    container: {
      display: "flex",
      height: "100vh",
      width: "100vw",
    },
    sidebar: {
      width: "220px",
      background: "#123a63",
      color: "white",
      padding: "20px 15px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    logo: {
      fontSize: "20px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    userEmail: {
      fontSize: "13px",
      opacity: 0.8,
    },
    navSectionTitle: {
      fontSize: "13px",
      textTransform: "uppercase",
      opacity: 0.8,
      marginTop: "15px",
    },
    links: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      marginTop: "5px",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "14px",
      padding: "6px 10px",
      borderRadius: "6px",
      opacity: 0.8,
    },
    activeLink: {
      background: "rgba(255,255,255,0.2)",
      opacity: 1,
    },
    logoutBtn: {
      marginTop: "auto",
      padding: "8px 10px",
      background: "#d9534f",
      border: "none",
      borderRadius: "6px",
      color: "white",
      cursor: "pointer",
      fontSize: "14px",
    },
    content: {
      flex: 1,
      background: "#f4f7fb",
      overflowY: "auto",
    },
  };

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div>
          <div style={styles.logo}>Order Tracker</div>
          {user && (
            <div style={styles.userEmail}>Logged in as: {user.email}</div>
          )}
        </div>

        <div>
          <div style={styles.navSectionTitle}>Main</div>
          <div style={styles.links}>
            <Link
              to="/dashboard"
              style={{
                ...styles.link,
                ...(isActive("/dashboard") ? styles.activeLink : {}),
              }}
            >
              Dashboard
            </Link>
            <Link
              to="/products"
              style={{
                ...styles.link,
                ...(isActive("/products") ? styles.activeLink : {}),
              }}
            >
              Products
            </Link>
            <Link
              to="/create-order"
              style={{
                ...styles.link,
                ...(isActive("/create-order") ? styles.activeLink : {}),
              }}
            >
              Create Order
            </Link>
            <Link
              to="/orders"
              style={{
                ...styles.link,
                ...(isActive("/orders") ? styles.activeLink : {}),
              }}
            >
              Orders (Admin)
            </Link>
            <Link
              to="/track-order"
              style={{
                ...styles.link,
                ...(isActive("/track-order") ? styles.activeLink : {}),
              }}
            >
              Track Order
            </Link>
          </div>
        </div>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main style={styles.content}>
        {/* children passed from layout */}
      </main>
    </div>
  );
};

export default Sidebar;
