
import dotenv from "dotenv";
dotenv.config();

import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

import { ChatGoogle } from "@langchain/google/node";

const rl = readline.createInterface({
    input,
    output
});

const geminiModel = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-3.5-flash-lite",
});

const messages = []

async function chat() {
    console.log("Gemini Chatbot Started!");
    console.log("Type 'exit' to quit.\n");

    try {
        while (true) {
            const userInput = await rl.question("You: ");
            messages.push(userInput)
            if (userInput.trim().toLowerCase() === "exit") {
                console.log("Goodbye!");
                break;
            }

            if (!userInput.trim()) {
                continue;
            }

            try {
                const response = await geminiModel.invoke(messages);

                console.log("AI:", response.content);

            } catch (error) {
                console.error("AI Error:", error.message);
            }
        }
    } finally {
        rl.close();
    }
}

chat();
