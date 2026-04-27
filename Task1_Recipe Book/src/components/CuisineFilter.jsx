function CuisineFilter({ cuisines, cuisine, onCuisineChange }) {
  return (
    <select
      value={cuisine}
      onChange={(e) => onCuisineChange(e.target.value)}
      className="filter-select"
    >
      <option value="">All Cuisines</option>
      {cuisines.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}

export default CuisineFilter;
