import { useCart } from "../context/CartContext";

export default function OrdersPage() {
  const { orders, clearCart } = useCart();

  if (orders.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <p className="text-gray-600 text-lg">No orders yet.</p>
      </div>
    );

  // ✅ Clear Orders Handler
  const handleClearOrders = () => {
    if (window.confirm("Are you sure you want to clear all orders?")) {
      clearCart(); // you can also make `clearOrders()` in CartContext for more clarity
      localStorage.removeItem("orders"); // wipe from storage
      window.location.reload(); // refresh to update UI
    }
  };

  return (
    <div className="p-6 mt-14 min-h-screen flex flex-col">
      <div className="flex justify-between items-center mb-6">
        {/* <h2 className="text-2xl font-bold">📦 Your Orders</h2> */}
         <div className="flex ">
        <img src="/carted.png" className="h-16 ml-5 cursor-pointer " alt=""
         />        <h2 className="text-3xl font-bold mt-3">Your Orders</h2>
</div>
      <img src="/del.png" className="h-6"    onClick={handleClearOrders} alt="" />
      </div>

      {orders.map((order) => (
        <div key={order.id} className="border p-4 rounded-lg mb-6 shadow-lg bg-gray-200">
          <h3 className="font-semibold text-lg mb-2">
            Order #{order.id}{" "}
            <span className="text-sm text-gray-500">({order.date})</span>
          </h3>
          <div className="grid gap-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-3">
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <h4 className="font-medium">{item.title}</h4>
                  <p>Qty: {item.quantity}</p>
                  <p className="text-indigo-600 font-bold">
                    ${item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 font-semibold text-right">
            Total:{" "}
            <span className="text-indigo-600 font-bold">
              ${order.total}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
