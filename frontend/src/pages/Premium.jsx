import { useEffect, useState } from "react";
import { api } from "../api";
import PremiumCard from "../components/PremiumCard";
import { useCart } from "../context/CartContext";

const Premium = () => {
  const [stickers, setStickers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    const loadPremium = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/stickers/premium");
        setStickers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadPremium();
  }, []);

  return (
    <main className="page">
      <section className="premium-header section-block">
        <div className="premium-banner" />
        <h1>♛ Premium Collection</h1>
        <p>Exclusive, limited-edition stickers. Bigger. Bolder. Better.</p>
      </section>

      <section className="section-block premium-section">
        {loading ? (
          <p>Loading premium stickers...</p>
        ) : stickers.length ? (
          <div className="premium-grid">
            {stickers.map((sticker) => (
              <PremiumCard
                key={sticker._id}
                sticker={sticker}
                onQuickAdd={(item) => {
                  addToCart(item, 1);
                  setIsCartOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="premium-empty">
            <h3>Premium stickers coming soon! Check back later.</h3>
          </div>
        )}
      </section>
    </main>
  );
};

export default Premium;
