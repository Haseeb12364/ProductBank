import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import CartModal from "../components/CartModal"; 

export default function Womens() {
  const [categories, setCategories] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false); // Cart modal state
  const { addToCart } = useCart();

  useEffect(() => {
    Promise.all([
      fetch("https://dummyjson.com/products/category/womens-dresses").then(res => res.json()),
      fetch("https://dummyjson.com/products/category/womens-shoes").then(res => res.json()),
      fetch("https://dummyjson.com/products/category/womens-watches").then(res => res.json()),
      fetch("https://dummyjson.com/products/category/womens-bags").then(res => res.json()),
      fetch("https://dummyjson.com/products/category/womens-jewellery").then(res => res.json()),
    ])
      .then(([dresses, shoes, watches, bags, jewellery]) => {
        setCategories({
          Dresses: dresses.products,
          Shoes: shoes.products,
          Watches: watches.products,
          Bags: bags.products,
          Jewellery: jewellery.products,
        });

        setAllProducts([
          ...dresses.products,
          ...shoes.products,
          ...watches.products,
          ...bags.products,
          ...jewellery.products,
        ]);

        setLoading(false);
      })
      .catch(err => console.error("Error fetching women’s products:", err));
  }, []);

  // Skeleton Loader
  const SkeletonLoader = ({ mobile = false }) => {
    const items = Array.from({ length: mobile ? 3 : 8 });
    return (
      <div
        className={
          mobile
            ? "flex gap-4 overflow-x-auto pb-4"
            : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        }
      >
        {items.map((_, i) => (
          <div
            key={i}
            className="min-w-[200px] bg-white shadow-md rounded-lg p-4 flex flex-col items-center animate-pulse"
          >
            <div className="w-full h-40 bg-gray-200 rounded mb-4"></div>
            <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="w-1/2 h-10 bg-gray-200 rounded mt-auto"></div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-12 max-w-7xl mx-auto p-6">
      <h2 className="text-3xl mt-12 font-bold text-center mb-6 text-gray-800">
        Women’s Products
      </h2>

      {/* Mobile */}
      <div className="sm:hidden">
        {loading ? (
          <SkeletonLoader mobile />
        ) : (
          Object.entries(categories).map(([category, items]) => (
            <div key={category} className="mb-10 mt-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {category}
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {items.map((p) => (
                  <div
                    key={p.id}
                    className="min-w-[200px] bg-white shadow-md rounded-lg p-4 flex flex-col items-center text-center"
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="w-full h-40 object-contain mb-4"
                    />
                    <h4 className="font-semibold text-gray-700 mb-2">{p.title}</h4>
                    <p className="text-indigo-600 font-bold">${p.price}</p>
                    <button
                      onClick={() => {
                        addToCart(p);
                        setIsOpen(true); // ✅ open CartModal directly
                      }}
                      className="mt-3 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                    >
                      Order Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <SkeletonLoader />
        ) : (
          allProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center text-center"
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                className="w-full h-40 object-contain mb-4"
              />
              <h4 className="font-semibold text-gray-700 mb-2">{p.title}</h4>
              <p className="text-indigo-600 font-bold">${p.price}</p>
              <button
                onClick={() => {
                  addToCart(p);
                  setIsOpen(true); 
                }}
                className="mt-3 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
              >
                 Order Now
              </button>
            </div>
          ))
        )}
      </div>

      {/* Cart Modal (separate component) */}
      <CartModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  );
}
