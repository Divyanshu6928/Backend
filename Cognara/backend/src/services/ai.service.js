import { ChatGoogle } from "@langchain/google/node";
import { HumanMessage, SystemMessage ,AIMessage} from "@langchain/core/messages";
import { tool } from "@langchain/core/tools";
import {createAgent} from "langchain"
import { searchInternet } from "./search.service.js";
import * as z from "zod"

const geminiModel = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-3.5-flash-lite",
});

const searchInternetTool = tool(
    searchInternet,
    {
        name : 'searchInternet',
        description: "Use this tool to search the internet for relevant, up-to-date information based on the user's query. It retrieves information from online sources to help answer questions accurately.",
        schema:z.object({
            query:z.string().describe("The search query or keywords to look up on the internet. Be specific and include relevant details to get accurate search results.")
        })
    }
)

const agent = createAgent({
    model:geminiModel,
    tools:[searchInternetTool]
})


export async function generateResponse(messages) {

    const response = await agent.invoke({
        messages: [
            new SystemMessage(`
                You are a helpful and precise assistant for answering questions.
                If you don't know the answer, say you don't know.
                If the question requires up-to-date information, use the "searchInternet" tool to get the latest information from the internet and then answer based on the search results.
            `),

            ...messages.map(msg => {
                if (msg.role === "user") {
                    return new HumanMessage(msg.content);
                } 
                else if (msg.role === "ai" || msg.role === "assistant") {
                    return new AIMessage(msg.content);
                }
            }).filter(Boolean)
        ]
    });

    return response.messages[response.messages.length - 1].text;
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