const { ChatGoogle } = require("@langchain/google/node");

const llm = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-3.5-flash-lite",
});

async function testAI() {
    try {
        console.log("Sending request to Gemini...");

        const response = await llm.invoke(
            "What is the capital of India?"
        );

        console.log("Gemini Response:", response.content);

    } catch (error) {
        console.error("Gemini Error:", error);
    }
}

module.exports = { testAI };