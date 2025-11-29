import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ListingPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/listings/${id}`);
        setListing(res.data);
      } catch (err) {
        console.error("Error loading listing:", err);
      }
      setLoading(false);
    };

    fetchListing();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!listing) return <p>Listing not found.</p>;

  const images = listing.images?.length ? listing.images : [listing.imageUrl];
  const cover = images?.[0] || "/placeholder.jpg";

  return (
    <div className="container" style={styles.container}>
      {/* IMAGE GALLERY */}
      <div style={styles.galleryWrapper}>
        <img src={cover} style={styles.mainImage} alt="main" />

        {images.length > 1 && (
          <div style={styles.thumbnailRow}>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                style={styles.thumbnail}
                alt={`thumb-${i}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* DETAILS */}
      <div style={styles.details}>
        <h1 style={styles.title}>{listing.title}</h1>
        <p style={styles.price}>₹{listing.price}</p>

        <p style={styles.label}>Condition:</p>
        <p>{listing.condition || "Not specified"}</p>

        <p style={styles.label}>Category:</p>
        <p>{listing.category || "-"}</p>

        <p style={styles.label}>Location:</p>
        <p>{listing.location || "-"}</p>

        <p style={styles.label}>Description:</p>
        <p>{listing.description || "-"}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: 20,
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: 30,
  },
  galleryWrapper: {},
  mainImage: {
    width: "100%",
    height: 400,
    objectFit: "cover",
    borderRadius: 12,
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
  thumbnailRow: {
    marginTop: 12,
    display: "flex",
    gap: 8,
  },
  thumbnail: {
    width: 70,
    height: 70,
    objectFit: "cover",
    borderRadius: 8,
    cursor: "pointer",
    border: "2px solid #e2e8f0",
  },
  details: {},
  title: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: 600,
    color: "#16a34a",
    marginBottom: 16,
  },
  label: {
    marginTop: 10,
    fontWeight: 600,
  },
};
