import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = 'https://api.coingecko.com/api/v3';
const CURRENCY_SYMBOLS = { usd: '$', eur: '€', gbp: '£', inr: '₹' };

function fmt(value, currency) {
  if (value === null || value === undefined) return 'N/A';
  const s = CURRENCY_SYMBOLS[currency] || '$';
  if (value >= 1) return `${s}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return `${s}${value.toFixed(6)}`;
}

function fmtSupply(value) {
  if (!value) return 'N/A';
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`;
  return value.toLocaleString();
}

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function CoinDetail({ currency, favorites, toggleFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    fetch(`${API_BASE}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`)
      .then((res) => {
        if (!res.ok) {
          if (res.status === 429) throw new Error('Rate limit reached. Please wait a moment.');
          throw new Error(`API error: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setCoin(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <p>Loading coin data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  if (!coin) return null;

  const md = coin.market_data;
  const price = md?.current_price?.[currency];
  const change24h = md?.price_change_percentage_24h;
  const isUp = (change24h || 0) >= 0;
  const isFav = favorites.includes(coin.id);
  const description = stripHtml(coin.description?.en || '').slice(0, 600);

  return (
    <div className="coin-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        Back to Dashboard
      </button>

      <div className="coin-detail-header">
        <img src={coin.image?.large} alt={coin.name} className="coin-detail-logo" />
        <div className="coin-detail-title">
          <h1>{coin.name}</h1>
          <span className="symbol">{coin.symbol?.toUpperCase()}</span>
          <div style={{ marginTop: '0.5rem', color: '#8b949e', fontSize: '0.85rem' }}>
            Rank #{md?.market_cap_rank || 'N/A'}
          </div>
        </div>
        <div className="coin-detail-price">
          <div className="price">{fmt(price, currency)}</div>
          <div className={`change ${isUp ? 'up' : 'down'}`}>
            {isUp ? '+' : ''}{change24h?.toFixed(2) || '0.00'}% (24h)
          </div>
        </div>
        <button
          className={`fav-btn ${isFav ? 'active' : ''}`}
          onClick={() => toggleFavorite(coin.id)}
          style={{ fontSize: '1.5rem' }}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? '★' : '☆'}
        </button>
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <div className="label">24h High</div>
          <div className="value" style={{ color: '#3fb950' }}>
            {fmt(md?.high_24h?.[currency], currency)}
          </div>
        </div>
        <div className="detail-card">
          <div className="label">24h Low</div>
          <div className="value" style={{ color: '#f85149' }}>
            {fmt(md?.low_24h?.[currency], currency)}
          </div>
        </div>
        <div className="detail-card">
          <div className="label">Market Cap</div>
          <div className="value">
            {CURRENCY_SYMBOLS[currency]}{(md?.market_cap?.[currency] || 0).toLocaleString()}
          </div>
        </div>
        <div className="detail-card">
          <div className="label">All-Time High</div>
          <div className="value">{fmt(md?.ath?.[currency], currency)}</div>
        </div>
        <div className="detail-card">
          <div className="label">All-Time Low</div>
          <div className="value">{fmt(md?.atl?.[currency], currency)}</div>
        </div>
        <div className="detail-card">
          <div className="label">Circulating Supply</div>
          <div className="value">{fmtSupply(md?.circulating_supply)}</div>
        </div>
        <div className="detail-card">
          <div className="label">Total Supply</div>
          <div className="value">{fmtSupply(md?.total_supply)}</div>
        </div>
        <div className="detail-card">
          <div className="label">7d Change</div>
          <div
            className="value"
            style={{ color: (md?.price_change_percentage_7d || 0) >= 0 ? '#3fb950' : '#f85149' }}
          >
            {(md?.price_change_percentage_7d || 0) >= 0 ? '+' : ''}
            {md?.price_change_percentage_7d?.toFixed(2) || '0.00'}%
          </div>
        </div>
      </div>

      {description && (
        <div className="detail-description">
          <h2>About {coin.name}</h2>
          <p>{description}{description.length >= 600 ? '...' : ''}</p>
        </div>
      )}
    </div>
  );
}

export default CoinDetail;
