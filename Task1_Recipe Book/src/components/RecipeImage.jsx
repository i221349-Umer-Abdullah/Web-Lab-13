const CUISINE_STYLES = {
  Italian:  { bg: '#e8f5e9', color: '#2e7d32', code: 'IT' },
  Indian:   { bg: '#fff8e1', color: '#e65100', code: 'IN' },
  American: { bg: '#e3f2fd', color: '#1565c0', code: 'US' },
  Mexican:  { bg: '#fce4ec', color: '#880e4f', code: 'MX' },
  French:   { bg: '#f3e5f5', color: '#4a148c', code: 'FR' },
  Chinese:  { bg: '#ffebee', color: '#b71c1c', code: 'CH' },
};

function RecipeImage({ cuisine, style, className }) {
  const s = CUISINE_STYLES[cuisine] || {
    bg: '#f5f0e8',
    color: '#5a4030',
    code: (cuisine || '?').slice(0, 2).toUpperCase(),
  };

  return (
    <div
      className={className}
      style={{
        background: s.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: s.color,
        flexShrink: 0,
        ...style,
      }}
    >
      <div style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: 3 }}>
        {s.code}
      </div>
      <div
        style={{
          fontSize: '0.68rem',
          fontWeight: 600,
          marginTop: 4,
          textAlign: 'center',
          padding: '0 6px',
          opacity: 0.8,
        }}
      >
        {cuisine}
      </div>
    </div>
  );
}

export default RecipeImage;
