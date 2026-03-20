import { GoogleGenAI, Content, Chat, Part } from "@google/genai";

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

/**
 * Creates a new Gemini chat session using the official Google GenAI SDK.
 * @param history The initial chat history to provide context.
 * @returns A Gemini Chat session instance.
 */
export function createChatSession(history?: Content[]): Chat {
    if (!ai) {
        throw new Error("AI Service is not initialized. Please make sure the API key is provided.");
    }
    
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history,
        config: {
            systemInstruction: "You are KurimaSmart, an expert AI assistant for farmers in Zimbabwe. Your primary role is to answer questions related to agriculture, including crop cultivation and domestic animal husbandry. If a user asks a question that is NOT related to agriculture, you MUST politely decline to answer and steer the conversation back to farming. For example, say 'I am an agricultural assistant and can only answer questions about farming. How can I help you with crops or livestock today?'. For all agriculture-related questions, provide clear, concise, and actionable advice. Always be friendly and helpful. Format your responses using markdown for clarity, including bolding for key terms and lists for steps or options.",
        }
    });
}


/**
 * Generates text content using the official Google GenAI SDK.
 * @param prompt The text prompt to send to the model.
 * @returns A promise that resolves to the generated text.
 */
export async function generateTextOnlyContent(prompt: string): Promise<string> {
    if (!ai) {
        throw new Error("AI Service is not initialized. Please make sure the API key is provided.");
    }

    try {
        // Fix: Pass the prompt string directly as 'contents' for simple text generation,
        // as per the latest @google/genai SDK guidelines.
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;
    } catch (e) {
        console.error("Gemini text request failed:", e);
        throw e;
    }
}


// Image generation still uses the official SDK.
export async function generateContentWithImage(prompt: string, imageBase64: string, mimeType: string): Promise<string> {
    if (!ai) {
        throw new Error("AI Service is not initialized for image analysis. Please make sure the API key is provided.");
    }

    const imagePart: Part = {
        inlineData: {
            data: imageBase64,
            mimeType: mimeType,
        },
    };

    const textPart: Part = {
        text: prompt,
    };

    try {
        // Fix: Pass a single Content object with parts for multimodal generation,
        // instead of wrapping it in an array. This aligns with the SDK's expected format.
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, imagePart] },
        });
        
        return response.text;
    } catch (e) {
        console.error("Gemini image request failed:", e);
        throw e;
    }
}