import { useState, useEffect } from 'react';
import { quotes } from './data/quotes';
import Settings from './Settings';
import './App.css';

function getRandomQuote(excludeIndex) {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === excludeIndex && quotes.length > 1);
  return index;
}

function getDailyQuoteIndex() {
  const today = new Date();
  const dayNumber = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
  return dayNumber % quotes.length;
}

function loadSettings() {
  try {
    const saved = localStorage.getItem('quoteAppSettings');
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore corrupted storage
  }
  return { theme: 'dark', mode: 'manual' };
}

function App() {
  const [settings, setSettings] = useState(loadSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(() =>
    loadSettings().mode === 'daily' ? getDailyQuoteIndex() : getRandomQuote(-1)
  );

  const currentQuote = quotes[currentIndex];

  useEffect(() => {
    localStorage.setItem('quoteAppSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (settings.mode === 'daily') {
      setCurrentIndex(getDailyQuoteIndex());
    }
  }, [settings.mode]);

  const handleNewQuote = () => {
    setCurrentIndex((prev) => getRandomQuote(prev));
  };

  useEffect(() => {
    document.body.style.backgroundColor = currentQuote.color;
    document.body.style.transition = 'background-color 0.6s ease';
  }, [currentQuote]);

  const isDark = settings.theme === 'dark';

  return (
    <div className={`app ${isDark ? 'theme-dark' : 'theme-light'}`}>
      <button className="settings-icon" onClick={() => setSettingsOpen(true)} aria-label="Paramètres">
        ⚙️
      </button>

      <div className="quote-card">
        <p className="quote-text">&ldquo;{currentQuote.text}&rdquo;</p>
        <p className="quote-author">— {currentQuote.author}</p>

        {settings.mode === 'manual' ? (
          <button className="new-quote-button" onClick={handleNewQuote}>
            New Quote
          </button>
        ) : (
          <p className="daily-note">Nouvelle citation demain 🌙</p>
        )}
      </div>

      {settingsOpen && (
        <Settings
          settings={settings}
          onChange={setSettings}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
