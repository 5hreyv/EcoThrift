import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function SellerDashboard() {
  const { user } = useAuth();

  const isSeller = user?.role === "seller" || user?.role === "both";

  return (
    <div className="container">
      <div style={styles.layout}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>Seller studio</h3>
          <p style={styles.sidebarSubtitle}>
            {isSeller
              ? "Manage your listings and conversations."
              : "Become a seller to start listing your items."}
          </p>

          <nav style={styles.sidebarNav}>
            <div style={styles.sidebarItemActive}>Overview</div>
            <div style={styles.sidebarItem}>My listings</div>
            <div style={styles.sidebarItem}>Messages</div>
            <div style={styles.sidebarItem}>Earnings (coming soon)</div>
          </nav>

          <p style={styles.sidebarNote}>
            Tip: High-quality photos and honest descriptions lead to faster
            sales.
          </p>
        </aside>

        {/* Main */}
        <main style={styles.main}>
          <h2 style={styles.heading}>Your EcoThrift shop</h2>

          {!isSeller ? (
            <section style={styles.cardWideWarning}>
              <h3 style={styles.cardTitle}>You&apos;re not a seller yet</h3>
              <p style={styles.cardText}>
                Use the profile menu in the top-right and click{" "}
                <strong>&quot;Become a seller&quot;</strong> to unlock selling
                features.
              </p>
            </section>
          ) : (
            <>
              <section style={styles.cardWide}>
                <div>
                  <h3 style={styles.cardTitle}>Start selling sustainably</h3>
                  <p style={styles.cardText}>
                    List your pre-loved clothes, books, home items and more.
                    EcoThrift connects you with buyers who care about the
                    planet.
                  </p>

                  <Link to="/sell" className="btn btn-primary" style={{ marginTop: 10 }}>
                    + Add a new listing
                  </Link>
                </div>
              </section>

              <div style={styles.grid}>
                <section style={styles.card}>
                  <h3 style={styles.cardTitle}>Active listings</h3>
                  <p style={styles.cardText}>
                    Soon you&apos;ll see analytics here: views, favourites,
                    and messages per listing.
                  </p>
                </section>

                <section style={styles.card}>
                  <h3 style={styles.cardTitle}>Recent messages</h3>
                  <p style={styles.cardText}>
                    Buyer inquiries will appear here so you can reply quickly.
                  </p>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "grid",
    gridTemplateColumns: "260px minmax(0, 1fr)",
    gap: 24,
    marginTop: 24,
  },
  sidebar: {
    background: "white",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 600,
  },
  sidebarSubtitle: {
    fontSize: 13,
    color: "#64748b",
  },
  sidebarNav: {
    marginTop: 4,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  sidebarItem: {
    padding: "7px 10px",
    borderRadius: 10,
    fontSize: 13,
    color: "#475569",
  },
  sidebarItemActive: {
    padding: "7px 10px",
    borderRadius: 10,
    fontSize: 13,
    background: "#eff6ff",
    color: "#1d4ed8",
    fontWeight: 500,
  },
  sidebarNote: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 8,
  },
  main: {},
  heading: {
    fontSize: 22,
    fontWeight: 600,
    marginBottom: 14,
    color: "#0f172a",
  },
  grid: {
    display: "grid",
    gap: 18,
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    marginTop: 18,
  },
  card: {
    background: "white",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
  },
  cardWide: {
    background:
      "linear-gradient(135deg, #fef9c3, #f97316, #ea580c)",
    color: "#111827",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 10px 25px rgba(15,23,42,0.25)",
  },
  cardWideWarning: {
    background:
      "linear-gradient(135deg, #fee2e2, #fecaca, #f97373)",
    color: "#111827",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 10px 25px rgba(15,23,42,0.25)",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 6,
  },
  cardText: {
    fontSize: 13,
    lineHeight: 1.5,
  },
};
