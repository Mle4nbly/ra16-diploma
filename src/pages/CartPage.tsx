import { CartTable } from "../components/Cart/CartTable";
import { OrderForm } from "../components/Cart/OrderForm";

import { CartContext } from "../contexts/CartContext/CartContext";

import { useContext } from "react";

export const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  return (
    <>
      <CartTable items={cartItems} onDelete={removeFromCart} />
      <OrderForm items={cartItems} onClear={clearCart} />
    </>
  );
};
