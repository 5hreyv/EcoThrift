import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout, changeRole } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const goBuyerDashboard = () => {
    setOpen(false);
    navigate("/dashboard/buyer");
  };

  const goSellerDashboard = () => {
    setOpen(false);
    navigate("/dashboard/seller");
  };

  const handleBecomeSeller = async () => {
    await changeRole("both");
    setOpen(false);
    navigate("/dashboard/seller");
  };

  const firstName = user?.name?.split(" ")[0] || "Guest";

  return (
    <header style={styles.wrapper}>
      <nav className="container" style={styles.nav}>
        {/* Left: brand */}
        <div style={styles.left}>
          <Link to="/" style={styles.brand}>
            <span style={styles.brandEco}>Eco</span>
            <span style={styles.brandThrift}>Thrift</span>
          </Link>
        </div>

        {/* Center: nav links */}
        <div style={styles.center}>
          <Link to="/" style={styles.navLink}>
            Shop
          </Link>
          <Link to="/sell" style={styles.navLink}>
            Sell
          </Link>
          <Link to="/dashboard/buyer" style={styles.navLink}>
            My Closet
          </Link>
        </div>

        {/* Right: search + auth/profile */}
        <div style={styles.right}>
          <div style={styles.search}>
            <input
              placeholder="Search EcoThrift"
              style={styles.searchInput}
            />
          </div>

          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn btn-outline" style={styles.btn}>
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary" style={styles.btn}>
                Sign up
              </Link>
            </>
          ) : (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setOpen((prev) => !prev)}
                style={styles.profileButton}
              >
                <div style={styles.avatar}>
                  {firstName[0]?.toUpperCase()}
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={styles.profileName}>{firstName}</div>
                  <div style={styles.profileRole}>{user.role}</div>
                </div>
                <span style={{ fontSize: 14, marginLeft: 4 }}>▾</span>
              </button>

              {open && (
                <div style={styles.menu}>
                  <button
                    style={styles.menuItem}
                    onClick={goBuyerDashboard}
                  >
                    🛍 Buyer dashboard
                  </button>

                  {(user.role === "seller" || user.role === "both") && (
                    <button
                      style={styles.menuItem}
                      onClick={goSellerDashboard}
                    >
                      🧵 Seller dashboard
                    </button>
                  )}

                  {user.role === "buyer" && (
                    <button
                      style={styles.menuItem}
                      onClick={handleBecomeSeller}
                    >
                      ✨ Become a seller
                    </button>
                  )}

                  <div style={styles.menuDivider} />

                  <button style={styles.menuItem} onClick={handleLogout}>
                    🚪 Log out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

const styles = {
  wrapper: {
    position: "sticky",
    top: 0,
    zIndex: 20,
    backdropFilter: "blur(12px)",
    background: "rgba(248,250,252,0.95)",
    borderBottom: "1px solid #e2e8f0",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    paddingTop: 10,
    paddingBottom: 10,
  },
  left: { display: "flex", alignItems: "center", gap: 6 },
  brand: {
    display: "flex",
    gap: 2,
    textDecoration: "none",
    alignItems: "baseline",
  },
  brandEco: {
    fontSize: 22,
    fontWeight: 700,
    color: "#16a34a",
  },
  brandThrift: {
    fontSize: 22,
    fontWeight: 500,
    color: "#0f172a",
  },
  center: {
    display: "flex",
    gap: 14,
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  navLink: {
    fontSize: 14,
    color: "#475569",
    textDecoration: "none",
    fontWeight: 500,
  },
  right: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  search: {
    background: "white",
    borderRadius: 999,
    padding: "4px 10px",
    border: "1px solid #e2e8f0",
  },
  searchInput: {
    border: "none",
    outline: "none",
    fontSize: 13,
    width: 160,
  },
  btn: {
    fontSize: 13,
    paddingInline: 14,
  },
  profileButton: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "5px 10px",
    borderRadius: 999,
    border: "1px solid #e2e8f0",
    background: "white",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(15,23,42,0.06)",
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at top left,#bbf7d0,#22c55e,#15803d)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: 14,
    fontWeight: 600,
  },
  profileName: {
    fontSize: 13,
    fontWeight: 600,
  },
  profileRole: {
    fontSize: 11,
    color: "#64748b",
    textTransform: "capitalize",
  },
  menu: {
    position: "absolute",
    top: "110%",
    right: 0,
    background: "white",
    borderRadius: 12,
    boxShadow: "0 16px 30px rgba(15,23,42,0.15)",
    padding: 8,
    minWidth: 190,
    display: "flex",
    flexDirection: "column",
    zIndex: 30,
  },
  menuItem: {
    border: "none",
    background: "none",
    textAlign: "left",
    padding: "7px 9px",
    borderRadius: 8,
    fontSize: 13,
    cursor: "pointer",
  },
  menuDivider: {
    height: 1,
    background: "#e2e8f0",
    margin: "4px 0",
  },
};
