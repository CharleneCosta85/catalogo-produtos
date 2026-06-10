import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
  getProdutoById,
  updateProduto
} from '../api/produtos'

function EditProduct() {
  const { id } = useParams()

  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')
  const [categoria, setCategoria] = useState('')

  useEffect(() => {
    carregarProduto()
  }, [])

  async function carregarProduto() {
    const response = await getProdutoById(id)

    const produto = response.data

    setNome(produto.nome)
    setPreco(produto.preco)
    setDescricao(produto.descricao)
    setImagem(produto.imagem)
    setCategoria(produto.categoria)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    await updateProduto(id, {
      nome,
      preco,
      descricao,
      imagem,
      categoria
    })

    alert('Produto atualizado!')

    navigate('/')
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl text-white mb-6">
        Editar Produto
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="border p-2 rounded"
        />

        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="border p-2 rounded"
        />

        <button className="bg-green-500 text-white p-2 rounded">
          Salvar Alterações
        </button>
      </form>
    </div>
  )
}

export default EditProduct