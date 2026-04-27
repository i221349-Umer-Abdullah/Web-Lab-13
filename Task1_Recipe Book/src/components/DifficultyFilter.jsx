function DifficultyFilter({ difficulty, onDifficultyChange }) {
  return (
    <select
      value={difficulty}
      onChange={(e) => onDifficultyChange(e.target.value)}
      className="filter-select"
    >
      <option value="">All Difficulties</option>
      <option value="Easy">Easy</option>
      <option value="Medium">Medium</option>
      <option value="Hard">Hard</option>
    </select>
  );
}

export default DifficultyFilter;
