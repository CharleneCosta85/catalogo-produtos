import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { getProdutoById } from '../api/produtos'
import ProductDetail from '../components/ProductDetail'

function ProductPage() {
  const { id } = useParams()

  const [produto, setProduto] = useState(null)

  useEffect(() => {
    carregarProduto()
  }, [])

  async function carregarProduto() {
    try {
      const response = await getProdutoById(id)
      setProduto(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  if (!produto) {
    return <p className="text-white">Carregando...</p>
  }

  return (
    <div className="p-6">
      <ProductDetail produto={produto} />
    </div>
  )
}

export default ProductPage