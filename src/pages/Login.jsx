import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const styles = {
    page: {
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#e6f0fa",
    },
    card: {
      background: "white",
      padding: "35px",
      borderRadius: "12px",
      width: "360px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
      textAlign: "center",
    },
    title: {
      fontSize: "24px",
      marginBottom: "20px",
      color: "#123a63",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "12px",
      borderRadius: "6px",
      border: "1px solid #aaa",
      fontSize: "15px",
    },
    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "6px",
      border: "none",
      background: "#123a63",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      marginTop: "5px",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    login(email); // fake login
    navigate("/dashboard");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
