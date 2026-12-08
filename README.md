# Sclaria – Multilingual Text-to-Speech

![Sclaria Preview](screenshots/sclaria-preview.png)

Sclaria is a multilingual Text-to-Speech web application that converts written text into natural-sounding speech in eight languages using locally running Piper TTS voice models.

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

```bash
git clone https://github.com/jothsnanagaraju1318-lgtm/Sclaria.git
cd Sclaria
```

### 2. Backend Setup

Open a terminal:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Place the required Piper ONNX voice models and their matching JSON configuration files inside `backend/models/`.

Start the backend:

```powershell
python app.py
```

The Flask backend runs at:

`http://127.0.0.1:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Voice Models

The voice models are not included in this repository. Download the required Piper voice models and their matching configuration files from the official Piper voice repository:

https://huggingface.co/rhasspy/piper-voices

Place them inside `backend/models/` using the filenames expected by the backend application.

## Developer

Developed as a multilingual Text-to-Speech project using React, Flask and Piper TTS.

## License

Check the licenses of the software dependencies and individual voice models before redistributing them. No license for third-party voice models is implied by this repository.