import { useContext } from "react";
import { CartTable } from "../components/Cart/CartTable";
import { CartContext } from "../contexts/CartContext";
import { OrderForm } from "../components/Cart/OrderForm";

export const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  return (
    <>
      <CartTable items={cartItems} onDelete={removeFromCart} />
      <OrderForm items={cartItems} onClear={clearCart} />
    </>
  );
};
