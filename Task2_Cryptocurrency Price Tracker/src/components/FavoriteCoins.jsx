import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = 'https://api.coingecko.com/api/v3';
const CURRENCY_SYMBOLS = { usd: '$', eur: '€', gbp: '£', inr: '₹' };

function fmt(value, currency) {
  if (value === null || value === undefined) return 'N/A';
  const s = CURRENCY_SYMBOLS[currency] || '$';
  if (value >= 1) return `${s}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return `${s}${value.toFixed(6)}`;
}

function FavoriteCoins({ favorites, currency, toggleFavorite }) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (favorites.length === 0) {
      setCoins([]);
      return;
    }

    setLoading(true);
    fetch(
      `${API_BASE}/coins/markets?vs_currency=${currency}&ids=${favorites.join(',')}&order=market_cap_desc&sparkline=false`
    )
      .then((res) => res.json())
      .then((data) => {
        setCoins(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [favorites, currency]);

  return (
    <div className="favorites-section">
      <h2>Favorite Coins ({favorites.length})</h2>
      {favorites.length === 0 ? (
        <p className="no-data">
          No favorites yet. Star coins on the dashboard to save them here.
        </p>
      ) : loading ? (
        <p className="no-data">Loading favorites...</p>
      ) : (
        <div className="crypto-list">
          {coins.map((coin) => {
            const change = coin.price_change_percentage_24h || 0;
            const isUp = change >= 0;
            return (
              <div key={coin.id} className="price-card">
                <Link
                  to={`/coin/${coin.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    flex: 1,
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <img src={coin.image} alt={coin.name} className="coin-logo" />
                  <div className="coin-info">
                    <div className="coin-name">{coin.name}</div>
                    <div className="coin-symbol">{coin.symbol}</div>
                  </div>
                  <div className="coin-price">
                    {fmt(coin.current_price, currency)}
                  </div>
                  <div className={`coin-change ${isUp ? 'up' : 'down'}`}>
                    {isUp ? '+' : ''}
                    {change.toFixed(2)}%
                  </div>
                </Link>
                <button
                  className="fav-btn active"
                  onClick={() => toggleFavorite(coin.id)}
                  title="Remove from favorites"
                >
                  ★
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FavoriteCoins;
