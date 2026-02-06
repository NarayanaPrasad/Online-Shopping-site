import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import './App.css';
const productsData = [
    { name: 'Laptop', price: 50000,  image: 'laptop.jpg' },
    { name: 'Keyboard', price: 5000,  image: 'keyboard.jpg' },
    { name: 'headphones', price: 2900,  image: 'headphones.jpg' },
    { name: 'Mobile', price: 12500, image: 'mobile.jpg' },
    { name: 'Watch', price: 3089, image: 'watch.jpg' },
    { name: 'Washing Machine', price: 7500, image: 'washingmachine.png' },
    { name: 'Refrigerator', price: 62000, image: 'fridge.png' },
    { name: 'TV', price: 78000, image: 'TV.png' },
    { name: 'Mouse', price: 1089, image: 'download.jpg' },
    { name: 'Harddisk', price: 5600, image: 'harddisk.png' },
];
function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('user_cart')) || []);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  useEffect(() => {
    localStorage.setItem('user_cart', JSON.stringify(cart));
  }, [cart]);
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === product.name);
      if (existing) {
        return prev.map(item => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, id: Date.now(), quantity: 1 }];
    });
  };
  const removeFromCart = (id) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (item.quantity > 1) {
        return prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="logo"><img src="circle.png" id="img1" alt="Logo" /></div>
        <div><h1>Tech Corner</h1></div>
        <div className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>
          <div className="cart-trigger" onClick={() => setIsCartOpen(true)}>
            Cart <span id="cart-count">{cartCount}</span>
          </div>
        </div>
      </nav>
      <div id="cart-sidebar" className={`sidebar ${isCartOpen ? 'active' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2>Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="close-sidebar-btn">Close</button>
        </div>
        <div id="cart-items">
          {cart.length === 0 ? <p className="empty-msg">Empty cart</p> : cart.map(item => (
            <div className="cart-item" key={item.id}>
              <div>
                <p style={{ fontWeight: 600 }}>{item.name}</p>
                <p style={{ fontSize: '0.8rem', color: '#666' }}>₹{item.price} × {item.quantity} 
                  <span style={{ marginLeft: '8px', color: '#000', fontWeight: 700 }}>₹{item.price * item.quantity}</span>
                </p>
              </div>
              <button className="delete-btn" onClick={() => removeFromCart(item.id)}>−</button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div id="cart-footer" style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '1.1rem' }}>
                <span style={{ fontWeight: 600 }}>Total Value:</span>
                <span style={{ fontWeight: 800 }}>₹{totalValue}.00</span>
            </div>
            <button className="clear-btn" onClick={() => window.confirm("Clear everything?") && setCart([])}>Clear Entire Cart</button>
          </div>
        )}
      </div>
      <Routes>
        <Route path="/" element={
          <main className="container">
            <div className="filter-bar">
              <input  className =  "search" type="text" placeholder="Search items..." value={search} onChange={(e) => setSearch(e.target.value)} />

            </div>
            <div className="product-grid">
              {productsData.filter(p => (category === 'all' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()))
                .map((p, i) => (
                  <div className="product-card" key={i}>
                
                    <div className="product-image-container">
                        <img src={p.image} alt={p.name} className="product-img" />
                    </div>
                    <h3>{p.name}</h3>
                    <p>₹{p.price}.00</p>
                    <button className="add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                  </div>
              ))}
            </div>
          </main>
        } />
        <Route path="/about" element={
          <main className="container">
            <header className="page-header"><h1>About the Project</h1></header>
            <section className="content-card">
              <p>This is a modern online shopping platform developed by <strong>M. Manohar</strong>.</p><br/>
              <p>Built using CSS and <strong>React</strong>.</p>
          
              <div className="action-links">
                <Link to="/" className="btn-primary">Back to Shopping</Link>
                <Link to="/contact" className="btn-secondary">Get in Touch</Link>
              </div>
            </section>
          </main>
        } />
        <Route path="/contact" element={
          <main className="container">
            <header className="page-header"><h1>Any Queries?</h1><p>Contact below.</p></header>
            <div className="contact-grid">
              <div className="info-box"><h3>Bulk Orders</h3><p>Email: abc@gmail.com</p><p>Phone: +91 78xxx xxxxx</p></div>
              <div className="info-box"><h3>Returns & Issues</h3><p>Email: cba@gmail.com</p><p>Phone: +91 77xxx xxxxx</p></div>
            </div>
          </main>
        } />
      </Routes>
    </div>
  );
}
export default App;