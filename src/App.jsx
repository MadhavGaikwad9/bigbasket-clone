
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
import Register from "./Registration";
import Login from "./Login";

function App() {
  const cartItems = useSelector((state) => state.cart);
   let user = JSON.parse(localStorage.getItem("loggedInUser"));
let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }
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
            {/* <li><Link to="/register">Register</Link></li> */}
            <li><Link to="/aboutus">About Us</Link></li>
          </ul>
            {user ? (
              <>
                <span>Welcome {user.email.substring(0,user.email.indexOf("@"))}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login" className="nav-link">
              <span>Login</span>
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
            {/* <Route path="/register" element={<Register />} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/aboutus" element={<AboutUs />} />
            
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
