import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api";
import StickerCard from "../components/StickerCard";
import PremiumCard from "../components/PremiumCard";
import { useCart } from "../context/CartContext";

const Home = ({ onWhatsAppOpen }) => {
  const [hotPicks, setHotPicks] = useState([]);
  const [premiumPicks, setPremiumPicks] = useState([]);
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    const loadHotPicks = async () => {
      try {
        const [{ data }, { data: premiumData }] = await Promise.all([
          api.get("/stickers"),
          api.get("/stickers/premium")
        ]);
        const picks = data.filter((item) => ["hot", "new"].includes(item.tag)).slice(0, 8);
        setHotPicks(picks);
        setPremiumPicks(premiumData.slice(0, 4));
      } catch (error) {
        console.error(error);
      }
    };

    loadHotPicks();
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <p className="hero-kicker">Pune's student sticker drop</p>
        <h1>Paste your style everywhere.</h1>
        <p>Playful, real-photo stickers for laptops, journals, bottles and dorm walls.</p>
        <div className="hero-actions">
          <Link to="/shop" className="small-cta">Shop Stickers</Link>
          <Link to="/premium" className="premium-outline-btn">View Premium ✦</Link>
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card"><h3>70+</h3><p>Stickers in stock</p></article>
        <article className="stat-card"><h3>✦</h3><p>Premium Collection</p></article>
        <article className="stat-card"><h3>4.9</h3><p>Average rating</p></article>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>Hot Picks</h2>
          <Link to="/shop">See all</Link>
        </div>
        <div className="sticker-grid">
          {hotPicks.map((sticker) => (
            <StickerCard
              key={sticker._id}
              sticker={sticker}
              onQuickAdd={(item) => {
                addToCart(item, 1);
                setIsCartOpen(true);
              }}
            />
          ))}
        </div>
      </section>

      <section className="section-block premium-teaser">
        <div className="section-head">
          <div>
            <h2 className="premium-title">✦ Premium Collection</h2>
            <p className="helper-text">Exclusive drops. Limited stock. Only the best.</p>
          </div>
          <Link to="/premium" className="premium-link">See All Premium →</Link>
        </div>

        <div className="premium-grid teaser-grid">
          {premiumPicks.map((sticker) => (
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
      </section>

      <section className="steps-grid section-block">
        <h2>How It Works</h2>
        <div className="steps-row">
          <article className="step-card"><span>1</span><p>Browse your favorites</p></article>
          <article className="step-card"><span>2</span><p>Pick and add to cart</p></article>
          <article className="step-card"><span>3</span><p>Checkout or WhatsApp</p></article>
          <article className="step-card"><span>4</span><p>Receive in Pune</p></article>
        </div>
      </section>

      <section className="methods-grid section-block">
        <article className="method-card">
          <h3>WhatsApp Order</h3>
          <p>Fast, chat-based ordering and instant support.</p>
          <button className="wa-btn" onClick={onWhatsAppOpen}>Open WhatsApp</button>
        </article>
        <article className="method-card">
          <h3>Online Checkout</h3>
          <p>Use cart + form, choose UPI or Cash on Delivery.</p>
          <Link className="cta-btn" to="/shop">Start Shopping</Link>
        </article>
      </section>
    </main>
  );
};

export default Home;
