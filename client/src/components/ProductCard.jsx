import { Link } from "react-router-dom";

export default function ProductCard({ item }) {
  return (
    <Link to={`/listing/${item._id}`} style={styles.link}>
      <article className="card" style={styles.card}>
        <div style={styles.imageWrap}>
          {item.imageUrl ? (
            const cover = item.images?.[0] || item.imageUrl || "/placeholder.jpg";
<img src={cover} />
          ) : (
            <div style={styles.placeholder}>EcoThrift</div>
          )}
        </div>

        <div style={styles.body}>
          <p style={styles.title}>{item.title}</p>
          <p style={styles.meta}>
            {item.category || "Misc"} · {item.location || "Online"}
          </p>
          <div style={styles.footer}>
            <span style={styles.price}>₹{item.price}</span>
            <span className="pill">
              {item.condition || "Pre-loved"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

const styles = {
  link: {
    textDecoration: "none",
    color: "inherit",
  },
  card: {
    display: "flex",
    flexDirection: "column",
  },
  imageWrap: {
    position: "relative",
    width: "100%",
    paddingBottom: "120%", // tall fashion card
    overflow: "hidden",
  },
  image: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  placeholder: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "radial-gradient(circle at top, #bbf7d0, #22c55e, #0f766e)",
    color: "white",
    fontWeight: 600,
    fontSize: 16,
  },
  body: {
    padding: "10px 12px 12px",
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
    marginBottom: 8,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 15,
    fontWeight: 700,
    color: "#16a34a",
  },
};
