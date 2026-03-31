import { useState } from "react";
import { useCart } from "../context/CartContext";
import { buildCartMessage, openWhatsApp } from "../utils/whatsapp";

const OrderModal = ({ isOpen, onClose }) => {
  const { cartItems } = useCart();
  const [name, setName] = useState("");
  const [stickerNotes, setStickerNotes] = useState("");
  const [phone, setPhone] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const cartMessage = buildCartMessage(cartItems, name || "Student");
    const manualBlock = stickerNotes ? `\nCustom request:\n${stickerNotes}` : "";
    const phoneBlock = phone ? `\nContact: ${phone}` : "";
    openWhatsApp(`${cartMessage}${manualBlock}${phoneBlock}`);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-head">
          <h3>Order on WhatsApp</h3>
          <button onClick={onClose} className="close-btn">x</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <input
            placeholder="Your Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <textarea
            placeholder="Stickers wanted (optional if cart already filled)"
            value={stickerNotes}
            onChange={(event) => setStickerNotes(event.target.value)}
            rows={3}
          />
          <input
            placeholder="WhatsApp Number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
          <button type="submit" className="wa-btn">Open WhatsApp</button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
