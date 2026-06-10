import { useState } from 'react'
import { createProduto } from '../api/produtos'

function ProductForm() {
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')
  const [categoria, setCategoria] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    if (!nome || !preco) {
      alert('Preencha os campos')
      return
    }

    await createProduto({
      nome,
      preco,
      descricao,
      imagem,
      categoria
    })

    alert('Produto cadastrado!')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <input
        type="text"
        placeholder="Nome"
        className="border p-2"
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Preço"
        className="border p-2"
        onChange={(e) => setPreco(e.target.value)}
      />

      <input
        type="text"
        placeholder="Imagem URL"
        className="border p-2"
        onChange={(e) => setImagem(e.target.value)}
      />

      <input
        type="text"
        placeholder="Categoria"
        className="border p-2"
        onChange={(e) => setCategoria(e.target.value)}
      />

      <textarea
        placeholder="Descrição"
        className="border p-2"
        onChange={(e) => setDescricao(e.target.value)}
      />

      <button className="bg-green-500 text-white p-2 rounded">
        Salvar
      </button>
    </form>
  )
}

export default ProductForm