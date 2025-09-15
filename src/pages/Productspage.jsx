import React, { useEffect, useState } from "react";

export default function Productspage() {
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);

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

          fetch("https://fakestoreapi.com/products/category/jewelery").then((res) => res.json()), // kids/toys placeholder
          fetch("https://fakestoreapi.com/products/category/men's clothing").then((res) => res.json()), // garments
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

  if (loading) return <p className="text-center py-10">Loading products...</p>;

  return (
    <div className="mt-12 px-4 md:px-8 lg:px-16 py-8">
      <h1 className=" text-3xl font-bold text-center mb-12">🛒 All Products</h1>

      {Object.entries(categories).map(([category, items]) => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">{category}</h2>

          {/* ✅ Each category scrolls independently */}
          <div className="flex gap-6 overflow-x-auto pb-4">
            {items.map((p) => (
              <div
                key={p.id}
                className="min-w-[200px] border rounded-xl p-4 shadow hover:shadow-lg transition flex flex-col"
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
        </div>
      ))}
    </div>
  );
}
