
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./CartSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((globalState) => globalState.cart);
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
    toast.success(`${item.name} removed from cart!`);
  };

  return (
    <div className="cart-container">
      <h1>🛒 My Cart Details</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <h3>Product Name: {item.name}</h3>
            <h3>Price: ₹{item.price}</h3>
            <h3>Quantity: {item.quantity}</h3>
            <h3>Total Price: ₹{item.price}</h3>

            <button onClick={() => handleRemove(item)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
