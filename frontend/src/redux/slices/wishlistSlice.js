import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const { _id, name, price, image, category, ageGroup } = action.payload;

      const existingItem = state.items.find((item) => item.id === _id);

      if (!existingItem) {
        state.items.push({
          id: _id,
          name,
          price,
          image,
          category,
          ageGroup,
        });
      }
    },

    removeFromWishlist: (state, action) => {
      const { id } = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },

    toggleWishlist: (state, action) => {
      const { _id, name, price, image, category, ageGroup } = action.payload;
      const existingItem = state.items.find((item) => item.id === _id);

      if (existingItem) {
        state.items = state.items.filter((item) => item.id !== _id);
      } else {
        state.items.push({
          id: _id,
          name,
          price,
          image,
          category,
          ageGroup,
        });
      }
    },

    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const { addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
