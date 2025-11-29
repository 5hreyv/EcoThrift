import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  // ---------------- GOOGLE LOGIN HANDLER ----------------
  const handleGoogleResponse = async (response) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/google", {
        credential: response.credential,
      });

      const { token, user } = res.data;

      // Save session manually
      localStorage.setItem("ecothrift_token", token);
      localStorage.setItem("ecothrift_user", JSON.stringify(user));

      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Google login failed");
    }
  };

  // ---------------- INIT GOOGLE LOGIN ----------------
  useEffect(() => {
    if (!window.google || !GOOGLE_CLIENT_ID) return;

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleResponse,
    });

    window.google.accounts.id.renderButton(
      document.getElementById("googleSignInDiv"),
      { theme: "outline", size: "large", width: 320 }
    );
  }, []);

  // ---------------- EMAIL LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div style={styles.box}>
        <h2 style={styles.heading}>Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button style={styles.btn}>Login</button>
        </form>

        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <div id="googleSignInDiv"></div>
        </div>

        <p style={styles.footerText}>
          Don&apos;t have an account?{" "}
          <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  box: {
    width: "100%",
    maxWidth: "400px",
    margin: "80px auto",
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#14532d",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
  },
  btn: {
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginBottom: "10px",
  },
  footerText: {
    marginTop: "10px",
    fontSize: "14px",
    textAlign: "center",
  },
};
