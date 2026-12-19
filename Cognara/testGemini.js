
import "dotenv/config";

const response = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GOOGLE_API_KEY,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: "What is the capital of India?" }
          ]
        }
      ]
    })
  }
);

const data = await response.json();

console.log("Status:", response.status);
console.log("Response:", JSON.stringify(data, null, 2));
