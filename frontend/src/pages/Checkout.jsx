import { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { api, formatINR } from "../api";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cartItems, totalAmount, clearCart } = useCart();
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    paymentMethod: "UPI"
  });
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  const isDisabled = useMemo(
    () => !cartItems.length || !form.customerName || !form.phone || !form.address,
    [cartItems.length, form]
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        ...form,
        items: cartItems.map((item) => ({ sticker: item.sticker, qty: item.qty })),
        orderMethod: "Online"
      };

      const { data } = await api.post("/orders", payload);
      setOrderId(data.orderId);
      clearCart();

      confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.6 }
      });
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <section className="checkout-layout section-block">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h1>Checkout</h1>
          <input
            placeholder="Full Name"
            value={form.customerName}
            onChange={(event) => setForm((prev) => ({ ...prev, customerName: event.target.value }))}
            required
          />
          <input
            placeholder="Mobile Number"
            value={form.phone}
            onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
            required
          />
          <textarea
            placeholder="Delivery Address"
            rows={4}
            value={form.address}
            onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))}
            required
          />

          <div className="payment-toggle">
            <label>
              <input
                type="radio"
                checked={form.paymentMethod === "UPI"}
                onChange={() => setForm((prev) => ({ ...prev, paymentMethod: "UPI" }))}
              />
              UPI (GPay/PhonePe/Paytm)
            </label>
            <label>
              <input
                type="radio"
                checked={form.paymentMethod === "COD"}
                onChange={() => setForm((prev) => ({ ...prev, paymentMethod: "COD" }))}
              />
              Cash on Delivery
            </label>
          </div>

          <button type="submit" className="cta-btn" disabled={isDisabled || submitting}>
            {submitting ? "Placing..." : "Place Order"}
          </button>
          {error && <p className="error-text">{error}</p>}
          {orderId && <p className="success-text">Order placed successfully. Order ID: {orderId}</p>}
        </form>

        <aside className="summary-card">
          <h3>Cart Summary</h3>
          {cartItems.map((item) => (
            <div key={item.sticker} className="summary-row">
              <span>{item.name} x{item.qty}</span>
              <span>{formatINR(item.price * item.qty)}</span>
            </div>
          ))}
          <hr />
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(totalAmount)}</span>
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Checkout;
