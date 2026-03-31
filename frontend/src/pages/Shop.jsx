import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import FilterBar from "../components/FilterBar";
import StickerCard from "../components/StickerCard";
import { useCart } from "../context/CartContext";

const Shop = () => {
  const [stickers, setStickers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    const loadStickers = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append("premium", "false");
        if (selectedCategory !== "All") {
          params.append("cat", selectedCategory);
        }
        const query = `?${params.toString()}`;
        const { data } = await api.get(`/stickers${query}`);
        setStickers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadStickers();
  }, [selectedCategory]);

  const countLabel = useMemo(() => `Showing ${stickers.length} stickers`, [stickers]);

  return (
    <main className="page">
      <section className="section-block">
        <h1>Sticker Shop</h1>
        <FilterBar selected={selectedCategory} onSelect={setSelectedCategory} />
        <p className="helper-text">{countLabel}</p>

        {loading ? (
          <p>Loading stickers...</p>
        ) : (
          <div className="sticker-grid">
            {stickers.map((sticker) => (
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
        )}
      </section>
    </main>
  );
};

export default Shop;
