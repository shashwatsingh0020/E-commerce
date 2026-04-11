import React, { useState } from "react";
import "./App.css";

const productsData = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    price: 799,
    category: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Oversized White Tee",
    price: 999,
    category: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Casual Denim Shirt",
    price: 1799,
    category: "Shirts",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Streetwear Hoodie",
    price: 1899,
    category: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Slim Fit Jeans",
    price: 1699,
    category: "Jeans",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Men Sneakers",
    price: 2999,
    category: "Shoes",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80",
  },
];

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const filteredProducts = productsData.filter((product) => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">New Shop</h1>
        <div>
          Cart: <strong>{cartCount}</strong>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h2>Flat 40% OFF On New Arrivals 🔥</h2>
          <p>Upgrade Your Style with Premium Boys Collection</p>
          <button className="shop-btn">Explore Now</button>
        </div>

        <img
          className="offer-image"
          src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=600&q=80"
          alt="Offer"
        />
      </header>

      {/* Search & Filter */}
      <section className="filters">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="T-Shirts">T-Shirts</option>
          <option value="Shirts">Shirts</option>
          <option value="Hoodies">Hoodies</option>
          <option value="Jeans">Jeans</option>
          <option value="Shoes">Shoes</option>
        </select>
      </section>

      {/* Products */}
      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="card-body">
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <button className="add-btn" onClick={addToCart}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 New Shop
          . All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
