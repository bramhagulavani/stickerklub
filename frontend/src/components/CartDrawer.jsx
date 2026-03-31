import { useNavigate } from "react-router-dom";
import { formatINR } from "../api";
import { useCart } from "../context/CartContext";
import { buildCartMessage, openWhatsApp } from "../utils/whatsapp";

const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    totalAmount
  } = useCart();

  return (
    <>
      {isCartOpen && <button className="drawer-backdrop" onClick={() => setIsCartOpen(false)} />}
      <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="drawer-head">
          <h3>Your Cart</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>x</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="drawer-empty">
            <p className="empty-emoji">🛒</p>
            <p>Your sticker stash is empty.</p>
          </div>
        ) : (
          <div className="drawer-items">
            {cartItems.map((item) => (
              <div className="drawer-item" key={item.sticker}>
                <div>
                  <h4>
                    {item.name} {item.isPremium ? <span className="premium-inline-tag">♛ Premium</span> : null}
                  </h4>
                  <p>{formatINR(item.price)} each</p>
                </div>
                <div className="qty-row">
                  <button onClick={() => updateQty(item.sticker, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.sticker, item.qty + 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.sticker)}>Remove</button>
              </div>
            ))}
          </div>
        )}

        <div className="drawer-footer">
          <p>Total: <strong>{formatINR(totalAmount)}</strong></p>
          <button
            className="cta-btn"
            disabled={!cartItems.length}
            onClick={() => {
              setIsCartOpen(false);
              navigate("/checkout");
            }}
          >
            Checkout via Form
          </button>
          <button
            className="wa-btn"
            disabled={!cartItems.length}
            onClick={() => openWhatsApp(buildCartMessage(cartItems))}
          >
            Order via WhatsApp
          </button>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
