import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Menu, X } from "lucide-react"; // ✅ clean icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { orders } = useCart();

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src="/logo.png" className="h-12 p-2" alt="Logo" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-indigo-500">Home</Link>

            {/* Products Dropdown */}
            <div className="relative group">
              <span className="cursor-pointer font-semibold">
                Products ▾
              </span>
              <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 rounded-md w-44 transition duration-300 ease-in-out">
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/products/mens">Mens</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/products/womens">Womens</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/products/kids">Kids</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/products/home">Home Equipments</Link>
                </li>

                {/* Electronics Sub Dropdown */}
                <li className="relative hover:bg-gray-100 group/electronics">
                  <button className="w-full text-left px-4 py-2">
                    Electronics ▸
                  </button>
                  <ul className="absolute left-full top-0 hidden group-hover/electronics:block bg-white shadow-lg rounded w-52 transition duration-300 ease-in-out">
                    <li>
                      <Link to="/electronics/laptops" className="block px-4 py-2 hover:bg-gray-100">
                        Laptops
                      </Link>
                    </li>
                    <li>
                      <Link to="/electronics/mobiles" className="block px-4 py-2 hover:bg-gray-100">
                        Mobile Phones
                      </Link>
                    </li>
                    <li>
                      <Link to="/electronics/accessories" className="block px-4 py-2 hover:bg-gray-100">
                        Mobile Accessories
                      </Link>
                    </li>
                    <li>
                      <Link to="/electronics/speakers" className="block px-4 py-2 hover:bg-gray-100">
                        Speakers & Bluetooth
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <Link to="/deals" className="hover:text-indigo-500">Deals</Link>
            <Link to="/contact" className="hover:text-indigo-500">Contact</Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search products"
              className="hidden sm:block border rounded-md px-2 py-1 text-sm"
            />

            {/* Orders Icon */}
            <Link to="/OrdersPage" className="relative">
              🛍️
              {orders.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  {orders.length}
                </span>
              )}
            </Link>

            {/* Auth Section */}
            {user ? (
              <div className="relative group">
              <button className="w-8 h-12 rounded-full ml-8 text-white flex items-center justify-center">
                  <img src="/user.png" alt="" />
                </button>
                <div className="absolute right-0 mt-2 w-28 bg-white shadow-md rounded-md hidden group-hover:block transition">
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-blue-400 text-white px-3 py-1 rounded-md text-sm"
              >
                Login
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col space-y-2 px-4 py-2 bg-white shadow-md">
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/products/mens" onClick={() => setIsOpen(false)}>Mens</Link></li>
          <li><Link to="/products/womens" onClick={() => setIsOpen(false)}>Womens</Link></li>
          <li><Link to="/products/kids" onClick={() => setIsOpen(false)}>Kids</Link></li>
          <li><Link to="/products/home" onClick={() => setIsOpen(false)}>Home Equipments</Link></li>
          <li><Link to="/deals" onClick={() => setIsOpen(false)}>Deals</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
