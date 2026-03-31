import { Route, Routes, useLocation } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import CartDrawer from "./components/CartDrawer";
import OrderModal from "./components/OrderModal";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Premium from "./pages/Premium";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";

const App = () => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-shell">
      <Navbar />
      <Marquee />

      <div className="route-fade" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home onWhatsAppOpen={() => setIsOrderModalOpen(true)} />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>

      <CartDrawer />
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
    </div>
  );
};

export default App;
