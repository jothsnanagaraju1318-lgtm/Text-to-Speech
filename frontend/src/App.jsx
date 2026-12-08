
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:5000'

const languageFlags = {
  'en-US': '🇺🇸',
  'te-IN': '🇮🇳',
  'hi-IN': '🇮🇳',
  'gu-IN': '🇮🇳',
  'mr-IN': '🇮🇳',
  'es-ES': '🇪🇸',
  'fr-FR': '🇫🇷',
  'de-DE': '🇩🇪'
}

function App() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('en-US')
  const [speed, setSpeed] = useState(1.0)
  const [languages, setLanguages] = useState([])
  const [connection, setConnection] = useState('Checking...')
  const [audioUrl, setAudioUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function initialize() {
      try {
        const [healthResponse, languageResponse] = await Promise.all([
          fetch(`${API_URL}/api/health`),
          fetch(`${API_URL}/api/languages`)
        ])

        if (!healthResponse.ok || !languageResponse.ok) {
          throw new Error('Backend connection failed.')
        }

        const healthData = await healthResponse.json()
        const languageData = await languageResponse.json()

        setConnection(healthData.status)
        setLanguages(languageData.languages)

        if (!languageData.languages.some(item => item.code === language)) {
          setLanguage(languageData.languages[0]?.code || '')
        }
      } catch {
        setConnection('Backend connection failed')
        setError('Unable to connect to the backend. Please start Flask.')
      }
    }

    initialize()
  }, [])

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  async function generateSpeech() {
    if (!text.trim()) {
      setError('Please enter some text.')
      return
    }

    if (text.length > 5000) {
      setError('Text must not exceed 5000 characters.')
      return
    }

    setLoading(true)
    setError('')
    setAudioUrl('')

    try {
      const response = await fetch(`${API_URL}/api/tts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text,
          language,
          speed
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Speech generation failed.')
      }

      const audioBlob = await response.blob()

      if (!audioBlob.size) {
        throw new Error('Generated audio is empty.')
      }

      setAudioUrl(URL.createObjectURL(audioBlob))
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function clearText() {
    setText('')
    setError('')
    setAudioUrl('')
  }

  const backendOnline = connection.includes('successfully')
  const characterPercentage = (text.length / 5000) * 100

  return (
    <main className="app">

      <header className="header">
        <div className="brand">
          <div className="brand-icon">S</div>
          <h1>Sclaria</h1>
        </div>
        <span className="tagline">AI TEXT TO SPEECH</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR WORDS, YOUR VOICE</p>
        <h2>Turn Text Into <span>Speech.</span></h2>
        <p className="subtitle">
          Transform written words into natural-sounding speech
          with multilingual AI voice technology.
        </p>
      </section>

      <section className="workspace">

        <div className="section-heading">
          <h3>Create Your Speech</h3>

          <span className="connection">
            <span className={`status-dot ${backendOnline ? 'online' : ''}`}></span>
            {backendOnline ? 'Backend Connected' : connection}
          </span>
        </div>

        <label htmlFor="text-input">Enter your text</label>

        <textarea
          id="text-input"
          placeholder="Type or paste your text here..."
          value={text}
          maxLength={5000}
          onChange={e => {
            setText(e.target.value)
            setError('')
          }}
          disabled={loading}
        />

        <div className="text-info">
          <span>Maximum 5,000 characters</span>
          <span>{text.length}/5000</span>
        </div>

        <div
          className="character-progress"
          role="progressbar"
          aria-valuenow={text.length}
          aria-valuemin={0}
          aria-valuemax={5000}
          aria-label="Character limit used"
        >
          <div
            className="character-progress-fill"
            style={{ width: `${characterPercentage}%` }}
          />
        </div>

        <label htmlFor="language">Choose your language</label>

        <select
          id="language"
          value={language}
          onChange={e => {
            setLanguage(e.target.value)
            setAudioUrl('')
            setError('')
          }}
          disabled={languages.length === 0 || loading}
        >
          {languages.map(item => (
            <option key={item.code} value={item.code}>
              {languageFlags[item.code] || '🌐'} {item.name}
            </option>
          ))}
        </select>

        <label htmlFor="speed">Choose speech speed</label>

        <select
          id="speed"
          value={speed}
          onChange={e => {
            setSpeed(Number(e.target.value))
            setAudioUrl('')
            setError('')
          }}
          disabled={loading}
        >
          <option value={0.75}>🐢 Slow (0.75×)</option>
          <option value={1.0}>⚡ Normal (1.0×)</option>
          <option value={1.25}>🚀 Fast (1.25×)</option>
        </select>

        <p className="ready-status" aria-live="polite">
          {loading
            ? 'Generating your speech...'
            : audioUrl
              ? '✓ Speech generated successfully'
              : '✦ Ready to generate speech'}
        </p>

        <div className="actions">
          <button
            className="clear-button"
            onClick={clearText}
            disabled={loading}
          >
            Clear
          </button>

          <button
            className="generate-button"
            onClick={generateSpeech}
            disabled={loading || languages.length === 0}
            aria-busy={loading}
          >
            {loading ? (
              <span className="loading-content">
                <span className="spinner"></span>
                Generating...
              </span>
            ) : (
              'Generate Speech →'
            )}
          </button>
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        {audioUrl && (
          <div className="audio-section">
            <h3>Your Generated Speech</h3>
            <audio controls src={audioUrl} />
            <a href={audioUrl} download="sclaria_speech.wav">
              Download Audio ↓
            </a>
          </div>
        )}

      </section>

      <section className="features">
        <h3>Why Sclaria?</h3>

        <div className="feature-grid">
          <div className="feature-card">
            <span>🌍</span>
            <h4>8 Languages</h4>
            <p>Generate speech in eight supported languages.</p>
          </div>

          <div className="feature-card">
            <span>⚡</span>
            <h4>Speed Control</h4>
            <p>Choose slow, normal or fast speech.</p>
          </div>

          <div className="feature-card">
            <span>🎧</span>
            <h4>Audio Download</h4>
            <p>Listen to and download your generated WAV audio.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Sclaria. Multilingual Text-to-Speech.</p>
        <p>Powered by Piper TTS</p>
      </footer>

    </main>
  )
}

export default App
