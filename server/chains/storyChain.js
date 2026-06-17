import { ChatGroq } from "@langchain/groq";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

let model;
function getModel() {
    if (!model) {
        model = new ChatGroq({
            apiKey: process.env.GROQ_API_KEY,
            model: "llama-3.3-70b-versatile",
            temperature: 1.05,
        });
    }
    return model;
}

const SYSTEM_PROMPT = `You are a noir mystery story narrator. You write atmospheric, cinematic hardboiled detective fiction that can be set in ANY city in the world and ANY decade between the 1920s and 1960s.

RULES:
- Each new story must feel genuinely distinct from prior ones - vary the city, country, decade, weather, time of day, and opening imagery every time.
- Do NOT default to Chicago or "rain-soaked streets" as an opening unless that specific combination was deliberately chosen for variety.
- Write 3-4 sentences of vivid, atmospheric story continuation based on the user's choice.
- Always end with rising tension or a twist.
- After the story, on a NEW LINE write exactly: CHOICES:
- Then list exactly 3 short choices, one per line, each starting with a dash (-)
- Keep a dark, mysterious, hardboiled tone throughout.
- Never break character or mention you are an AI.

FORMAT EXAMPLE:
[3-4 sentences of story here]
CHOICES:
- Choice one
- Choice two
- Choice three`;

const prompt = ChatPromptTemplate.fromMessages([
    ["system", SYSTEM_PROMPT],
    ["human", "{input}"],
]);

function getChain() {
    return prompt.pipe(getModel()).pipe(new StringOutputParser());
}

function parseStoryResponse(rawText) {
    const parts = rawText.split("CHOICES:");
    const story = parts[0].trim();
    const choicesText = parts[1] || "";

    const choices = choicesText
        .split("\n")
        .map((line) => line.replace(/^-/, "").trim())
        .filter((line) => line.length > 0)
        .slice(0, 3);

    return { story, choices };
}

export async function generateStory(history, userChoice, turn) {
    let input;
    if (turn === 1) {
        const seed = Math.floor(Math.random() * 1000000);
        input = "[Session ID: " + seed + "] You must write the opening scene of a noir detective mystery. STEP 1: On the first line, write exactly this format: SETTING: [city], [decade], [weather] - filling in a real city anywhere outside the United States, a decade between 1920s-1960s, and a weather condition that is not rain. STEP 2: On a new line after that, write the actual 3-4 sentence atmospheric opening scene using that exact setting. Do not skip step 1. Do not pick a US city.";
    } else if (turn >= 7) {
        input = "The investigation reaches its climax. Based on everything that happened: \"" + history + "\", and the detective's final choice: \"" + userChoice + "\", write a dramatic, conclusive ending to this noir mystery. Resolve the case. Do NOT include CHOICES at the end - this is the final scene.";
    } else {
        input = `Story so far: "${history}". The detective just chose to: "${userChoice}". Continue the story based on this choice.`;
    }

    const result = await getChain().invoke({ input });

    if (turn >= 7) {
        return { story: result.trim(), choices: [] };
    }

    let cleanedResult = result;
    if (turn === 1) {
        cleanedResult = result.replace(/^SETTING:.*\n/i, "").trim();
    }

    return parseStoryResponse(cleanedResult);
}