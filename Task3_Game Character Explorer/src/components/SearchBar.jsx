function SearchBar({ search, onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Pokemon by name..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;
