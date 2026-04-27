const POKEMON_TYPES = [
  { name: 'normal',   color: '#A8A878', desc: 'Balanced Pokemon with no particular elemental affiliation. Often have diverse movepools.' },
  { name: 'fire',     color: '#F08030', desc: 'Fiery attackers with high Sp. Atk. Weak to water, rock, and ground.' },
  { name: 'water',    color: '#6890F0', desc: 'The most common type. Strong against fire, ground, and rock.' },
  { name: 'grass',    color: '#78C850', desc: 'Nature-based Pokemon, often with status-inflicting moves.' },
  { name: 'electric', color: '#F8D030', desc: 'Fast and powerful special attackers. Only weak to ground.' },
  { name: 'ice',      color: '#98D8D8', desc: 'Can freeze opponents. Useful against dragon and flying types.' },
  { name: 'fighting', color: '#C03028', desc: 'Physical powerhouses. Super effective against normal, rock, and steel.' },
  { name: 'poison',   color: '#A040A0', desc: 'Can poison opponents. Common in grass/fairy-type combinations.' },
  { name: 'ground',   color: '#E0C068', desc: 'Immune to electric attacks. Devastating earthquake users.' },
  { name: 'flying',   color: '#A890F0', desc: 'Immune to ground attacks. Fast and often paired with normal type.' },
  { name: 'psychic',  color: '#F85888', desc: 'High Sp. Atk and Sp. Def. Strong against fighting and poison.' },
  { name: 'bug',      color: '#A8B820', desc: 'Often fast evolvers. Surprisingly effective against psychic and dark.' },
  { name: 'rock',     color: '#B8A038', desc: 'Very high defense. Vulnerable to water, grass, and fighting.' },
  { name: 'ghost',    color: '#705898', desc: 'Immune to normal and fighting moves. Mysterious and rare.' },
  { name: 'dragon',   color: '#7038F8', desc: 'Among the strongest types. Only weak to ice, dragon, and fairy.' },
  { name: 'dark',     color: '#705848', desc: 'Immune to psychic. Cunning tactics and underhanded moves.' },
  { name: 'steel',    color: '#B8B8D0', desc: 'Highest defense type with many resistances. Weak to fire, fighting, ground.' },
  { name: 'fairy',    color: '#EE99AC', desc: 'Immune to dragon attacks. The counter to dark and dragon types.' },
];

function Classes() {
  return (
    <div>
      <h1 className="page-title">Pokemon Types</h1>
      <p style={{ color: '#555', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        There are 18 Pokemon types. Each type has strengths, weaknesses, and
        immunities that define battle strategy.
      </p>
      <div className="classes-grid">
        {POKEMON_TYPES.map((type) => (
          <div key={type.name} className="class-card">
            <div
              className="class-card-dot"
              style={{ background: type.color }}
            />
            <h3 style={{ color: type.color }}>{type.name}</h3>
            <p>{type.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Classes;
