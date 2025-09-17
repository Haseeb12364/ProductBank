import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductData from "../data/ProductData";
import { useCart } from "../context/CartContext";
import CartModal from "../components/CartModal";

export default function Products() {
  const { type } = useParams(); // dynamic routing
  const [categories, setCategories] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const { addToCart } = useCart();

  // Select category set (default to all)
  const categorySet = ProductData[type] || ProductData.all;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responses = await Promise.all(
          Object.entries(categorySet).map(([label, url]) =>
            fetch(url).then((res) => res.json())
          )
        );

        const data = {};
        let merged = [];

        responses.forEach((res, i) => {
          const label = Object.keys(categorySet)[i];
          const products = res.products || res; // fakestore has plain array
          data[label] = products;
          merged = [...merged, ...products];
        });

        setCategories(data);
        setAllProducts(merged);
      } catch (err) {
        console.error("Error fetching:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [type]);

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
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center text-center animate-pulse"
          >
            <div className="w-full h-40 bg-gray-300 rounded mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
            <div className="h-8 bg-gray-300 rounded w-1/2 mt-2"></div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-12 max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        {type ? `${type.charAt(0).toUpperCase() + type.slice(1)} Products` : "All Products"}
      </h2>

      {loading ? (
        <>
          {/* Mobile Skeleton */}
          <div className="sm:hidden">
            <SkeletonLoader mobile />
          </div>
          {/* Desktop Skeleton */}
          <div className="hidden sm:block">
            <SkeletonLoader />
          </div>
        </>
      ) : (
        <>
          {/* Mobile → categories */}
          <div className="sm:hidden">
            {Object.entries(categories).map(([category, items]) => (
              <div key={category} className="mb-10 mt-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {category}
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {items.map((p) => (
                    <div
                      key={p.id}
                      className="min-w-[200px] bg-white shadow-md rounded-lg p-4 flex-shrink-0 flex flex-col items-center text-center"
                    >
                      <img
                        src={p.thumbnail || p.image}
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
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop → merged grid */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {allProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center text-center"
              >
                <img
                  src={p.thumbnail || p.image}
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
            ))}
          </div>
        </>
      )}

      {/* Cart Modal */}
      <CartModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
