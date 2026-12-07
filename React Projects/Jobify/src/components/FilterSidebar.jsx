import { useState, useRef, useEffect } from 'react';

function CustomSelect({ id, label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="form-group" ref={containerRef}>
      <label htmlFor={id}>{label}</label>
      <div className="custom-select">
        <button
          id={id}
          type="button"
          className="select-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="select-value">{value}</span>
          <svg
            className={`select-arrow ${open ? 'open' : ''}`}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {open && (
          <ul className="select-menu" role="listbox" aria-labelledby={id}>
            {options.map((option) => {
              const isSelected = option === value;
              return (
                <li key={option}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`select-option ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      onChange(option);
                      setOpen(false);
                    }}
                  >
                    <span className="select-option-label">{option}</span>
                    {isSelected && (
                      <svg
                        className="select-check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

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

      <CustomSelect
        id="category-filter"
        label="Category"
        options={categories}
        value={selectedCategory}
        onChange={onCategoryChange}
      />

      <CustomSelect
        id="location-filter"
        label="Location"
        options={locations}
        value={selectedLocation}
        onChange={onLocationChange}
      />
    </aside>
  );
}
