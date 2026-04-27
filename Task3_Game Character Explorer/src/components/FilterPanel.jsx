const TYPES = [
  'normal','fire','water','grass','electric','ice',
  'fighting','poison','ground','flying','psychic',
  'bug','rock','ghost','dragon','dark','steel','fairy',
];

function FilterPanel({ typeFilter, onTypeChange }) {
  return (
    <select
      value={typeFilter}
      onChange={(e) => onTypeChange(e.target.value)}
      className="filter-select"
    >
      <option value="">All Types</option>
      {TYPES.map((t) => (
        <option key={t} value={t}>
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </option>
      ))}
    </select>
  );
}

export default FilterPanel;
