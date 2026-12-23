//importing 
import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { toast } from "react-toastify";
//function of veg items 
function Veg() {
//to send we dispatch
  const dispatch = useDispatch();
//array of veg food items 
  const vegetarianFoods = [
    {
      id: 1,
      name: 'Paneer Butter Masala',
      price: 180,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500',
      description: 'Rich and creamy paneer curry with Indian spices'
    },
    {
      id: 2,
      name: 'Veg Biryani',
      price: 150,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500',
      description: 'Aromatic basmati rice cooked with fresh vegetables'
    },
    {
      id: 3,
      name: 'Masala Dosa',
      price: 80,
      quantity: '1 Piece',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500',
      description: 'Crispy dosa filled with delicious potato masala'
    },
    {
      id: 4,
      name: 'Veg Fried Rice',
      price: 120,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500',
      description: 'Flavorful fried rice with fresh vegetables'
    },
    {
      id: 5,
      name: 'Chole Bhature',
      price: 130,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500',
      description: 'Spicy chickpea curry served with fluffy bhature'
    },
    {
      id: 6,
      name: 'Veg Pizza',
      price: 199,
      quantity: 'Medium',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
      description: 'Loaded with cheese, capsicum and fresh toppings'
    },
    {
      id: 7,
      name: 'Veg Burger',
      price: 99,
      quantity: '1 Piece',
      image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500',
      description: 'Crispy vegetable patty with fresh lettuce'
    },
    {
      id: 8,
      name: 'Paneer Tikka',
      price: 160,
      quantity: '6 Pieces',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500',
      description: 'Grilled paneer marinated with Indian spices'
    },
    {
      id: 9,
      name: 'Veg Momos',
      price: 90,
      quantity: '6 Pieces',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500',
      description: 'Steamed dumplings stuffed with vegetables'
    },
    {
      id: 10,
      name: 'Pav Bhaji',
      price: 100,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500',
      description: 'Mumbai-style spicy vegetable bhaji with pav'
    },
    {
      id: 11,
      name: 'Veg Manchurian',
      price: 130,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500',
      description: 'Crispy vegetable balls tossed in tangy sauce'
    },
    {
      id: 12,
      name: 'Dal Tadka',
      price: 110,
      quantity: '1 Bowl',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500',
      description: 'Traditional yellow dal with aromatic tadka'
    },
    {
      id: 13,
      name: 'Idli Sambar',
      price: 60,
      quantity: '3 Pieces',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500',
      description: 'Soft steamed idlis served with hot sambar'
    },
    {
      id: 14,
      name: 'Veg Noodles',
      price: 120,
      quantity: '1 Plate',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500',
      description: 'Delicious noodles tossed with vegetables'
    },
    {
      id: 15,
      name: 'Matar Paneer',
      price: 160,
      quantity: '1 Bowl',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500',
      description: 'Paneer and green peas cooked in creamy gravy'
    }
  ];
//add to cart function
  const handleAddToCart = (food) => {
    dispatch(addToCart({ ...food, category: "veg" }));
    toast.success(`${food.name} added to cart!`);
  };

  return (
    <div className="veg-container">

      <header className="veg-header">
        <div>
          <span className="veg-tag">100% VEGETARIAN</span>
          <h1>Delicious Veg Foods 🥗</h1>
          <p>Fresh flavours, delicious meals and happiness in every bite.</p>
        </div>
      </header>

      <div className="veg-section-title">
        <div>
          <h2>Explore Vegetarian Foods</h2>
          <p>Discover your favourite vegetarian dishes</p>
        </div>

        <span>{vegetarianFoods.length} Products</span>
      </div>

      <div className="veg-grid">

        {vegetarianFoods.map((food) => (
          <div className="veg-card" key={food.id}>

            <div className="veg-image-box">
              <span className="fresh-label">🌱 Veg</span>

              <img
                src={food.image}
                alt={food.name}
                loading="lazy"
              />
            </div>

            <div className="veg-info">

              <h3>{food.name}</h3>

              <p className="veg-description">
                {food.description}
              </p>

              <div className="veg-bottom">

                <div className="veg-price">
                  <h2>₹{food.price}</h2>
                  <span className="veg-quantity">
                    / {food.quantity}
                  </span>
                </div>

                <button
                  className="veg-add-btn"
                  onClick={() => handleAddToCart(food)}
                >
                  + Add to Cart
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Veg;
