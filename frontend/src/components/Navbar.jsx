import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { openWhatsAppChat } from "../utils/whatsapp";

const Navbar = () => {
  const { totalCount, setIsCartOpen, flashCart } = useCart();

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-yellow">Paste</span>
          <span className="logo-pink">Up</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/shop" className="nav-link">Shop</NavLink>
          <NavLink to="/premium" className="nav-link nav-link-premium">Premium ✦</NavLink>
          <NavLink to="/admin" className="nav-link">Admin</NavLink>
          <button className="nav-link ghost-btn" onClick={openWhatsAppChat}>WhatsApp</button>
        </div>

        <button
          className={`cart-btn ${flashCart ? "flash" : ""}`}
          onClick={() => setIsCartOpen(true)}
          aria-label="Open cart"
        >
          Cart
          <span className="cart-badge">{totalCount}</span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
