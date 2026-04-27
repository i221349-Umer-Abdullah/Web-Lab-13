import { useState, useEffect } from 'react';

const CURRENCIES = [
  { value: 'usd', label: 'USD - US Dollar ($)' },
  { value: 'eur', label: 'EUR - Euro (€)' },
  { value: 'gbp', label: 'GBP - British Pound (£)' },
  { value: 'inr', label: 'INR - Indian Rupee (₹)' },
];

function SettingsForm({ preferences, onSave }) {
  const [currency, setCurrency] = useState(preferences.currency);
  const [saved, setSaved] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);

  useEffect(() => {
    setCurrency(preferences.currency);
  }, [preferences.currency]);

  const handleSave = () => {
    onSave({ ...preferences, currency });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const detectCurrency = () => {
    if (!navigator.geolocation) return;
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const country = data.address?.country_code?.toUpperCase();

          const countryToCurrency = {
            US: 'usd', GB: 'gbp', PK: 'inr', IN: 'inr',
            DE: 'eur', FR: 'eur', IT: 'eur', ES: 'eur',
          };
          const suggested = countryToCurrency[country] || 'usd';
          setCurrency(suggested);
        } catch {
          /* ignore geo errors */
        } finally {
          setGeoLoading(false);
        }
      },
      () => setGeoLoading(false)
    );
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-section">
        <h2>Currency Preference</h2>
        <label htmlFor="currency-select">Display prices in:</label>
        <select
          id="currency-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="settings-select"
        >
          {CURRENCIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>

        <div style={{ marginTop: '0.75rem' }}>
          <button
            className="refresh-btn"
            onClick={detectCurrency}
            disabled={geoLoading}
            style={{ marginRight: '0.75rem' }}
          >
            {geoLoading ? 'Detecting...' : 'Auto-detect from Location'}
          </button>
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save Settings
        </button>
        {saved && <p className="saved-msg">Settings saved successfully!</p>}
      </div>
    </div>
  );
}

export default SettingsForm;
