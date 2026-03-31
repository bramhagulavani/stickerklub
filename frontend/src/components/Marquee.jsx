const marqueeItems = [
  "Anime",
  "Motivational",
  "Nature",
  "Tech",
  "Kawaii",
  "Gaming",
  "Aesthetic",
  "UPI + COD Available"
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
