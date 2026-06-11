import { useEffect, useState } from 'react'
import ProductList from '../components/ProductList'
import { getProdutos, deleteProduto } from '../api/produtos'

function Home() {
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(true) // Estado de loading
  const [erro, setErro] = useState(null)       // Estado de erro
  const [busca, setBusca] = useState('')        // Estado da barra de busca
  const [categoria, setCategoria] = useState('') // Estado do filtro por categoria

  useEffect(() => {
    carregarProdutos()
  }, [])

  async function carregarProdutos() {
    try {
      setLoading(true)
      setErro(null)
      const response = await getProdutos()
      setProdutos(response.data)
    } catch (error) {
      console.error(error)
      setErro('Não foi possível carregar os produtos. Tente novamente mais tarde.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    const confirmar = confirm('Deseja realmente excluir este produto?')
    if (!confirmar) return

    try {
      await deleteProduto(id)
      carregarProdutos()
    } catch (error) {
      console.error(error)
      alert('Erro ao excluir o produto.')
    }
  }

  // 🔥 A MÁGICA DOS FILTROS: Filtra a lista de produtos em tempo real
  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeBusca = produto.nome.toLowerCase().includes(busca.toLowerCase())
    const correspondeCategoria = categoria === '' || produto.categoria === categoria
    return correspondeBusca && correspondeCategoria
  })

  // Extrai as categorias dinamicamente para colocar no select (sem repetir)
  const categoriasDisponiveis = [...new Set(produtos.map(p => p.categoria).filter(Boolean))]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">Catálogo de Produtos</h1>

      {/* 🛠️ BARRA DE BUSCA E FILTRO (TAILWIND) */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Buscar produto pelo nome..."
          className="flex-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        <select
          className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Todas as Categorias</option>
          {categoriasDisponiveis.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* 🔄 FEEDBACK VISUAL: LOADING */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-400">Carregando catálogo...</p>
        </div>
      )}

      {/* ⚠️ FEEDBACK VISUAL: ERRO */}
      {erro && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-lg mb-6 text-center">
          {erro}
        </div>
      )}

      {/* 📦 EXIBIÇÃO DOS PRODUTOS FILTRADOS */}
      {!loading && !erro && (
        produtosFiltrados.length > 0 ? (
          <ProductList produtos={produtosFiltrados} onDelete={handleDelete} />
        ) : (
          <p className="text-gray-400 text-center py-12">Nenhum produto encontrado para a sua busca.</p>
        )
      )}
    </div>
  )
}

export default Home