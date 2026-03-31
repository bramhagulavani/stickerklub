import { Link } from "react-router-dom";
import { buildImageUrl, formatINR } from "../api";

const StickerCard = ({ sticker, onQuickAdd }) => {
  const isSoldOut = sticker.stock <= 0;
  const isLowStock = sticker.stock > 0 && sticker.stock <= 5;

  return (
    <article className="sticker-card">
      <div className="sticker-image-wrap">
        <img
          src={buildImageUrl(sticker.image) || "https://via.placeholder.com/300x200?text=Sticker"}
          alt={sticker.name}
          className="sticker-image"
        />
        {sticker.tag && <span className={`tag-badge ${sticker.tag}`}>{sticker.tag.toUpperCase()}</span>}
        {isLowStock && <span className="stock-badge low">Only {sticker.stock} left!</span>}
        {isSoldOut && <span className="stock-badge sold">Sold Out</span>}
        {!isSoldOut && (
          <button className="quick-add" onClick={() => onQuickAdd(sticker)}>
            +
          </button>
        )}
      </div>

      <div className="card-body">
        <Link to={`/product/${sticker._id}`} className="sticker-name">
          {sticker.name}
        </Link>
        <p className="category-text">{sticker.category}</p>
        <div className="card-bottom">
          <span className="price">{formatINR(sticker.price)}</span>
          <button
            className="small-cta"
            disabled={isSoldOut}
            onClick={() => onQuickAdd(sticker)}
          >
            {isSoldOut ? "Sold Out" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default StickerCard;
