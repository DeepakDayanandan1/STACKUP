export default function FilterSidebar({
  categories,
  locations,
  selectedCategory,
  selectedLocation,
  onCategoryChange,
  onLocationChange,
  onReset,
}) {
  return (
    <aside className="filter-sidebar card">
      <div className="filter-header">
        <h3>Filters</h3>
        {(selectedCategory !== 'All' || selectedLocation !== 'All') && (
          <button type="button" className="link-btn" onClick={onReset}>
            Reset
          </button>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="location-filter">Location</label>
        <select
          id="location-filter"
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
