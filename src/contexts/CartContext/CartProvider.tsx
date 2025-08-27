import { useState, type ReactNode } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { CartContext } from "./CartContext";

import type { CartItem } from "../../types/data.types";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { storedValue, setStoredValue } = useLocalStorage<CartItem[]>(
    "cartItems",
    [],
  );
  const [cartItems, setCartItem] = useState<CartItem[]>(storedValue);

  const addToCart = (cartItem: CartItem) => {
    setCartItem((prev) => {
      const existingIndex = cartItems.findIndex(
        (item) => item.id == cartItem.id && item.size == cartItem.size,
      );

      if (existingIndex !== -1) {
        const updated = [...prev];

        updated[existingIndex] = {
          ...updated[existingIndex],
          count: updated[existingIndex].count + cartItem.count,
        };
        setStoredValue(updated);
        return updated;
      }

      setStoredValue([...prev, cartItem]);
      return [...prev, cartItem];
    });
  };

  const removeFromCart = (id: number, size: string) => {
    setCartItem((prev) => {
      const updated = prev.filter(
        (item) => !(item.id === id && item.size === size),
      );

      setStoredValue(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCartItem(() => {
      setStoredValue([]);
      return [];
    });
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
