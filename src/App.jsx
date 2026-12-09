
import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Cart from "./Cart";
import AboutUs from "./AboutUs";
import { ToastContainer } from "react-toastify";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart);

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="app-container">

        {/* Foodie Navbar */}
        <nav className="food-navbar">

          <Link to="/home" className="food-logo">
            <span>🍽️</span>
            <div>
              <h2>Foodie<span>.</span></h2>
              <small>Good Food, Good Mood</small>
            </div>
          </Link>

          <ul className="food-nav-links">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/home#categories">Categories</Link></li>
            <li><Link to="/home#popular">Popular Foods</Link></li>
            <li><Link to="/home#offers">Offers</Link></li>
            <li><Link to="/home#contact">Contact</Link></li>
            <li><Link to="/veg">🥦 Veg</Link></li>
            <li><Link to="/nonveg">🍗 Non-Veg</Link></li>
            <li>
              <Link to="/cart">
                🛒 Cart ({cartItems.length})
              </Link>
            </li>
            <li><Link to="/aboutus">About Us</Link></li>
          </ul>

          <Link to="/home#popular" className="nav-order-btn">
            Order Now →
          </Link>

        </nav>

        {/* Pages */}
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/aboutus" element={<AboutUs />} />
            
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
