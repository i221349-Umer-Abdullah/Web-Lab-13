function SearchBar({ search, onSearch, placeholder }) {
  return (
    <input
      type="text"
      placeholder={placeholder || 'Search...'}
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;
