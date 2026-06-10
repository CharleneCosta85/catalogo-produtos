function ProductDetail({ produto }) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-white">
      <img
        src={produto.imagem}
        alt={produto.nome}
        className="w-full max-w-md rounded-lg mb-6"
      />

      <h1 className="text-3xl font-bold mb-2">
        {produto.nome}
      </h1>

      <p className="text-pink-400 mb-2">
        Categoria: {produto.categoria}
      </p>

      <p className="text-green-400 text-2xl font-bold mb-4">
        R$ {produto.preco}
      </p>

      <p className="text-gray-300">
        {produto.descricao}
      </p>
    </div>
  )
}

export default ProductDetail