import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Set your API key in .env
});

app.post("/search", async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: "No query provided" });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or gpt-4
      messages: [
        {
          role: "system",
          content: "You are a travel guide AI. Provide detailed info about places."
        },
        {
          role: "user",
          content: `Tell me everything about ${query}: location, best time to visit, main attractions, and specialities.`
        }
      ],
    });

    res.json({ result: completion.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));