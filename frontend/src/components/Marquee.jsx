const marqueeItems = [
  "Tech",
  "Kawaii",
  "Gaming",
  "Aesthetic",
  "UPI + COD Available",
  "Anime",
  "Motivational",
  "Nature",
  "Premium Collection ✦",
  "Free Pickup Pune"
];

const Marquee = () => {
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            {item}
            <span className="marquee-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
