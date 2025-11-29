import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function NewListingPage() {
  const { token } = useAuth();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");

  const [imageFiles, setImageFiles] = useState([]);
  const [images, setImages] = useState([]); // Cloudinary URLs
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const combined = [...imageFiles, ...files].slice(0, 5); // max 5
    setImageFiles(combined);
  };

  const handleImageUpload = async () => {
    if (!imageFiles.length) return;
    setUploading(true);
    setMessage("");

    try{
      const uploadedUrls = [];

      for (const file of imageFiles) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
        }
      }

      setImages(uploadedUrls);
      setMessage("Images uploaded successfully.");
    } catch (err) {
      console.error("Cloudinary upload error:", err);
      setMessage("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!images.length) {
      setMessage("Please upload at least one image before posting.");
      return;
    }

    try {
      const res = await axios.post(
        `${API_BASE}/api/listings`,
        {
          title,
          price: Number(price),
          description,
          category,
          condition,
          location,
          images,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Listing created successfully!");
      console.log("Created listing:", res.data);

      // reset form
      setTitle("");
      setPrice("");
      setDescription("");
      setLocation("");
      setCategory("");
      setCondition("");
      setImageFiles([]);
      setImages([]);
    } catch (err) {
      console.error(err);
      setMessage(
        err?.response?.data?.message || "Error creating listing. Please try again."
      );
    }
  };

  return (
    <div className="container">
      <div style={styles.wrapper}>
        <h2 style={styles.heading}>Create a New Listing</h2>
        {message && <p style={styles.message}>{message}</p>}

        <div style={styles.layout}>
          {/* Left: form */}
          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Title</label>
            <input
              className="input"
              placeholder="E.g. Oversized denim jacket"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label style={styles.label}>Price (₹)</label>
            <input
              className="input"
              type="number"
              min="0"
              placeholder="E.g. 799"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <label style={styles.label}>Category</label>
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Kids">Kids</option>
              <option value="Books">Books</option>
              <option value="Home">Home</option>
              <option value="Vintage">Vintage</option>
            </select>

            <label style={styles.label}>Condition</label>
            <select
              className="input"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
            >
              <option value="">Select condition</option>
              <option value="New with tags">New with tags</option>
              <option value="Like new">Like new</option>
              <option value="Gently used">Gently used</option>
              <option value="Well loved">Well loved</option>
            </select>

            <label style={styles.label}>Location</label>
            <input
              className="input"
              placeholder="E.g. Mumbai, India"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <label style={styles.label}>Description</label>
            <textarea
              placeholder="Describe the item, fit, brand, flaws..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={styles.textarea}
            />

            <button type="submit" className="btn btn-primary" style={{ marginTop: 12 }}>
              Post Listing
            </button>
          </form>

          {/* Right: images */}
          <div style={styles.imagesPanel}>
            <h3 style={styles.subheading}>Photos (up to 5)</h3>

            <label style={styles.dropzone}>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <span>Click to choose images or drag & drop (max 5)</span>
            </label>

            {imageFiles.length > 0 && (
              <p style={styles.smallText}>
                Selected: {imageFiles.length} file{imageFiles.length > 1 ? "s" : ""}.
              </p>
            )}

            <button
              type="button"
              className="btn btn-outline"
              style={{ marginTop: 10 }}
              onClick={handleImageUpload}
              disabled={!imageFiles.length || uploading}
            >
              {uploading ? "Uploading..." : "Upload images"}
            </button>

            {/* Previews after upload */}
            {images.length > 0 && (
              <div style={styles.previewGrid}>
                {images.map((url, idx) => (
                  <div key={idx} style={styles.previewItem}>
                    <img src={url} alt={`preview-${idx}`} style={styles.previewImage} />
                    {idx === 0 && (
                      <span style={styles.primaryBadge}>Cover</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    marginTop: 30,
    background: "white",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
  },
  heading: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 14,
    color: "#14532d",
  },
  message: {
    fontSize: 13,
    marginBottom: 10,
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
    gap: 20,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: 500,
  },
  textarea: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #e2e8f0",
    minHeight: 90,
    resize: "vertical",
    fontSize: 14,
  },
  imagesPanel: {
    background: "#f9fafb",
    borderRadius: 16,
    padding: 14,
    border: "1px dashed #d1d5db",
  },
  subheading: {
    fontSize: 15,
    fontWeight: 600,
    marginBottom: 8,
  },
  dropzone: {
    borderRadius: 14,
    padding: 14,
    border: "1px dashed #94a3b8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    color: "#64748b",
    background: "white",
    cursor: "pointer",
  },
  smallText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 6,
  },
  previewGrid: {
    marginTop: 12,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
    gap: 8,
  },
  previewItem: {
    position: "relative",
    borderRadius: 10,
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(15,23,42,0.10)",
  },
  previewImage: {
    width: "100%",
    height: 80,
    objectFit: "cover",
  },
  primaryBadge: {
    position: "absolute",
    bottom: 4,
    left: 4,
    background: "rgba(22,163,74,0.9)",
    color: "white",
    fontSize: 10,
    padding: "2px 6px",
    borderRadius: 999,
  },
};
