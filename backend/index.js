// FitTrack backend (optional for Phase 1, ready for Phase 2).
// Same structure as the class example: Express + cors, data kept in JSON files.
//
//   cd backend && npm install && npm start      -> http://localhost:5000
//   then in the project root create .env.local with REACT_APP_API_URL=http://localhost:5000
import express from "express";
import cors from "cors";
import { readFile, writeFile } from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXERCISES_FILE = path.join(__dirname, "../public/data/exercises.json");
const MESSAGES_FILE = path.join(__dirname, "./Messages.json");

const readJson = async (file) => JSON.parse(await readFile(file, "utf-8"));
const saveJson = (file, data) => writeFile(file, JSON.stringify(data, null, 2));

// GET all exercises
app.get("/api/exercises", async (req, res) => {
  try {
    res.json(await readJson(EXERCISES_FILE));
  } catch (err) {
    res.status(500).json({ error: "Could not read exercises file" });
  }
});

// GET one exercise by id, e.g. /api/exercises/bench-press
app.get("/api/exercises/:id", async (req, res) => {
  try {
    const exercise = (await readJson(EXERCISES_FILE)).find((e) => e.id === req.params.id);
    if (!exercise) return res.status(404).json({ error: "Exercise not found" });
    res.json(exercise);
  } catch (err) {
    res.status(500).json({ error: "Could not read exercises file" });
  }
});

// GET all contact messages
app.get("/api/messages", async (req, res) => {
  try {
    res.json(await readJson(MESSAGES_FILE));
  } catch (err) {
    res.status(500).json({ error: "Could not read messages file" });
  }
});

// POST a new contact message
app.post("/api/messages", async (req, res) => {
  try {
    const { name, email, topic, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: "Name, email and message are required" });

    const messages = await readJson(MESSAGES_FILE);
    const created = {
      id: Date.now(),
      name: String(name).trim(),
      email: String(email).trim(),
      topic: String(topic || "General question").trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };
    messages.push(created);
    await saveJson(MESSAGES_FILE, messages);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: "Could not save message" });
  }
});

app.listen(5000, () => {
  console.log("FitTrack backend running on http://localhost:5000");
});
