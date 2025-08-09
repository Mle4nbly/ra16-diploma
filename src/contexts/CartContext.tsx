import { createContext, useState, type ReactNode } from "react";

export type Product = {
  id: string,
  title: string,
  size: string,
  price: number
}

export type CartContextType = {
  cartItems: Product[],
  addToCart: (product: Product) => void,
  removeFromCart: (id: string) => void
}

export const CartContext = createContext<CartContextType>({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {}
});

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems] = useState<Product[]>([])

  const addToCart = (product: Product) => {
    cartItems.push(product);
  }

  const removeFromCart = (id: string) => {
    cartItems.filter(item => item.id !== id)
  }
 
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}
