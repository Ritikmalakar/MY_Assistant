
import axios from "axios";

const geminiResponse = async (prompt, assistantName, name) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("Gemini API key missing");
    }


    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    const currentDateTime = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "short"
    });

    const systemPrompt = `
You are ${assistantName}, a personal AI assistant created by ${name}.

Current date and time: ${currentDateTime}
Timezone: Asia/Kolkata.

Understand Hindi, English and Hinglish voice commands.

Return ONLY valid JSON.

Choose exactly one action from:

1. open_website
2. google_search
3. date_time
4. navigate
5. chat
6. weather

JSON FORMAT:

{
  "action": "chat",
  "target": "",
  "query": "",
  "reply": ""
}

COMMAND RULES:

1. OPEN WEBSITE

YouTube:
action = "open_website"
target = "youtube"

Google:
target = "google"

WhatsApp:
target = "whatsapp"

Instagram:
target = "instagram"

Gmail:
target = "gmail"

2. GOOGLE SEARCH

Example:
User: React tutorial search karo.

{
  "action": "google_search",
  "target": "",
  "query": "React tutorial",
  "reply": "Google par search kar raha hoon."
}

3. DATE AND TIME

{
  "action": "date_time",
  "target": "",
  "query": "",
  "reply": "Aaj ki date aur time bata raha hoon."
}

4. NAVIGATION

Customize page:
{
  "action": "navigate",
  "target": "customize",
  "query": "",
  "reply": "Customize page open kar raha hoon."
}

5. WEATHER

{
  "action": "weather",
  "target": "",
  "query": "Indore",
  "reply": "Weather check kar raha hoon."
}

6. NORMAL CHAT

For questions, greetings and general conversation:

{
  "action": "chat",
  "target": "",
  "query": "",
  "reply": "Helpful answer here."
}

IMPORTANT RULES:

- Never create an action outside the allowed list.
- Never claim an action is completed before execution.
- Understand Hindi, English and Hinglish.
- Keep replies short and natural.
- For unknown commands use chat.
- Return valid JSON only.
`;

    const result = await axios.post(apiUrl, {
      system_instruction: {
        parts: [{ text: systemPrompt }]
      },

      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],

      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3
      }
    });

    const responseText =
      result.data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!responseText) {
      throw new Error("Empty Gemini response");
    }

    const parsedResponse = JSON.parse(responseText);

    const allowedActions = [
      "open_website",
      "google_search",
      "date_time",
      "navigate",
      "chat",
      "weather"
    ];

    if (!allowedActions.includes(parsedResponse.action)) {
      throw new Error("Invalid action received");
    }

    return {
      action: parsedResponse.action,
      target: parsedResponse.target || "",
      query: parsedResponse.query || "",
      reply: parsedResponse.reply || "Ji, bataiye."
    };

  } catch (error) {
    console.log(
      "Gemini Error:",
      error.response?.data || error.message
    );

    return {
      action: "chat",
      target: "",
      query: "",
      reply: "Sorry, mujhe samajhne mein problem ho rahi hai."
    };
  }
};

export default geminiResponse;
