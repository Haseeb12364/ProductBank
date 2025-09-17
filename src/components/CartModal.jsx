import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartModal({ isOpen, setIsOpen }) {
  const { cart, removeFromCart, clearCart, updateQuantity, checkout } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const getTotal = () =>
    cart.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-3">
      <div className="bg-white p-5 sm:p-6 rounded-lg w-full max-w-[95%] sm:max-w-xl lg:max-w-2xl relative shadow-xl">
        {/* Header */}
        <h2 className="text-xl sm:text-2xl font-bold mb-4">🛒 Your Cart</h2>
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ✕
        </button>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 border-b pb-4 last:border-0"
              >
                {/* Product Image */}
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  className="w-full sm:w-28 h-40 sm:h-28 object-cover rounded-md border"
                />

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-base sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="text-indigo-600 font-bold mt-1">
                    ${item.price}
                  </p>

                  {/* Quantity + Remove */}
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, Math.max(item.quantity - 1, 1))
                      }
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-lg font-bold"
                    >
                      −
                    </button>
                    <span className="px-3 font-semibold text-gray-700">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-lg font-bold"
                    >
                      +
                    </button>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto sm:ml-6 text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        {cart.length > 0 && (
          <div className="flex justify-between font-bold text-base sm:text-lg mt-6">
            <span>Total:</span>
            <span>${getTotal()}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
          <button
            onClick={() => {
              clearCart();
              setIsOpen(false);
            }}
            className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 w-full sm:w-auto"
          >
            Clear Cart
          </button>
          <button
            onClick={() => {
              const success = checkout(); // ✅ moves cart → orders
              if (success) {
                setIsOpen(false);
                navigate("/"); // ✅ redirect to OrdersPage
              }
            }}
            className="bg-indigo-500 text-white px-5 py-2 rounded hover:bg-indigo-600 w-full sm:w-auto"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
