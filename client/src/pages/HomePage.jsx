import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function HomePage() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/listings")
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch((err) => console.error("Error fetching listings:", err));

    socket.on("new_listing", (listing) => {
      setListings((prev) => [listing, ...prev]);
    });

    return () => {
      socket.off("new_listing");
    };
  }, []);

  return (
    <div className="container">
      <h2 style={styles.heading}>Latest Listings</h2>

      {listings.length === 0 ? (
        <p style={styles.emptyText}>No items yet.</p>
      ) : (
        <div style={styles.grid}>
  {listings.map((item) => {
    const cover = item.images?.[0] || item.imageUrl || "/placeholder.jpg";

    return (
      <Link
        key={item._id}
        to={`/listing/${item._id}`}
        style={styles.card}
      >
        <img src={cover} style={styles.image} alt={item.title} />
        <h3 style={styles.cardTitle}>{item.title}</h3>
        <p style={styles.price}>₹{item.price}</p>
      </Link>
    );
  })}
</div>

      )}
    </div>
  );
}

const styles = {
  heading: { fontSize: "24px", fontWeight: "600", marginBottom: "20px", color: "#14532d" },
  emptyText: { fontSize: "16px", color: "#475569", marginTop: "20px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    padding: "15px",
    background: "#ffffff",
    borderRadius: "12px",
    textDecoration: "none",
    color: "black",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  title: { fontSize: "18px", fontWeight: "600", marginTop: "10px" },
  price: { fontSize: "16px", marginTop: "5px", color: "#16a34a", fontWeight: "600" },
  image: { width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px" },
};
