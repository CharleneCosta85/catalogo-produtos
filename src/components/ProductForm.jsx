import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProduto } from '../api/produtos'

function ProductForm() {
  const navigate = useNavigate()
  
  // Estados locais para controle dos campos do formulário (Inputs Controlados)
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')
  const [categoria, setCategoria] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    // Validação básica de segurança exigida
    if (!nome || !preco) {
      alert('Por favor, preencha o Nome e o Preço.')
      return
    }

    try {
      setEnviando(true)
      // Disparo do método POST via Axios
      await createProduto({ nome, preco, descricao, imagem, categoria })
      alert('Produto cadastrado com sucesso!')
      navigate('/') // Retorna para a listagem
    } catch (error) {
      console.error(error)
      alert('Erro ao cadastrar produto.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto bg-gray-900 p-6 rounded-xl shadow-lg">
      <input
        type="text"
        placeholder="Nome do Produto"
        className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Preço (Ex: 59.90)"
        className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <input
        type="text"
        placeholder="URL da Imagem"
        className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
        value={imagem}
        onChange={(e) => setImagem(e.target.value)}
      />

      <input
        type="text"
        placeholder="Categoria"
        className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />

      <textarea
        placeholder="Descrição detalhada do produto..."
        className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500 h-24"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <button 
        disabled={enviando}
        className="bg-green-600 hover:bg-green-500 transition text-white p-3 rounded-lg font-bold disabled:opacity-50"
      >
        {enviando ? 'Salvando...' : 'Salvar Produto'}
      </button>
    </form>
  )
}

export default ProductForm