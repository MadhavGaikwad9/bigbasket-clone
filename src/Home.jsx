
import React from "react";
import "./Home.css";

function Home() {
  const categories = [
    { icon: "🍕", name: "Pizza" },
    { icon: "🍔", name: "Burgers" },
    { icon: "🍗", name: "Chicken" },
    { icon: "🍜", name: "Noodles" },
    { icon: "🥗", name: "Healthy" },
    { icon: "🍰", name: "Desserts" },
  ];

  const popularFoods = [
    {
      id: 1,
      name: "Cheese Pizza",
      category: "Italian Food",
      price: 249,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
      tag: "Bestseller",
    },
    {
      id: 2,
      name: "Classic Burger",
      category: "Fast Food",
      price: 149,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
      tag: "Popular",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      category: "Indian Food",
      price: 199,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
      tag: "Must Try",
    },
    {
      id: 4,
      name: "French Fries",
      category: "Snacks",
      price: 99,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
      tag: "Trending",
    },
  ];

  const features = [
    {
      icon: "🚀",
      title: "Fast Delivery",
      description: "Fresh food delivered to your doorstep quickly.",
    },
    {
      icon: "🥗",
      title: "Fresh Ingredients",
      description: "We use quality ingredients for every meal.",
    },
    {
      icon: "💳",
      title: "Easy Payments",
      description: "Simple and secure payment experience.",
    },
    {
      icon: "⭐",
      title: "Best Quality",
      description: "Delicious meals with excellent quality.",
    },
  ];

  return (
    <div className="food-website">

      {/* Hero Section */}
      <section className="food-hero" id="home">
        <div className="food-hero-content">
          <span className="hero-tag">
            🔥 Delicious Food, Delivered Fresh
          </span>

          <h1>
            Enjoy Your
            <br />
            Favorite <span>Food</span>
            <br />
            Anytime!
          </h1>

          <p>
            Discover delicious meals made with fresh ingredients.
            Order your favorite food online and enjoy happiness
            delivered straight to your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="#popular" className="primary-food-btn">
              Explore Menu →
            </a>

            <a href="#categories" className="secondary-food-btn">
              View Categories
            </a>
          </div>

          <div className="hero-reviews">
            <div className="review-avatars">
              <span>👨</span>
              <span>👩</span>
              <span>🧑</span>
            </div>

            <div>
              <strong>4.8/5 Rating ⭐</strong>
              <p>Loved by food lovers</p>
            </div>
          </div>
        </div>

        <div className="food-hero-image">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000"
            alt="Delicious fresh food"
          />

          <div className="hero-floating-card">
            <span>🍔</span>
            <div>
              <strong>Fresh & Tasty</strong>
              <small>Made with love</small>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="food-features">
        {features.map((feature, index) => (
          <div className="food-feature-card" key={index}>
            <span>{feature.icon}</span>

            <div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section
        className="food-categories section"
        id="categories"
      >
        <div className="food-section-heading">
          <span>EXPLORE MENU</span>
          <h2>Our Food Categories</h2>
          <p>
            Choose from a variety of delicious food options.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <div>{category.icon}</div>
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Foods */}
      <section
        className="popular-foods section"
        id="popular"
      >
        <div className="food-section-heading">
          <span>OUR SPECIAL MENU</span>
          <h2>Popular Dishes</h2>
          <p>
            Our most loved dishes, specially prepared for you.
          </p>
        </div>

        <div className="popular-food-grid">
          {popularFoods.map((food) => (
            <div
              className="popular-food-card"
              key={food.id}
            >
              <div className="popular-food-image">
                <img
                  src={food.image}
                  alt={food.name}
                />

                <span className="food-tag">
                  {food.tag}
                </span>
              </div>

              <div className="popular-food-info">
                <div className="food-rating">
                  ⭐ {food.rating}
                </div>

                <small>{food.category}</small>
                <h3>{food.name}</h3>

                <div className="food-price-row">
                  <h3>₹{food.price}</h3>
                  <span>Fresh & Delicious</span>
                </div>

                <button className="add-food-btn">
                  + Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section
        className="food-offer section"
        id="offers"
      >
        <div className="offer-content">
          <span>🎉 SPECIAL OFFER</span>

          <h2>
            Delicious Food
            <br />
            At Amazing Prices!
          </h2>

          <p>
            Explore our delicious menu and enjoy amazing
            meals with your friends and family.
          </p>

          <a href="#popular">
            Order Your Favorite Food →
          </a>
        </div>

        <div className="offer-image">
          <img
            src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
            alt="Delicious burger offer"
          />
        </div>
      </section>

      {/* Contact */}
      <section
        className="food-contact section"
        id="contact"
      >
        <div className="food-section-heading">
          <span>CONTACT US</span>
          <h2>We Are Here For You</h2>
          <p>
            Have questions? Get in touch with our team.
          </p>
        </div>

        <div className="food-contact-details">
          <div>
            <span>📍</span>
            <h3>Our Location</h3>
            <p>Hyderabad, Telangana, India</p>
          </div>

          <div>
            <span>📞</span>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div>
            <span>✉️</span>
            <h3>Email Us</h3>
            <p>support@foodie.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="food-footer">
        <h2>🍽️ Foodie.</h2>
        <p>Good Food, Good Mood.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#popular">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2026 Foodie. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
