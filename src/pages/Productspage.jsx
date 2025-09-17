import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

import CartModal from "../components/CartModal"; 

export default function Productspage() {
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // ✅ use cart context
 const [isOpen, setIsOpen] = useState(false); // Cart modal state

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [
          mensShirts,
          mensShoes,
          mensWatches,
          womensDresses,
          womensShoes,
          womensWatches,
          womensBags,
          womensJewellery,
          smartphones,
          laptops,
          toys,
          garments,
        ] = await Promise.all([
          fetch("https://dummyjson.com/products/category/mens-shirts").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/mens-shoes").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/mens-watches").then((res) => res.json()),

          fetch("https://dummyjson.com/products/category/womens-dresses").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/womens-shoes").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/womens-watches").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/womens-bags").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/womens-jewellery").then((res) => res.json()),

          fetch("https://dummyjson.com/products/category/smartphones").then((res) => res.json()),
          fetch("https://dummyjson.com/products/category/laptops").then((res) => res.json()),

          fetch("https://fakestoreapi.com/products/category/jewelery").then((res) => res.json()),
          fetch("https://fakestoreapi.com/products/category/men's clothing").then((res) => res.json()),
        ]);

        setCategories({
          "👔 Men’s Shirts": mensShirts?.products || [],
          "👞 Men’s Shoes": mensShoes?.products || [],
          "⌚ Men’s Watches": mensWatches?.products || [],

          "👗 Women’s Dresses": womensDresses?.products || [],
          "👠 Women’s Shoes": womensShoes?.products || [],
          "⌚ Women’s Watches": womensWatches?.products || [],
          "👜 Women’s Bags": womensBags?.products || [],
          "💍 Women’s Jewellery": womensJewellery?.products || [],

          "📱 Smartphones": smartphones?.products || [],
          "💻 Laptops": laptops?.products || [],

          "🧸 Kids/Toys": toys || [],
          "👕 Garments": garments || [],
        });
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ✅ Merge all products for desktop
  const allProducts = Object.values(categories).flat();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow mt-12 px-4 md:px-8 lg:px-16 py-8">
        <h1 className=" text-3xl font-bold text-center mb-12">🛒 All Products</h1>

        {loading ? (
          <>
            {/* ✅ Skeleton loader for desktop grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="border rounded-xl p-4 shadow flex flex-col animate-pulse"
                >
                  <div className="h-40 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded mt-auto"></div>
                </div>
              ))}
            </div>

            {/* ✅ Skeleton loader for mobile (categories with scroll) */}
            <div className="md:hidden">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="mb-12">
                  <h2 className="text-2xl font-semibold mb-4 bg-gray-200 h-6 w-48 rounded animate-pulse"></h2>
                  <div className="flex gap-6 overflow-x-auto pb-4">
                    {Array.from({ length: 4 }).map((_, j) => (
                      <div
                        key={j}
                        className="min-w-[200px] border rounded-xl p-4 shadow flex flex-col animate-pulse"
                      >
                        <div className="h-40 bg-gray-200 rounded mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="h-10 bg-gray-200 rounded mt-auto"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* ✅ Desktop → merged grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
              {allProducts.map((p) => (
                <div
                  key={p.id}
                  className="border rounded-xl p-4 shadow hover:shadow-lg transition flex flex-col"
                >
                  <img
                    src={p.image || p.thumbnail}
                    alt={p.title}
                    className="h-40 object-contain mb-4 mx-auto"
                  />
                  <h3 className="text-md font-medium line-clamp-2">{p.title}</h3>
                  <p className="text-blue-600 font-bold mt-2">${p.price}</p>
                  <button className="mt-auto bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            {/* ✅ Mobile → categories with scroll */}
            <div className="md:hidden">
              {Object.entries(categories).map(([category, items]) => (
                <div key={category} className="mb-12">
                  <h2 className="text-xl font-semibold mb-4">{category}</h2>
                  <div className="flex gap-6 overflow-x-auto pb-4">
                    {items.map((p) => (
                      <div
                        key={p.id}
                        className="min-w-[200px] border rounded-xl p-4 shadow flex flex-col"
                      >
                        <img
                          src={p.image || p.thumbnail}
                          alt={p.title}
                          className="h-40 object-contain mb-4 mx-auto"
                        />
                        <h3 className="text-md font-medium line-clamp-2">{p.title}</h3>
                        <p className="text-blue-600 font-bold mt-2">${p.price}</p>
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
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
