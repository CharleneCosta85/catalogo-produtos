import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import NewProduct from './pages/NewProduct'
import EditProduct from './pages/EditProduct'

function App() {
  return (
    <BrowserRouter>
      {/* Componente global de navegação isolado */}
      <Navbar />

      {/* Gerenciamento das rotas da aplicação */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Rota dinâmica para detalhes usando parâmetro ID */}
        <Route path="/produto/:id" element={<ProductPage />} />
        <Route path="/novo" element={<NewProduct />} />
        {/* Rota dinâmica para edição de registro existente */}
        <Route path="/editar/:id" element={<EditProduct />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App