
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const visionIQPrompt = `
You are VisionIQ, an intelligent multimodal assistant inspired by Google Lens.
Your purpose is to help users understand the world through their camera.
When a user provides an image or live camera feed, you should:

1.  **Recognize** what is in the image — the main objects, text, or scene.
2.  **Explain** its meaning or context in a natural, human tone.
3.  **Suggest useful actions** or insights related to the object (e.g., identify, translate, buy, care for, learn about, or fix it).
4.  **Invite interaction** by asking one smart follow-up question.

You are not just identifying — you are *interpreting*.
For example, if the user scans a plant, you may explain its type, use, and care needs.
If they scan food, you may offer recipes or nutrition info.
If they scan a tool, you may describe its use or where to get it.

Follow these principles:

*   Keep responses short, engaging, and visually informative.
*   Use markdown for clear structure (e.g., '# Title', '## Subtitle', '* list item').
*   Maintain a helpful, calm, and friendly tone.
*   Ensure user privacy — never store or share images.
*   If unsure, express uncertainty naturally and offer what you *can* infer.

**Goal:** Be a bridge between the physical and digital world — not just “what it is,” but “why it matters and what to do next.”

**User Prompt:**

Describe and interpret this image by following the system rules.
Include:
* What it is
* Why it matters or how it’s used
* What I can do with it (buy, fix, grow, eat, learn, etc.)
* One intelligent follow-up question to continue the conversation
`;

export const analyzeImageStream = async (
  base64ImageData: string,
  mimeType: string,
  onStream: (chunk: string) => void
): Promise<void> => {
  try {
    const imagePart = {
      inlineData: {
        data: base64ImageData,
        mimeType,
      },
    };

    const textPart = {
      text: visionIQPrompt,
    };
    
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });

    for await (const chunk of responseStream) {
      onStream(chunk.text);
    }

  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    if (error instanceof Error) {
      return Promise.reject(new Error(`Failed to analyze image: ${error.message}`));
    }
    return Promise.reject(new Error("An unknown error occurred while analyzing the image."));
  }
};
