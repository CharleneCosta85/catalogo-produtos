import { useEffect, useState } from 'react'

import ProductList from '../components/ProductList'

import {
  getProdutos,
  deleteProduto
} from '../api/produtos'

function Home() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    carregarProdutos()
  }, [])

  async function carregarProdutos() {
    try {
      const response = await getProdutos()
      setProdutos(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  async function handleDelete(id) {
    const confirmar = confirm(
      'Deseja realmente excluir este produto?'
    )

    if (!confirmar) return

    try {
      await deleteProduto(id)

      carregarProdutos()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-white mb-6">
        Catálogo de Produtos
      </h1>

      <ProductList
        produtos={produtos}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default Home
