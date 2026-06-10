import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import NewProduct from './pages/NewProduct'
import EditProduct from './pages/EditProduct'

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-gray-800 text-white p-4 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/novo">Novo Produto</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/produto/:id"
          element={<ProductPage />}
        />

        <Route
          path="/novo"
          element={<NewProduct />}
        />

        <Route
          path="/editar/:id"
          element={<EditProduct />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App