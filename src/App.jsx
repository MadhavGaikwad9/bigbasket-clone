import React, { useState } from "react";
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

import Register from "./Registration";
import Login from "./Login";

function App() {
  const cartItems = useSelector((state) => state.cart);

const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("loggedInUser"))
);

const logoutLogics = () => {
  localStorage.removeItem("loggedInUser");
  setUser(null);
};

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
            <li><Link to="/veg">🥦 Veg</Link></li>
            <li><Link to="/nonveg">🍗 Non-Veg</Link></li>

            <li>
              <Link to="/cart">
                🛒 Cart ({cartItems.length})
              </Link>
            </li>

            <li><Link to="/aboutus">About Us</Link></li>
          </ul>

          {user ? (
            <>
              <span>
                Welcome {user.email.substring(0, user.email.indexOf("@"))}
              </span>
              <button onClick={logoutLogics}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="nav-link">
              Login
            </Link>
          )}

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

            {/* Authentication Routes */}
          <Route
  path="/login"
  element={<Login setUser={setUser} />}
/>
            <Route path="/register" element={<Register />} />

          </Routes>

        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;