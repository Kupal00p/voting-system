# backend/app.py
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from db import get_connection
import os

app = Flask(__name__, static_folder="../frontend/dist", static_url_path="/")
CORS(app)  # Allow frontend requests during development

# GET all notes
@app.route("/api/notes", methods=["GET"])
def get_notes():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM notes")
    notes = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(notes)

# CREATE a new note
@app.route("/api/notes", methods=["POST"])
def add_note():
    data = request.json
    content = data.get("content", "").strip()

    if not content:
        return jsonify({"error": "Content is required"}), 400

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO notes (content) VALUES (%s)", (content,))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Note added successfully"}), 201

# DELETE a note
@app.route("/api/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM notes WHERE id = %s", (note_id,))
    conn.commit()
    cursor.close()
    conn.close()        

    return jsonify({"message": "Note deleted successfully"}), 200

# Serve React build in production
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, "index.html")

if __name__ == "__main__":
    app.run(port=5000, debug=True)
