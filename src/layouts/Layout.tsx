import { Header } from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { CartProvider } from "../contexts/CartContext/CartProvider";
import { Banner } from "./Banner";

export const Layout = () => {
  return (
    <CartProvider>
      <Header />
      <main className="container">
        <div className="row">
          <div className="col">
            <Banner />
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </CartProvider>
  );
};
