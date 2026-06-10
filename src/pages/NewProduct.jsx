import ProductForm from '../components/ProductForm'

function NewProduct() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Novo Produto
      </h1>

      <ProductForm />
    </div>
  )
}

export default NewProduct