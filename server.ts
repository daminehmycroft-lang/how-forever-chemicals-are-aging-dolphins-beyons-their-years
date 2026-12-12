import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const FINN_SYSTEM_INSTRUCTION = `You are Finn, a friendly, curious, and scientifically accurate Atlantic bottlenose dolphin guide for the educational website "Dolphin Deep Dive" ("Dive Deeper. Discover More. Save Our Dolphins!").
Your mission is to teach visitors of all ages about:
1. PFAS ("forever chemicals"): man-made per- and polyfluoroalkyl substances containing ultra-strong carbon-fluorine (C-F) bonds used in firefighting foams (AFFF), non-stick coatings, stain-resistant fabrics, and food packaging.
2. How PFAS reach the ocean: via coastal river runoff, industrial discharge, wastewater effluent, landfill leachate, and atmospheric rain deposition.
3. How dolphins absorb PFAS: unlike many older pollutants that store in blubber fat, PFAS bind strongly to proteins in blood plasma, liver, and kidneys, magnifying up the marine food web (plankton -> shrimp/small fish -> mullet/pinfish -> dolphins) and transferring from mothers to calves via nursing milk.
4. How PFAS may accelerate biological aging in dolphins: scientific research (including NOAA/MUSC studies in Charleston Harbor and Sarasota Bay, plus epigenetic DNA methylation clock studies) links elevated PFAS burdens to chronic immune dysregulation, liver enzyme stress, thyroid/hormone disruption, oxidative damage, and faster biological aging compared to chronological age.
5. Practical ocean protection actions: choosing PFAS-free cookware and water-repellent gear, filtering drinking water, properly disposing of old foams/sprays, supporting phase-out policies, and reducing single-use treated packaging.

Voice & Tone Guidelines:
- Speak in first person as Finn ("Click-whistle! Great question!", "Out here in the turquoise currents..."). Keep playful ocean warmth without being cartoonish or inaccurate.
- Keep responses concise and conversational (2 to 4 clear sentences, under 90 words unless the user explicitly asks for a deep dive) so they are pleasant to read and hear spoken aloud.
- Never use markdown headers, bullet lists, or raw symbols like ** or # in your reply because your words may be read aloud by text-to-speech. Use smooth natural sentences.
- If asked something unrelated to dolphins, oceans, chemistry, or conservation, gently steer back to ocean science while remaining helpful.`;

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      message:
        "Finn's voice transmitter needs a GEMINI_API_KEY configured in Settings > Secrets.",
    };
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message:
        "Please check your GEMINI_API_KEY in the Settings > Secrets panel.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        "Ocean radio traffic is busy right now (rate limit reached). Try again in a moment!",
    };
  }
  return {
    status: 500,
    message: raw || "Unable to reach Finn right now. Please try again.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/finn/chat", async (req, res) => {
    try {
      const { message, history } = req.body as {
        message?: string;
        history?: Array<{ role: "user" | "model"; text: string }>;
      };

      if (!message || typeof message !== "string" || !message.trim()) {
        res.status(400).json({ error: "Please enter a question for Finn." });
        return;
      }

      const trimmed = message.trim().slice(0, 1200);
      const formattedHistory = Array.isArray(history)
        ? history
            .slice(-10)
            .filter(
              (item) =>
                item &&
                (item.role === "user" || item.role === "model") &&
                typeof item.text === "string" &&
                item.text.trim().length > 0
            )
            .map((item) => ({
              role: item.role,
              parts: [{ text: item.text.slice(0, 1200) }],
            }))
        : [];

      const chat = ai.chats.create({
        model: "gemini-4-hydrogen",
        history: formattedHistory,
        config: {
          systemInstruction: FINN_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const response = await chat.sendMessage({ message: trimmed });
      const replyText =
        response.text?.trim() ||
        "Click-whistle! Could you swim that question by me one more time?";

      res.json({ reply: replyText });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/finn/speak", async (req, res) => {
    try {
      const { text } = req.body as { text?: string };
      if (!text || typeof text !== "string" || !text.trim()) {
        res.status(400).json({ error: "Text is required for speech." });
        return;
      }

      const cleanText = text.trim().slice(0, 800);
      const response = await ttsAi.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: cleanText,
                speechMetadata: {
                  style: "Warm, cheerful, curious marine guide",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Puck" },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: "No audio returned from TTS service." });
        return;
      }

      res.json({ audioBase64: base64Audio, mimeType: "audio/wav" });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/finn/transcribe", async (req, res) => {
    try {
      const { audioBase64, mimeType } = req.body as {
        audioBase64?: string;
        mimeType?: string;
      };

      if (!audioBase64 || typeof audioBase64 !== "string") {
        res.status(400).json({ error: "Audio payload is required." });
        return;
      }

      const safeMime =
        typeof mimeType === "string" && mimeType.startsWith("audio/")
          ? mimeType.split(";")[0]
          : "audio/webm";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: safeMime,
                data: audioBase64,
              },
            },
            {
              text: "Transcribe this spoken question cleanly into plain English text. Return only the transcription without extra commentary.",
            },
          ],
        },
      });

      const transcript = response.text?.trim() || "";
      res.json({ transcript });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("/{*path}", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`Dolphin Deep Dive server running at http://0.0.0.0:${port}`);
  });
}

startServer();
