import { ChatGoogle } from "@langchain/google/node";
import { HumanMessage, SystemMessage ,AIMessage} from "@langchain/core/messages";

const geminiModel = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-3.5-flash-lite",
});

export async function generateResponse(messages) {

    const response = await geminiModel.invoke(messages.map(msg => {
        if (msg.role == "user") {
            return new HumanMessage(msg.content)
        } else if (msg.role == "ai") {
            return new AIMessage(msg.content)
        }
    }));

    return response.text;

}

export async function generateChatTitle(message) {

    const response = await geminiModel.invoke([
        new SystemMessage(
            "Generate a short, meaningful title in 3–5 words that accurately captures the main topic of the user's message or conversation. Return only the title without quotation marks or additional explanations."
        ),

        new HumanMessage(
            `Generate a title for a chat conversation based on the following first message:\n${message}`
        )
    ]);

    return response.content;
}