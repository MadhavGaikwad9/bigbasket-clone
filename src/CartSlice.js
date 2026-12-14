
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      let existingItem = state.find(item => item.name === action.payload.name)
      if (existingItem) {
        existingItem.quantity += 1;
      }
      else {
        let finalObject = { ...action.payload, quantity: 1 };
        state.push(finalObject);
      }
    },

   removeFromCart: (state, action) => {
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
    incrementQuantity: (state, action) => {
  let item = state.find((item) => item.name === action.payload.name);
  if (item) {
    item.quantity += 1;
  }
},
  decrementQuantity: (state, action) => {
  let item = state.find((item) => item.name === action.payload.name);
  if (item && item.quantity > 1) {
    item.quantity -= 1;
  }
    },
  
    clearCart: (state) => {
  return [];
}
  },
});

export const { addToCart, removeFromCart ,incrementQuantity,decrementQuantity,clearCart} = cartSlice.actions;

export default cartSlice.reducer;
