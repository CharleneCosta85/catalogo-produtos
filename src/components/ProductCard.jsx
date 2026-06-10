import { Link } from 'react-router-dom'

function ProductCard({ produto, onDelete }) {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
      <img
        src={produto.imagem}
        alt={produto.nome}
        className="w-full h-52 object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold text-white mt-4">
        {produto.nome}
      </h2>

      <p className="text-pink-400">
        {produto.categoria}
      </p>

      <p className="text-green-400 font-bold text-lg">
        R$ {produto.preco}
      </p>

      <div className="flex gap-2 mt-4">
        <Link
          to={`/produto/${produto.id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Detalhes
        </Link>

        <Link
          to={`/editar/${produto.id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Editar
        </Link>

        <button
          onClick={() => onDelete(produto.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Excluir
        </button>
      </div>
    </div>
  )
}

export default ProductCard