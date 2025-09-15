import React, { useState, useEffect } from "react";

export default function Women() {
  const [categories, setCategories] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("https://dummyjson.com/products/category/womens-dresses").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/womens-shoes").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/womens-watches").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/womens-bags").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/womens-jewellery").then((res) => res.json()),
    ])
      .then(([dresses, shoes, watches, bags, jewellery]) => {
        setCategories({
          Dresses: dresses.products,
          Shoes: shoes.products,
          Watches: watches.products,
          Bags: bags.products,
          Jewellery: jewellery.products,
        });

        // ✅ merge all products for desktop view
        setAllProducts([
          ...dresses.products,
          ...shoes.products,
          ...watches.products,
          ...bags.products,
          ...jewellery.products,
        ]);

        setLoading(false);
      })
      .catch((err) => console.error("Error fetching women’s products:", err));
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Women’s Products
      </h2>

      {/* ✅ Mobile: rows by category */}
      <div className="sm:hidden">
        {Object.entries(categories).map(([category, items]) => (
          <div key={category} className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{category}</h3>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {items.map((p) => (
                <div
                  key={p.id}
                  className="min-w-[200px] bg-white shadow-md rounded-lg p-4 flex-shrink-0 flex flex-col items-center text-center"
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-full h-40 object-contain rounded-md mb-4"
                  />
                  <h4 className="font-semibold text-gray-700 mb-2">{p.title}</h4>
                  <p className="text-indigo-600 font-bold">${p.price}</p>
                  <button className="mt-3 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
                    Add to Cart 🛒
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Desktop: one merged grid */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allProducts.map((p) => (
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
            <button className="mt-3 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
