import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function HomePage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch actual listings from backend
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/listings");
        setListings(res.data || []);
      } catch (err) {
        console.error("Error loading listings:", err);
      }
      setLoading(false);
    };

    fetchListings();
  }, []);

  return (
    <div>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Shop Sustainably. <br /> Sell Mindfully.
          </h1>
          <p style={styles.heroText}>
            Give your pre-loved items a second life. Join the circular fashion movement with EcoThrift.
          </p>

          <div style={styles.heroButtons}>
            <Link to="/sell" style={styles.sellButton}>Start Selling</Link>
            <a href="#explore" style={styles.exploreButton}>Explore Items ↓</a>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section style={styles.categories}>
        {categories.map((cat) => (
          <div key={cat.label} style={styles.categoryCard}>
            <div style={styles.categoryIcon}>{cat.icon}</div>
            <div style={styles.categoryLabel}>{cat.label}</div>
          </div>
        ))}
      </section>

      {/* LISTINGS SECTION */}
      <section id="explore" className="container" style={{ paddingTop: 20 }}>
        <h2 style={styles.sectionTitle}>Latest Listings</h2>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading...</p>
        ) : listings.length === 0 ? (
          <p style={{ textAlign: "center" }}>No items yet. Be the first to sell something!</p>
        ) : (
          <div style={styles.grid}>
            {listings.map((item) => (
              <Link
                key={item._id}
                to={`/listing/${item._id}`}
                style={styles.card}
              >
                <img
                  src={item.imageUrl}
                  style={styles.image}
                  alt={item.title}
                />
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.price}>₹{item.price}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* SIMPLE CATEGORY DATA */
const categories = [
  { label: "Women", icon: "👗" },
  { label: "Men", icon: "👕" },
  { label: "Books", icon: "📚" },
  { label: "Kids", icon: "🧸" },
  { label: "Home", icon: "🏠" },
  { label: "Vintage", icon: "👜" },
];

const styles = {
  hero: {
    background:
      "linear-gradient(135deg, #bbf7d0, #22c55e, #15803d)",
    padding: "80px 20px",
    color: "white",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: 700,
    margin: "0 auto",
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: 900,
    lineHeight: 1.2,
  },
  heroText: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 1.6,
  },
  heroButtons: {
    marginTop: 22,
    display: "flex",
    gap: 12,
    justifyContent: "center",
  },
  sellButton: {
    background: "white",
    color: "#15803d",
    padding: "10px 18px",
    borderRadius: 999,
    fontWeight: 600,
    textDecoration: "none",
  },
  exploreButton: {
    color: "white",
    padding: "10px 18px",
    borderRadius: 999,
    textDecoration: "none",
    border: "2px solid white",
  },
  categories: {
    display: "flex",
    gap: 12,
    overflowX: "auto",
    padding: "15px 20px",
  },
  categoryCard: {
    minWidth: 100,
    minHeight: 100,
    background: "#f1f5f9",
    borderRadius: 18,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  categoryIcon: { fontSize: 28 },
  categoryLabel: { marginTop: 6, fontSize: 13 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 14,
    color: "#14532d",
    paddingLeft: 6,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 20,
  },
  card: {
    background: "white",
    padding: 10,
    borderRadius: 14,
    textDecoration: "none",
    color: "black",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  image: {
    width: "100%",
    height: 220,
    objectFit: "cover",
    borderRadius: 10,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: 600,
  },
  price: {
    fontWeight: 700,
    color: "#16a34a",
  },
};
