const categories = [
  "All",
  "Anime",
  "Motivational",
  "Nature",
  "Tech",
  "Kawaii",
  "Gaming",
  "Aesthetic"
];

const FilterBar = ({ selected, onSelect }) => {
  return (
    <div className="filter-bar">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-pill ${selected === category ? "active" : ""}`}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
