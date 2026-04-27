import { useState, useEffect, useCallback } from 'react';
import PriceCard from './PriceCard';
import SearchBar from './SearchBar';

const API_BASE = 'https://api.coingecko.com/api/v3';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-block" style={{ width: 28, height: 16, borderRadius: 4 }} />
      <div className="skeleton-block" style={{ width: 40, height: 40, borderRadius: '50%' }} />
      <div style={{ flex: 1 }}>
        <div className="skeleton-block" style={{ width: '40%', height: 14, marginBottom: 6 }} />
        <div className="skeleton-block" style={{ width: '20%', height: 12 }} />
      </div>
      <div className="skeleton-block" style={{ width: 100, height: 16 }} />
      <div className="skeleton-block" style={{ width: 70, height: 16 }} />
    </div>
  );
}

function CryptoList({ currency, favorites, toggleFavorite }) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('market_cap_desc');
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchCoins = useCallback(async () => {
    try {
      setError('');
      const url = `${API_BASE}/coins/markets?vs_currency=${currency}&order=${sortBy}&per_page=20&page=1&sparkline=false`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 429) throw new Error('Rate limit reached. Please wait a moment.');
        throw new Error(`API error: ${res.status}`);
      }
      const data = await res.json();
      setCoins(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [currency, sortBy]);

  // Initial data fetch
  useEffect(() => {
    setLoading(true);
    fetchCoins();
  }, [fetchCoins]);

  // Auto-refresh every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchCoins();
    }, 60000);
    return () => clearInterval(interval);
  }, [fetchCoins]);

  const filtered = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="dashboard-header">
        <h1>Cryptocurrency Dashboard</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {lastUpdated && (
            <span className="last-updated">
              Updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button className="refresh-btn" onClick={fetchCoins}>
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={fetchCoins}>Retry</button>
        </div>
      )}

      <div className="controls">
        <SearchBar
          search={search}
          onSearch={setSearch}
          placeholder="Search by name or symbol..."
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="market_cap_desc">Market Cap (High to Low)</option>
          <option value="market_cap_asc">Market Cap (Low to High)</option>
          <option value="volume_desc">Volume (High to Low)</option>
          <option value="id_asc">Name (A-Z)</option>
          <option value="price_desc">Price (High to Low)</option>
          <option value="price_asc">Price (Low to High)</option>
        </select>
      </div>

      {loading ? (
        <div className="crypto-list">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="crypto-list">
          {filtered.length > 0 ? (
            filtered.map((coin) => (
              <PriceCard
                key={coin.id}
                coin={coin}
                currency={currency}
                isFavorite={favorites.includes(coin.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))
          ) : (
            <p className="no-data">No cryptocurrencies match your search.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CryptoList;
