import { Link } from "react-router-dom";
import { buildImageUrl, formatINR } from "../api";

const PremiumCard = ({ sticker, onQuickAdd }) => {
  const isSoldOut = sticker.stock <= 0;
  const isLowStock = sticker.stock > 0 && sticker.stock <= 5;

  return (
    <article className="sticker-card premium-card">
      <div className="sticker-image-wrap premium-image-wrap">
        <img
          src={buildImageUrl(sticker.image) || "https://via.placeholder.com/300x300?text=Premium+Sticker"}
          alt={sticker.name}
          className="sticker-image premium-image"
        />
        <span className="premium-crown">♛ Premium</span>
        {isLowStock && <span className="stock-badge low">Only {sticker.stock} left!</span>}
        {isSoldOut && <span className="stock-badge sold">Sold Out</span>}
      </div>

      <div className="card-body">
        <Link to={`/product/${sticker._id}`} className="sticker-name">
          {sticker.name}
        </Link>
        <p className="category-text">{sticker.category}</p>
        <p className="premium-note">{sticker.premiumNote || "Holographic · A3 Size · Limited"}</p>
        <div className="card-bottom">
          <span className="price premium-price">{formatINR(sticker.price)}</span>
          <button
            className="small-cta premium-add-btn"
            disabled={isSoldOut}
            onClick={() => onQuickAdd(sticker)}
          >
            {isSoldOut ? "Sold Out" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default PremiumCard;
