import ProductCard from './ProductCard'

function ProductList({ produtos, onDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {produtos.map((produto) => (
        <ProductCard
          key={produto.id}
          produto={produto}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ProductList