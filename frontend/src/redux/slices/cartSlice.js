import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalPrice: 0,
  totalItems: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { _id, name, price, image, quantity = 1 } = action.payload;

      const existingItem = state.items.find((item) => item.id === _id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          id: _id,
          name,
          price,
          image,
          quantity,
        });
      }

      state.totalItems += quantity;
      state.totalPrice += price * quantity;
    },

    removeFromCart: (state, action) => {
      const { id } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item) {
        state.totalItems -= item.quantity;
        state.totalPrice -= item.price * item.quantity;
        state.items = state.items.filter((item) => item.id !== id);
      }
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item) {
        const difference = quantity - item.quantity;
        state.totalItems += difference;
        state.totalPrice += item.price * difference;
        item.quantity = quantity;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalItems = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
