
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.cartId));
    toast.error(`${item.name} removed from cart!`);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="cart-container">
      <h1>🛒 My Cart Details</h1>
<ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
          <>
            <button onClick={() => {
  dispatch(clearCart());
}}>
  Clear Cart
</button>
            {cartItems.map((item) => (
    
            <div className="cart-item" key={item.cartId}>
              <h3>Product Name: {item.name}</h3>
              <h3>Price: ₹{item.price}</h3>
             
                <button onClick={() => {
                  dispatch(decrementQuantity(item));
                }}>
                  -
                </button>
              <h3>Quantity: {item.quantity}</h3>
               <button onClick={() => {
                dispatch(incrementQuantity(item));
      }}>
  +
              </button>
              <h3>Total Price: ₹{item.price}</h3>

 <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
            </div>
          ))}

          <h2>Grand Total: ₹{totalPrice}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;