import { createContext, useState, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export type CartItem = {
  id: number;
  title: string;
  size: string;
  count: number;
  price: number;
};

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: CartItem) => void;
  removeFromCart: (id: number, size: string) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType>({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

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
