import { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';

const API_BASE = 'https://pokeapi.co/api/v2';
const PAGE_SIZE = 24;

function extractId(url) {
  return parseInt(url.split('/').filter(Boolean).pop());
}

function CharacterList({ toggleFavorite, isFavorite }) {
  const [allPokemon, setAllPokemon] = useState([]);
  const [displayPokemon, setDisplayPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);

  // Initial data fetch — runs once on mount
  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/pokemon?limit=251&offset=0`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load Pokemon data');
        return res.json();
      })
      .then((data) => {
        const list = data.results.map((p) => ({
          id: extractId(p.url),
          name: p.name,
        }));
        setAllPokemon(list);
        setDisplayPokemon(list);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Search and filter updates — runs when filters change
  useEffect(() => {
    if (allPokemon.length === 0) return;

    const applyFilters = async () => {
      setLoading(true);
      setError('');
      setPage(1);

      let filtered = [...allPokemon];

      if (typeFilter) {
        try {
          const res = await fetch(`${API_BASE}/type/${typeFilter}`);
          const data = await res.json();
          const namesInType = new Set(data.pokemon.map((p) => p.pokemon.name));
          filtered = filtered.filter((p) => namesInType.has(p.name));
        } catch {
          setError('Could not load type filter. Showing all results.');
        }
      }

      if (search.trim()) {
        filtered = filtered.filter((p) =>
          p.name.includes(search.trim().toLowerCase())
        );
      }

      setDisplayPokemon(filtered);
      setLoading(false);
    };

    applyFilters();
  }, [search, typeFilter, allPokemon]);

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleTypeChange = (val) => {
    setTypeFilter(val);
    setPage(1);
  };

  const totalPages = Math.ceil(displayPokemon.length / PAGE_SIZE);
  const paginated = displayPokemon.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <h1 className="page-title">Pokemon Character Explorer</h1>

      <div className="controls">
        <SearchBar search={search} onSearch={handleSearchChange} />
        <FilterPanel typeFilter={typeFilter} onTypeChange={handleTypeChange} />
      </div>

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button
            onClick={() => { setSearch(''); setTypeFilter(''); }}
          >
            Reset
          </button>
        </div>
      )}

      {!loading && (
        <p className="results-info">
          {displayPokemon.length} Pokemon found
          {totalPages > 1 && ` — Page ${page} of ${totalPages}`}
        </p>
      )}

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading Pokemon...</p>
        </div>
      ) : paginated.length > 0 ? (
        <>
          <div className="character-grid">
            {paginated.map((pokemon) => (
              <CharacterCard
                key={pokemon.id}
                character={pokemon}
                isFavorite={isFavorite(pokemon.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="page-info">
                {page} / {totalPages}
              </span>
              <button
                className="page-btn"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">No Pokemon match your search.</div>
      )}
    </div>
  );
}

export default CharacterList;
