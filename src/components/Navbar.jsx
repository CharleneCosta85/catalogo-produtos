import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-6 items-center shadow-md">
      <Link to="/" className="font-semibold hover:text-blue-400 transition">
        Home
      </Link>
      <Link to="/novo" className="font-semibold hover:text-blue-400 transition">
        Novo Produto
      </Link>
    </nav>
  )
}

export default Navbar