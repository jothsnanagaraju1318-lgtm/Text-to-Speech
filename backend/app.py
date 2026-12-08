
from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
from io import BytesIO
import subprocess
import sys
import os
import tempfile

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")

VOICE_MODELS = {
    "en-US": {
        "name": "English",
        "model": "en_US-lessac-medium.onnx"
    },
    "te-IN": {
        "name": "Telugu",
        "model": "te_IN-maya-medium.onnx"
    },
    "hi-IN": {
        "name": "Hindi",
        "model": "hi_IN-pratham-medium.onnx"
    },
    "gu-IN": {
        "name": "Gujarati",
        "model": "gu_IN-google-medium.onnx"
    },
    "mr-IN": {
        "name": "Marathi",
        "model": "mr_IN-google-medium.onnx"
    },
    "es-ES": {
        "name": "Spanish",
        "model": "es_ES-davefx-medium.onnx"
    },
    "fr-FR": {
        "name": "French",
        "model": "fr_FR-siwis-medium.onnx"
    },
    "de-DE": {
        "name": "German",
        "model": "de_DE-thorsten-medium.onnx"
    }
}


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to Sclaria Text-to-Speech!"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "Backend connected successfully"
    })


@app.route("/api/languages")
def get_languages():
    available = []

    for code, voice in VOICE_MODELS.items():
        model_path = os.path.join(MODEL_DIR, voice["model"])
        config_path = model_path + ".json"

        if os.path.isfile(model_path) and os.path.isfile(config_path):
            available.append({
                "code": code,
                "name": voice["name"]
            })

    return jsonify({
        "languages": available,
        "total": len(available)
    })


@app.route("/api/tts", methods=["POST"])
def generate_speech():
    audio_path = None

    try:
        data = request.get_json(silent=True) or {}

        text = data.get("text", "")
        language = data.get("language", "en-US")
        speed = data.get("speed", 1.0)

        if not isinstance(text, str):
            return jsonify({
                "error": "Text must be a valid string."
            }), 400

        text = text.strip()

        if not text:
            return jsonify({
                "error": "Please enter some text."
            }), 400

        if len(text) > 5000:
            return jsonify({
                "error": "Text must not exceed 5000 characters."
            }), 400

        if language not in VOICE_MODELS:
            return jsonify({
                "error": "Selected language is not supported."
            }), 400

        if (
            isinstance(speed, bool)
            or not isinstance(speed, (int, float))
            or speed not in [0.75, 1.0, 1.25]
        ):
            return jsonify({
                "error": "Invalid speech speed."
            }), 400

        model_path = os.path.join(
            MODEL_DIR,
            VOICE_MODELS[language]["model"]
        )

        config_path = model_path + ".json"

        if not os.path.isfile(model_path):
            return jsonify({
                "error": "Voice model file is missing."
            }), 500

        if not os.path.isfile(config_path):
            return jsonify({
                "error": "Voice configuration file is missing."
            }), 500

        with tempfile.NamedTemporaryFile(
            suffix=".wav",
            delete=False
        ) as audio:
            audio_path = audio.name

        command = [
            sys.executable,
            "-X", "utf8",
            "-m", "piper",
            "-m", model_path,
            "-f", audio_path,
            "--sentence-silence", "0.5",
            "--length-scale", str(1 / speed)
        ]

        # Gujarati requires an explicit speaker ID.
        if language == "gu-IN":
            command.extend(["-s", "0"])

        subprocess.run(
            command,
            input=text,
            text=True,
            encoding="utf-8",
            capture_output=True,
            check=True,
            timeout=180
        )

        with open(audio_path, "rb") as audio_file:
            audio_data = audio_file.read()

        if len(audio_data) <= 44:
            return jsonify({
                "error": "Generated audio is empty."
            }), 500

        return send_file(
            BytesIO(audio_data),
            mimetype="audio/wav",
            as_attachment=True,
            download_name="sclaria_speech.wav"
        )

    except subprocess.TimeoutExpired:
        return jsonify({
            "error": "Speech generation took too long. Please try shorter text."
        }), 504

    except subprocess.CalledProcessError as error:
        error_message = (
            error.stderr
            or error.stdout
            or "Speech generation failed."
        )

        return jsonify({
            "error": error_message
        }), 500

    except Exception as error:
        return jsonify({
            "error": str(error)
        }), 500

    finally:
        if audio_path and os.path.exists(audio_path):
            try:
                os.remove(audio_path)
            except OSError:
                pass


if __name__ == "__main__":
    app.run(debug=True)
