import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { AboutPage } from './pages/AboutPage'
import { ContactsPage } from './pages/ContactsPage'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {index: true, element: <HomePage />},
      {path:"/catalog.html", element: <CatalogPage />},
      {path:"/about.html", element: <AboutPage />},
      {path:"/contacts.html", element: <ContactsPage />}
    ]
  }
])

function App() {

  return (
    <RouterProvider router={router} />
  );
}

export default App
