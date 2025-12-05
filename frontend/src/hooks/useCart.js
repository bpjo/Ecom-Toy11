/**
 * Custom Hook for Cart Management
 * Handles cart operations
 */

"use client";

import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart, updateQuantity, clearCart } from "@/redux/slices/cartSlice";

export const useCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const addItem = (product, quantity = 1) => {
    dispatch(addToCart({ ...product, quantity }));
  };

  const removeItem = (productId) => {
    dispatch(removeFromCart({ id: productId }));
  };

  const updateItemQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
    } else {
      dispatch(updateQuantity({ id: productId, quantity }));
    }
  };

  const clear = () => {
    dispatch(clearCart());
  };

  const getItemCount = () => cart.totalItems;
  const getTotalPrice = () => cart.totalPrice;
  const getItems = () => cart.items;

  return {
    items: cart.items,
    totalPrice: cart.totalPrice,
    totalItems: cart.totalItems,
    addItem,
    removeItem,
    updateItemQuantity,
    clear,
    getItemCount,
    getTotalPrice,
    getItems,
  };
};
