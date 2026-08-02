function Settings({ settings, onChange, onClose }) {
  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Paramètres</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <div className="settings-section">
          <p className="settings-label">Thème</p>
          <div className="settings-options">
            <button
              className={settings.theme === 'light' ? 'option active' : 'option'}
              onClick={() => onChange({ ...settings, theme: 'light' })}
            >
              Clair
            </button>
            <button
              className={settings.theme === 'dark' ? 'option active' : 'option'}
              onClick={() => onChange({ ...settings, theme: 'dark' })}
            >
              Sombre
            </button>
          </div>
        </div>

        <div className="settings-section">
          <p className="settings-label">Mode citation</p>
          <div className="settings-options">
            <button
              className={settings.mode === 'manual' ? 'option active' : 'option'}
              onClick={() => onChange({ ...settings, mode: 'manual' })}
            >
              À chaque clic
            </button>
            <button
              className={settings.mode === 'daily' ? 'option active' : 'option'}
              onClick={() => onChange({ ...settings, mode: 'daily' })}
            >
              Une fois par jour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
