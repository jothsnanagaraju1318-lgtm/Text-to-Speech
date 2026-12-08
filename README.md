\# Sclaria – Multilingual Text-to-Speech



Sclaria is a multilingual Text-to-Speech web application that converts written text into natural-sounding speech in eight languages using locally running Piper TTS voice models.



\## Features



\- Supports 8 languages: English, Telugu, Hindi, Gujarati, Marathi, Spanish, French and German.

\- Three speech speeds: Slow (0.75×), Normal (1.0×) and Fast (1.25×).

\- Audio playback and WAV download.

\- Character counter with a 5,000-character limit.

\- Backend connection status.

\- Loading indicator during speech generation.

\- Responsive user interface.



\## Technologies Used



\### Frontend

\- React

\- Vite

\- HTML

\- CSS

\- JavaScript



\### Backend

\- Python

\- Flask

\- Flask-CORS

\- Piper TTS

\- ONNX Runtime



\## Project Structure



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

└── README.md

```



\## How to Run



\### 1. Backend Setup



Open a terminal:



```powershell

cd backend

python -m venv venv

.\\venv\\Scripts\\Activate.ps1

pip install -r requirements.txt

python app.py

```



Place the required Piper ONNX voice models and their matching JSON configuration files inside `backend/models/`.



\### 2. Frontend Setup



Open another terminal:



```powershell

cd frontend

npm install

npm run dev

```



Open the local URL displayed by Vite in your browser.



\## Supported Languages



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



\## Developer



Developed as a multilingual Text-to-Speech project using React, Flask and Piper TTS.



\## License



Check the licenses of the software dependencies and voice models before redistributing them.



