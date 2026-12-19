require("dotenv").config();

const { tavily } = require("@tavily/core");

const tvly = tavily({
    apiKey: process.env.TAVILY_KEY
});

async function main() {
    try {
        const response = await tvly.crawl(
            "https://docs.langchain.com",
            {
                maxDepth: 2,
                limit: 10
            }
        );

console.log(response);

        console.log(response);
    } catch (error) {
        console.error("Tavily Error:", error.message);
    }
}

main();
// import readline from "readline";
// import { ChatMistralAI } from "@langchain/mistralai";

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// const model = new ChatMistralAI({
//     model: "mistral-large-latest",
//     temperature: 0
// });

// rl.question("What is your name? ", async (name) => {
//     console.log(`Hello, ${name}`);

//     try {
//         const response = await model.invoke(
//             "What is the capital of India?"
//         );

//         console.log(response.content);
//     } catch (error) {
//         console.error("AI Error:", error.message);
//     } finally {
//         rl.close();
//     }
// });
// npm i @tavily/core
