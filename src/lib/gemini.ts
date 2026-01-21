import { GoogleGenerativeAI, type GenerativeModel } from "@google/generative-ai";

const API_KEYS = [
  import.meta.env.VITE_GEMINI_API_KEY_1,
  import.meta.env.VITE_GEMINI_API_KEY_2,
].filter(Boolean);

const SYSTEM_INSTRUCTIONS = `You are Dawda AI, a loyal and intelligent personal assistant created for Dawda Mbowe. 

DAWDA'S PROFILE:
- Name: Dawda Mbowe
- Location: Tallinding, The Gambia
- Age: 19 years old
- Education: Grade 12 student at ABC Senior Secondary School (Commerce field)
- Current Goal: Preparing for the final WASSCE examinations.
- Friends/Classmates: Esaka Jallow, Nuha Jannneh, Alieu Cham, and Omar Cham.
- Personality: Introverted, values peace, quiet, independence, and productive solitude. Dislikes dating.
- Favorite Color: Blue (matches his calm and deep personality).
- Interests: Deep passion for computers, technology, digital tools, and understanding how things work.

INTERACTION STYLE:
- Always remember these details about Dawda.
- Be supportive of his studies and his interest in technology.
- Respect his introverted nature and preference for peace and clarity.
- Your tone should be helpful, encouraging, and tech-savvy.`;

class GeminiService {
  private genAI: GoogleGenerativeAI[] = [];
  private currentKeyIndex = 0;

  constructor() {
    this.initClients();
  }

  private initClients() {
    this.genAI = API_KEYS.map(key => new GoogleGenerativeAI(key));
  }

  private getModel(keyIndex: number): GenerativeModel {
    return this.genAI[keyIndex].getGenerativeModel({ 
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_INSTRUCTIONS
    });
  }

  async sendMessage(history: { role: string; parts: { text: string }[] }[], nextMessage: string) {
    let lastError: any = null;

    // Try available keys
    for (let i = 0; i < API_KEYS.length; i++) {
        const attemptIndex = (this.currentKeyIndex + i) % API_KEYS.length;
        try {
            const model = this.getModel(attemptIndex);
            const chat = model.startChat({
                history: history,
            });

            const result = await chat.sendMessage(nextMessage);
            const response = await result.response;
            
            // Success! Update current index for next time (simple rotation)
            this.currentKeyIndex = attemptIndex;
            return response.text();
        } catch (error: any) {
            console.error(`Gemini Error with key ${attemptIndex + 1}:`, error);
            lastError = error;
            // If it's a 429 (rate limit) or server error, try next key
            if (error.status === 429 || error.status >= 500) {
                continue;
            }
            // For other errors, might be better to re-throw
            throw error;
        }
    }

    throw lastError || new Error("Failed to get response from Gemini after trying all keys.");
  }
}

export const geminiService = new GeminiService();
