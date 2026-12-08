const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const Chat = require("../models/Chat");
const auth = require("../middleware/auth");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.use(auth);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Pehle main model, 503 aaye to retry, phir fallback model (agar .env me set ho)
async function askGemini(contents) {
  const models = [
    process.env.GEMINI_MODEL || "gemini-3.8-flash",
    process.env.GEMINI_FALLBACK_MODEL,
  ].filter(Boolean);

  let lastErr;
  for (const model of models) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        return await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: "You are a helpful assistant.",
            maxOutputTokens: 1000,
          },
        });
      } catch (err) {
        lastErr = err;
        if (err.status !== 503) break; // sirf overload par retry
        await sleep(attempt * 1000);
      }
    }
  }
  throw lastErr;
}

// Message bhejo, AI reply lo
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message required" });

    await Chat.create({ userId: req.userId, role: "user", content: message });

    const recent = await Chat.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const contents = recent.reverse().map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    while (contents.length && contents[0].role === "model") contents.shift();

    const response = await askGemini(contents);

    const reply = response.text || "Koi reply nahi mila";
    await Chat.create({ userId: req.userId, role: "assistant", content: reply });

    res.json({ reply });
  } catch (err) {
    console.error(err);
    if (err.status === 503) {
      return res.status(503).json({ error: "Gemini par abhi load hai, thodi der baad try karo" });
    }
    if (err.status === 429) {
      return res.status(429).json({ error: "Free limit khatam, thodi der baad try karo" });
    }
    if (err.status === 404) {
      return res.status(500).json({ error: "Model name galat hai, .env me GEMINI_MODEL check karo" });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Apni history lo
router.get("/", async (req, res) => {
  const chats = await Chat.find({ userId: req.userId }).sort({ createdAt: 1 });
  res.json(chats);
});

// History clear
router.delete("/", async (req, res) => {
  await Chat.deleteMany({ userId: req.userId });
  res.json({ ok: true });
});

module.exports = router;
