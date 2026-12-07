export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by job title, skill, or company...',
  buttonLabel = 'Search',
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search jobs"
      />
      {value && (
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            onChange('');
            if (onSubmit) onSubmit('');
          }}
        >
          Clear
        </button>
      )}
      <button type="submit" className="btn btn-primary">
        {buttonLabel}
      </button>
    </form>
  );
}
