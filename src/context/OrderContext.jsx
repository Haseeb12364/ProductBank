import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrders = (items) => {
    setOrders((prev) => [...prev, ...items]); // ✅ Add cart items to orders
  };

  return (
    <OrderContext.Provider value={{ orders, addOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);
