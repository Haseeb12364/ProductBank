import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Herosection from "./components/herosection";
import Footer from "./components/footer";
import Productspage from "./pages/Productspage";
import Mensproduct from "./pages/Menproducts";
import Womenproduct from "./pages/Womenproducts";
import Login from "./pages/login";
import OrdersPage from "./pages/OrdersPage"; // ✅ new import

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Home/Landing Page */}
        <Route
          path="/"
          element={
            <>
              <Herosection />
              <Footer />
            </>
          }
        />

        {/* Products Page */}
        <Route
          path="/productspage"
          element={
            <>
              <Productspage />
              <Footer />
            </>
          }
        />

        {/* Women Products */}
        <Route
          path="/products/women"
          element={
            <>
              <Womenproduct />
              <Footer />
            </>
          }
        />

        {/* Men Products */}
        <Route
          path="/products/mens"
          element={
            <>
              <Mensproduct />
              <Footer />
            </>
          }
        />

        {/* Duplicate Women Products (probably remove this one if not needed) */}
        <Route
          path="/products/womens"
          element={
            <>
              <Womenproduct />
              <Footer />
            </>
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            <>
              <Login />
              <Footer />
            </>
          }
        />

        {/* ✅ Orders Page */}
        <Route
          path="/ordersPage"
          element={
            <>
              <OrdersPage />
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
