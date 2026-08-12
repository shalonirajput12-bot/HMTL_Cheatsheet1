
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            MyStore
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </a>

            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              About
            </a>

            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Products
            </a>

            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Contact
            </a>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a
              href="#"
              className="block text-gray-700 hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-blue-600"
            >
              About
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-blue-600"
            >
              Services
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-blue-600"
            >
              Contact
            </a>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

