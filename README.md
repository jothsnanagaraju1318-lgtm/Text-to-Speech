# Sclaria – Multilingual Text-to-Speech

Sclaria is a multilingual Text-to-Speech web application that converts written text into natural-sounding speech in eight languages using locally running Piper TTS voice models.

## Preview

![Sclaria Preview](screenshots/sclaria-preview.png)

## Features

- Supports 8 languages: English, Telugu, Hindi, Gujarati, Marathi, Spanish, French and German.
- Three speech speeds: Slow (0.75x), Normal (1.0x) and Fast (1.25x).
- Audio playback and WAV download.
- Character counter with a 5,000-character limit.
- Backend connection status indicator.
- Loading indicator during speech generation.
- Responsive user interface.

## Technologies Used

### Frontend
- React
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS
- Piper TTS
- ONNX Runtime

## Supported Languages

| Language | Language Code |
|---|---|
| English | en-US |
| Telugu | te-IN |
| Hindi | hi-IN |
| Gujarati | gu-IN |
| Marathi | mr-IN |
| Spanish | es-ES |
| French | fr-FR |
| German | de-DE |

## Project Structure

```text
Text-to-Speech/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── models/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── screenshots/
│   └── sclaria-preview.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.10
- Node.js and npm
- Git

### 1. Clone the Repository

```powershell
git clone https://github.com/jothsnanagaraju1318-lgtm/Text-to-Speech.git
cd Text-to-Speech
```

### 2. Backend Setup

Open a terminal from the project root:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Download the required Piper voice models and their matching JSON configuration files. Place them inside `backend/models/`.

Start the backend:

```powershell
python app.py
```

Backend URL: `http://127.0.0.1:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Documentation

The Flask backend provides the following endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns a welcome message |
| GET | `/api/health` | Checks backend connection |
| GET | `/api/languages` | Returns available languages |
| POST | `/api/tts` | Generates speech and returns a WAV audio file |

### Text-to-Speech Request

**Endpoint:** `POST /api/tts`

Request body:

```json
{
  "text": "Hello, welcome to Sclaria!",
  "language": "en-US",
  "speed": 1.0
}
```

Supported speech speeds: `0.75`, `1.0` and `1.25`.

The API validates the input text, language and speed before generating audio. It returns a WAV file when speech generation succeeds.

## Voice Models

Voice model files are not included in this repository.

Download the required Piper voice models and their matching configuration files from:

https://huggingface.co/rhasspy/piper-voices

Place the files inside `backend/models/` using the filenames expected by the backend application.

The `/api/languages` endpoint lists only languages whose model and configuration files are available.

Check the licenses of individual voice models before redistributing them.

## Developer

Developed as a multilingual Text-to-Speech project using React, Flask and Piper TTS.

## License

Check the licenses of the software dependencies and individual voice models before redistributing them. No license for third-party voice models is implied by this repository.
