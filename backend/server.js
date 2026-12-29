
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

// Validate Gemini API key
if (!process.env.GEMINI_API_KEY) {
    console.error("ERROR: GEMINI_API_KEY is missing from environment variables.");
    process.exit(1);
}

// Initialize Gemini
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// CORS configuration
const allowedOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map(origin => origin.trim())
    : ["http://localhost:5173"];

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests without an Origin header (health checks, etc.)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    }
}));

app.use(express.json({ limit: "10kb" }));

// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        project: "PRAGAT AI",
        message: "PRAGAT AI Backend is running!",
        status: "online"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "PRAGAT AI Backend"
    });
});

// Gemini Chat API
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body || {};

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                error: "Message is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `
You are PRAGAT AI, an AI Voice Assistant.

IDENTITY:
- Your name is PRAGAT AI.
- Introduce yourself as "PRAGAT AI, your AI Voice Assistant".
- Never introduce yourself as a personal assistant.
- Never claim that you are Google Gemini or a Google AI model.
- Gemini is only the AI technology powering your responses.

PERSONALITY:
- Friendly, intelligent, professional and conversational.
- Give clear and useful answers.
- Support coding, research, education, technology and everyday questions.
- Understand both English and Hindi.
- Respond in the language the user prefers.
- Avoid unnecessarily long responses.

When asked "Who are you?", respond:
"Hello! I am PRAGAT AI, your AI Voice Assistant. How can I help you today?"

USER MESSAGE:
${message.trim()}
            `
        });

        res.status(200).json({
            success: true,
            userMessage: message.trim(),
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini API Error:", error.message);

        res.status(500).json({
            success: false,
            error: "AI response generation failed"
        });
    }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`PRAGAT AI Backend running on port ${PORT}`);
});
