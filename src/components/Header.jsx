import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="px-10 py-5 flex justify-between items-center border-b border-gray-100">
      <h1 className="text-2xl font-bold text-orange-600">Planly</h1>

      <nav className="flex items-center space-x-8">
        <a href="#home" className="text-gray-600 no-underline hover:text-orange-500">
          Home
        </a>
        <a href="#about" className="text-gray-600 no-underline hover:text-orange-500">
          About
        </a>
        <a href="#features" className="text-gray-600 no-underline hover:text-orange-500">
          Features
        </a>
        <Link
          to="/auth"
          className="bg-orange-500 text-white px-5 py-2 rounded-lg no-underline hover:bg-orange-600"
        >
          Get Started
        </Link>
      </nav>
    </header>
  )
}

export default Header