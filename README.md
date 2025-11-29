<div align="center">
  <h1>🌿 EcoThrift</h1>
  <p><em>A sustainable marketplace to buy and sell pre-loved items.</em></p>

  <p>
    Built with <b>React</b>, <b>Node.js</b>, <b>Express</b>, <b>MongoDB</b>, and <b>Cloudinary</b>.
  </p>

  <p>
    <strong>Author:</strong> <a href="https://github.com/5hreyv">Shreya Katare</a>
  </p>
</div>

---

## ✨ Overview

**EcoThrift** is a full-stack eco-friendly marketplace designed to promote circular fashion and sustainable living.  
Users can buy and sell second-hand items, manage dual buyer/seller dashboards, upload multiple product photos, and log in securely through Google Authentication.

The platform encourages mindful consumption by giving pre-loved items a second life.

---

## 🚀 Features

### 🔐 Authentication
- Email & Password login  
- Google Login (Google Identity Services)  
- JWT-based session handling  
- Role switching (Buyer ↔ Seller)  

### 🛍 Buyer Features
- Browse latest listings  
- View product details with image gallery  
- Saved items (wishlist)  
- Purchase history
- Realtime messages with sellers 

### 🧵 Seller Features
- Create listings with **up to 5 images**  
- Cloudinary multi-image upload  
- Manage active listings 
- View buyer messages 
- Earnings dashboard 

### 🎨 UI & UX
- Modern, clean eco-themed UI  
- ThredUp-style homepage with hero banner and categories  
- Seller and buyer dashboards with sidebar navigation  
- Optimized mobile responsiveness  
- Custom styling (CSS-in-JS)  

### ⚙️ Developer Features
- Modular folder structure  
- Environment variables for security  
- Protected API routes  
- Socket.io integrated for realtime updates (future chat system)  
- Easy to deploy on Vercel / Render  

---

## 🏗️ Tech Stack

### **Frontend**
- React (Vite)
- React Router DOM
- Axios
- Google Identity Services
- Cloudinary Upload API

### **Backend**
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT Authentication  
- Bcrypt  
- Socket.io  

### **Storage**
- MongoDB Atlas  
- Cloudinary  

---

## 📁 Folder Structure

```
ecothrift/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/              # Axios API calls
│   │   ├── components/       # Navbar, cards, widgets
│   │   ├── context/          # Auth context
│   │   ├── pages/            # All pages
│   │   ├── styles/           # Style utilities
│   │   └── App.jsx
│   └── vite.config.js
│
├── server/                    # Backend API
│   ├── src/
│   │   ├── routes/           # Auth, listings, etc
│   │   ├── models/           # User, Listing schema
│   │   ├── middleware/       # Auth middleware
│   │   └── index.js          # Main server file
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🔧 Environment Variables

### **server/.env**
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### **client/.env**
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

---

## 🛠️ Getting Started

### 1️⃣ Clone the repository
```
git clone https://github.com/5hreyv/ecothrift.git
cd ecothrift
```

### 2️⃣ Setup the backend
```
cd server
npm install
npm run dev
```
Backend runs at:  
`http://localhost:5000`

### 3️⃣ Setup the frontend
```
cd client
npm install
npm run dev
```
Frontend runs at:  
`http://localhost:5173`

---

## 🗺️ Roadmap

- ❤️ Wishlist system  
- 🔎 Search + filters  
- 💬 Realtime chat between buyers & sellers  
- 🛒 Checkout + order management  
- 📦 Delivery & shipping options  
- 📈 Seller analytics dashboard  
- 🚨 Admin moderation panel  
- 👤 Profile page with editable info  
- 🌙 Dark mode  
- 📱 Enhanced mobile layout  

---

## 🤝 Contributing

Pull requests are welcome!  
If you'd like to contribute:

1. Fork the repo  
2. Create a new branch  
3. Make changes  
4. Submit a PR  

---

## 🧑‍💻 Author

**Shreya Katare**  
GitHub: https://github.com/5hreyv  

---

## 📜 License

This project is licensed under the **MIT License**.

---

<div align="center">
  <strong>EcoThrift — Shop Sustainably, Sell Mindfully 🌱</strong>
</div>
