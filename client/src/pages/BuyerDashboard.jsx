import { useAuth } from "../context/AuthContext";

export default function BuyerDashboard() {
  const { user } = useAuth();

  return (
    <div className="container">
      <div style={styles.layout}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>Buyer space</h3>
          <p style={styles.sidebarSubtitle}>
            Welcome back, {user?.name?.split(" ")[0]} 🌿
          </p>

          <nav style={styles.sidebarNav}>
            <div style={styles.sidebarItemActive}>Overview</div>
            <div style={styles.sidebarItem}>Saved items</div>
            <div style={styles.sidebarItem}>Purchases</div>
            <div style={styles.sidebarItem}>Messages</div>
          </nav>

          <p style={styles.sidebarNote}>
            Every purchase keeps clothes out of landfills. 💚
          </p>
        </aside>

        {/* Main content */}
        <main style={styles.main}>
          <h2 style={styles.heading}>Your EcoThrift closet</h2>

          <div style={styles.grid}>
            <section style={styles.card}>
              <h3 style={styles.cardTitle}>Saved items</h3>
              <p style={styles.cardText}>
                You don&apos;t have any saved items yet. Start exploring the
                home page and tap the ❤️ icon to save favourites.
              </p>
            </section>

            <section style={styles.card}>
              <h3 style={styles.cardTitle}>Recent activity</h3>
              <p style={styles.cardText}>
                Once you start browsing and buying, we&apos;ll show your
                recent views and orders here.
              </p>
            </section>

            <section style={styles.cardWide}>
              <h3 style={styles.cardTitle}>Sustainability stats</h3>
              <p style={styles.cardText}>
                Coming soon: track how much CO₂ and water you&apos;ve saved by
                shopping second-hand on EcoThrift.
              </p>
            </section>
          </div>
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
    cursor: "default",
  },
  sidebarItemActive: {
    padding: "7px 10px",
    borderRadius: 10,
    fontSize: 13,
    background: "#ecfdf3",
    color: "#15803d",
    fontWeight: 500,
    cursor: "default",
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
  },
  card: {
    background: "white",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
  },
  cardWide: {
    gridColumn: "1 / -1",
    background:
      "linear-gradient(135deg, #bbf7d0, #22c55e, #0f766e)",
    color: "white",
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
