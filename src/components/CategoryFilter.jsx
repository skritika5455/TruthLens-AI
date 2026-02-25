import "../styles/category.css";

const categories = [
  "general",
  "technology",
  "business",
  "sports",
  "health"
];

function CategoryFilter({ onSelect }) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button key={cat} onClick={() => onSelect(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;