import { Link } from 'react-router-dom';
import { useRef, useEffect } from 'react';

const CURRENCY_SYMBOLS = { usd: '$', eur: '€', gbp: '£', inr: '₹' };

function formatPrice(value, currency) {
  if (value === null || value === undefined) return 'N/A';
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  if (value >= 1) return `${symbol}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return `${symbol}${value.toFixed(6)}`;
}

function formatMarketCap(value, currency) {
  if (!value) return 'N/A';
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  if (value >= 1e12) return `${symbol}${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `${symbol}${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${symbol}${(value / 1e6).toFixed(2)}M`;
  return `${symbol}${value.toLocaleString()}`;
}

function PriceCard({ coin, currency, isFavorite, onToggleFavorite }) {
  const prevPrice = useRef(coin.current_price);
  const cardRef = useRef(null);
  const change = coin.price_change_percentage_24h;
  const isUp = change >= 0;

  useEffect(() => {
    if (prevPrice.current !== coin.current_price && cardRef.current) {
      const cls = coin.current_price > prevPrice.current ? 'flash-up' : 'flash-down';
      cardRef.current.classList.add(cls);
      const t = setTimeout(() => cardRef.current?.classList.remove(cls), 1000);
      prevPrice.current = coin.current_price;
      return () => clearTimeout(t);
    }
  }, [coin.current_price]);

  return (
    <div ref={cardRef} className="price-card" style={{ position: 'relative' }}>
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
        <span className="coin-rank">#{coin.market_cap_rank}</span>
        <img src={coin.image} alt={coin.name} className="coin-logo" />
        <div className="coin-info">
          <div className="coin-name">{coin.name}</div>
          <div className="coin-symbol">{coin.symbol}</div>
        </div>
        <div className="coin-price">{formatPrice(coin.current_price, currency)}</div>
        <div className={`coin-change ${isUp ? 'up' : 'down'}`}>
          {isUp ? '+' : ''}
          {change ? change.toFixed(2) : '0.00'}%
        </div>
        <div className="coin-market-cap">
          {formatMarketCap(coin.market_cap, currency)}
        </div>
      </Link>
      <button
        className={`fav-btn ${isFavorite ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(coin.id);
        }}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}

export default PriceCard;
