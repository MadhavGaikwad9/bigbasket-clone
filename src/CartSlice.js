
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      state.push({
        ...action.payload,
        cartId: `${action.payload.category}-${action.payload.id}`,
      });
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.cartId !== action.payload
      );
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
