import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api, buildImageUrl, formatINR } from "../api";
import { useCart } from "../context/CartContext";
import { buildCartMessage, openWhatsApp } from "../utils/whatsapp";

const ProductDetail = () => {
  const { id } = useParams();
  const [sticker, setSticker] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart, cartItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const loadSticker = async () => {
      try {
        const { data } = await api.get(`/stickers/${id}`);
        setSticker(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadSticker();
  }, [id]);

  if (loading) return <main className="page"><p>Loading...</p></main>;
  if (!sticker) return <main className="page"><p>Sticker not found.</p></main>;

  const soldOut = sticker.stock <= 0;

  return (
    <main className="page">
      <section className="product-layout section-block">
        <img
          src={buildImageUrl(sticker.image) || "https://via.placeholder.com/600x600?text=Sticker"}
          alt={sticker.name}
          className="product-image"
        />

        <div className="product-info">
          <p className="hero-kicker">{sticker.category}</p>
          {sticker.isPremium ? <p className="premium-inline-tag detail-premium">♛ Premium</p> : null}
          <h1>{sticker.name}</h1>
          <p className="price large">{formatINR(sticker.price)}</p>
          {sticker.isPremium && sticker.premiumNote ? (
            <p className="premium-note">{sticker.premiumNote}</p>
          ) : null}
          <p>{sticker.description || "No description available."}</p>
          <p className="helper-text">
            {soldOut ? "Sold Out" : `In Stock: ${sticker.stock}`}
          </p>

          <div className="qty-pick">
            <label htmlFor="qty">Qty</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={sticker.stock || 1}
              value={qty}
              disabled={soldOut}
              onChange={(event) => setQty(Number(event.target.value))}
            />
          </div>

          <div className="hero-actions">
            <button
              className="cta-btn"
              disabled={soldOut}
              onClick={() => {
                addToCart(sticker, qty);
                setIsCartOpen(true);
              }}
            >
              Add to Cart
            </button>
            <button
              className="wa-btn"
              onClick={() => openWhatsApp(buildCartMessage([...cartItems, {
                sticker: sticker._id,
                name: sticker.name,
                price: sticker.price,
                qty
              }]))}
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
