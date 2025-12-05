/**
 * Custom Hook for Wishlist Management
 * Handles wishlist/favorite operations
 */

"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} from "@/redux/slices/wishlistSlice";

export const useWishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist);

  const addItem = (product) => {
    dispatch(addToWishlist(product));
  };

  const removeItem = (productId) => {
    dispatch(removeFromWishlist({ id: productId }));
  };

  const toggle = (product) => {
    dispatch(toggleWishlist(product));
  };

  const clear = () => {
    dispatch(clearWishlist());
  };

  const isInWishlist = (productId) => {
    return wishlist.items.some((item) => item.id === productId);
  };

  const getItems = () => wishlist.items;
  const getCount = () => wishlist.items.length;

  return {
    items: wishlist.items,
    addItem,
    removeItem,
    toggle,
    clear,
    isInWishlist,
    getItems,
    getCount,
  };
};
