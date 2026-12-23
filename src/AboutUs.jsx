
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">WELCOME TO FOODIE</span>
          <h1>Good Food, <span>Good Mood!</span></h1>
          <p>
            Your favorite food, delivered fresh to your doorstep.
            We make ordering delicious food simple, fast and enjoyable.
          </p>
          <a href="/home" className="about-btn">Explore Food</a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious healthy food"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about-intro">
        <h2>Who We Are</h2>
        <p>
          Foodie is an online food ordering platform designed to bring
          delicious food closer to everyone. From fresh vegetarian meals
          to tasty non-vegetarian dishes, we provide a convenient way
          to explore your favorite food and order it with ease.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="about-cards">
        <div className="about-card">
          <div className="about-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To make food ordering easy, affordable and convenient
            by providing customers with a smooth online experience.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">🌟</div>
          <h3>Our Vision</h3>
          <p>
            To become a trusted food ordering platform where
            customers can discover and enjoy their favorite meals.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">❤️</div>
          <h3>Our Values</h3>
          <p>
            We believe in quality, customer satisfaction,
            convenience and creating a delightful food experience.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <h2>Why Choose Foodie?</h2>

        <div className="about-features">
          <div>🥗 <h3>Wide Food Choices</h3>
            <p>Explore delicious veg and non-veg options.</p>
          </div>

          <div>⚡ <h3>Easy Ordering</h3>
            <p>Browse food and add your favorites to the cart.</p>
          </div>

          <div>🛒 <h3>Simple Cart</h3>
            <p>Manage your selected food items conveniently.</p>
          </div>

          <div>📱 <h3>User Friendly</h3>
            <p>Enjoy a clean and responsive shopping experience.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="about-footer">
        <h2>Made with ❤️ for Food Lovers</h2>
        <p>Foodie - Good Food, Good Mood!</p>
      </section>

    </div>
  );
}

export default AboutUs;
