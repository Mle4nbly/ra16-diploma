import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Catalog } from './pages/Catalog'
import { About } from './pages/About'
import { Contacts } from './pages/Contacts'
import { Cart } from './pages/Cart'
import { Error } from './pages/Error'

import './App.css'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {index: true, element: <Home />},
      {path:"/catalog.html", element: <Catalog />},
      {path:"/about.html", element: <About />},
      {path:"/contacts.html", element: <Contacts />},
      {path:"/cart.html", element: <Cart />},
      {path:"*", element:<Error />}
    ]
  }
])

function App() {

  return (
    <RouterProvider router={router} />
  );
}

export default App
