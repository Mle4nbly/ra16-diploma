import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Layout } from "./layouts/Layout";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactsPage } from "./pages/ContactsPage";
import { CartPage } from "./pages/CartPage";
import { ErrorPage } from "./pages/ErrorPage";
import { CardPage } from "./pages/CardPage";

import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/catalog", element: <CatalogPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/contacts", element: <ContactsPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/catalog/:id", element: <CardPage /> },
      { path: "*", element: <ErrorPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
