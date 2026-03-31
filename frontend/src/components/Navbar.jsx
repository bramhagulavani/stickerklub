import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = ({ onWhatsAppOpen }) => {
  const { totalCount, setIsCartOpen, flashCart } = useCart();

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-yellow">Sticker</span>
          <span className="logo-pink">Drop</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/shop" className="nav-link">Shop</NavLink>
          <NavLink to="/admin" className="nav-link">Admin</NavLink>
          <button className="nav-link ghost-btn" onClick={onWhatsAppOpen}>WhatsApp</button>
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
