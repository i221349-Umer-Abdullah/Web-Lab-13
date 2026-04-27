import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = 'https://pokeapi.co/api/v2';

const STAT_COLORS = {
  hp: '#f85149',
  attack: '#f0a500',
  defense: '#069494',
  'special-attack': '#BE5103',
  'special-defense': '#6f42c1',
  speed: '#FFCE1B',
};

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

function CharacterDetail({ toggleFavorite, isFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setPokemon(null);

    fetch(`${API_BASE}/pokemon/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Pokemon not found');
        return res.json();
      })
      .then((data) => {
        setPokemon(data);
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
        <div className="loading-spinner"></div>
        <p>Loading Pokemon...</p>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="character-detail">
        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
        <div className="error-banner">
          <span>{error || 'Not found'}</span>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  const types = pokemon.types.map((t) => t.type.name);
  const abilities = pokemon.abilities;
  const stats = pokemon.stats;
  const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
  const fav = isFavorite(pokemon.id);

  const favData = {
    id: pokemon.id,
    name: pokemon.name,
    types,
  };

  return (
    <div className="character-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        Back to Characters
      </button>

      <div className="detail-card">
        <div className="detail-image-wrap">
          <img
            src={artworkUrl}
            alt={pokemon.name}
            className="detail-image"
            onError={(e) => {
              e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
            }}
          />
        </div>

        <div className="detail-info">
          <div className="detail-name">{capitalize(pokemon.name)}</div>
          <div className="detail-number">
            #{String(pokemon.id).padStart(3, '0')}
          </div>

          <div className="detail-types">
            {types.map((t) => (
              <span key={t} className={`type-badge type-${t}`}>
                {t}
              </span>
            ))}
          </div>

          <div className="detail-row">
            <span className="label">Height</span>
            <span className="value">{(pokemon.height / 10).toFixed(1)} m</span>
          </div>
          <div className="detail-row">
            <span className="label">Weight</span>
            <span className="value">{(pokemon.weight / 10).toFixed(1)} kg</span>
          </div>
          <div className="detail-row">
            <span className="label">Base Exp</span>
            <span className="value">{pokemon.base_experience ?? 'N/A'}</span>
          </div>
          <div className="detail-row">
            <span className="label">Species</span>
            <span className="value">{capitalize(pokemon.species?.name)}</span>
          </div>

          <button
            className={`fav-detail-btn ${fav ? 'active' : ''}`}
            onClick={() => toggleFavorite(favData)}
          >
            {fav ? '★ Remove from Favorites' : '☆ Add to Favorites'}
          </button>
        </div>
      </div>

      <div className="stats-section">
        <h2>Base Stats</h2>
        {stats.map((s) => (
          <div key={s.stat.name} className="stat-row">
            <span className="stat-name">
              {s.stat.name.replace('special-', 'Sp. ').replace('-', ' ')}
            </span>
            <span className="stat-value">{s.base_stat}</span>
            <div className="stat-bar-bg">
              <div
                className="stat-bar"
                style={{
                  width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
                  background: STAT_COLORS[s.stat.name] || '#069494',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="abilities-section">
        <h2>Abilities</h2>
        <div className="ability-tags">
          {abilities.map((a) => (
            <span
              key={a.ability.name}
              className={`ability-tag ${a.is_hidden ? 'hidden' : ''}`}
              title={a.is_hidden ? 'Hidden ability' : ''}
            >
              {capitalize(a.ability.name.replace('-', ' '))}
              {a.is_hidden && ' (H)'}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CharacterDetail;
