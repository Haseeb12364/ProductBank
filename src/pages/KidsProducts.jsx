import React, { useState, useEffect } from "react";

export default function Kids() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("https://dummyjson.com/products/category/mens-shirts").then((res) =>
        res.json()
      ),
      fetch("https://dummyjson.com/products/category/mens-shoes").then((res) =>
        res.json()
      ),
      fetch("https://dummyjson.com/products/category/womens-dresses").then((res) =>
        res.json()
      ),
    ])
      .then(([shirts, shoes, dresses]) => {
        setProducts([
          ...shirts.products,
          ...shoes.products,
          ...dresses.products,
        ]);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching kids products:", err));
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Kids’ Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition flex flex-col items-center text-center"
          >
            <img
              src={p.thumbnail}
              alt={p.title}
              className="w-full h-40 object-contain rounded-md mb-4"
            />
            <h3 className="font-semibold text-lg text-gray-700 mb-2">
              {p.title}
            </h3>
            <p className="text-indigo-600 font-bold text-xl">${p.price}</p>
            <button className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
