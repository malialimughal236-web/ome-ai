
require("dotenv").config();

const express = require("express");
const Groq = require("groq-sdk");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.post("/api/chat", async (req, res) => {
    try {
        const messages = req.body.messages || [];

        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: "You are OME, an intelligent and helpful AI assistant. Reply in the same language the user uses. Support multilingual conversations and provide clear, useful answers."
                },
                ...messages
            ]
        });

        res.json({
            reply: completion.choices[0].message.content
        });

    } catch (error) {
        console.error("Groq Error:", error.message);

        res.status(500).json({
            reply: "Sorry, OME encountered an error. Please try again."
        });
    }
});
