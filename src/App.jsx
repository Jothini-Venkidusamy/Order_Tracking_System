import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import CreateOrder from "./pages/CreateOrder";
import Orders from "./pages/Orders";
import TrackOrder from "./pages/TrackOrder";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

const LayoutWithSidebar = ({ children }) => {
  // Use Sidebar and show children inside its <main>
  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      {/* Sidebar already has container structure, so we slightly adjust it */}
      {/* We'll reuse Sidebar but wrap children manually */}
      <SidebarShell>{children}</SidebarShell>
    </div>
  );
};

// Helper to reuse Sidebar's CSS pattern, but actually render children in main
const SidebarShell = ({ children }) => {
  // We copy the structure from Sidebar, but make it generic
  // To avoid duplicating too much CSS, we used Sidebar earlier
  // Now we simplify: we'll render Sidebar and children by using composition.
  // Easiest way: move Sidebar's layout here instead.

  // So instead of using Sidebar component directly, we embed its code-style here:
  // But since we already wrote Sidebar as full-page, let's slightly change approach:

  // 👉 Simpler: Don't use LayoutWithSidebar wrapper.
  // We'll modify Sidebar to accept children. Let's do that instead.
  return children;
};

function App() {
  // New approach: Let Sidebar handle layout & children
  const ProtectedLayout = ({ element }) => (
    <ProtectedRoute>
      <SidebarWithContent>{element}</SidebarWithContent>
    </ProtectedRoute>
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes with sidebar */}
        <Route
          path="/dashboard"
          element={<ProtectedLayout element={<Dashboard />} />}
        />
        <Route
          path="/products"
          element={<ProtectedLayout element={<Products />} />}
        />
        <Route
          path="/create-order"
          element={<ProtectedLayout element={<CreateOrder />} />}
        />
        <Route
          path="/orders"
          element={<ProtectedLayout element={<Orders />} />}
        />
        <Route
          path="/track-order"
          element={<ProtectedLayout element={<TrackOrder />} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

// We redefine Sidebar as a wrapper around children
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";

const SidebarWithContent = ({ children }) => {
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

      <main style={styles.content}>{children}</main>
    </div>
  );
};

export default App;
