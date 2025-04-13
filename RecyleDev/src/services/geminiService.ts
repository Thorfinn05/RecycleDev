
// Gemini AI API service
import { useToast } from '@/hooks/use-toast';

// Use the provided API key directly
const API_KEY = "AIzaSyD2Nlk9UQp_YYbKuFw9aVYnrSh2gEIQ3fI";

export interface GeminiResponse {
  plasticType: string;
  recyclable: boolean;
  reuse: string;
  impact: string;
  confidence: number;
}

export const identifyPlastic = async (imageBase64: string): Promise<GeminiResponse> => {
  try {
    // Remove the data:image/jpeg;base64, part if present
    const base64Data = imageBase64.includes('base64,') 
      ? imageBase64.split('base64,')[1] 
      : imageBase64;

    // Using Gemini-1.5-flash for better performance and accuracy
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Analyze this image and identify the type of plastic. Return a JSON object with the following properties: plasticType (one of: PET, HDPE, PVC, LDPE, PP, PS, Other), recyclable (boolean), reuse (string with reuse ideas), impact (string describing environmental impact), and confidence (number between 0 and 1). Only return the JSON object, no other text."
              },
              {
                inline_data: {
                  mime_type: "image/jpeg",
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.2,  // Lower temperature for more accurate responses
          topK: 32,
          topP: 1,
          maxOutputTokens: 4096,
        }
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error calling Gemini API");
    }

    // Parse the response text to get the JSON object
    const resultText = data.candidates[0].content.parts[0].text;
    const jsonStartIndex = resultText.indexOf('{');
    const jsonEndIndex = resultText.lastIndexOf('}') + 1;
    const jsonStr = resultText.substring(jsonStartIndex, jsonEndIndex);
    
    const result = JSON.parse(jsonStr) as GeminiResponse;
    
    return {
      plasticType: result.plasticType || "Other",
      recyclable: result.recyclable || false,
      reuse: result.reuse || "No reuse ideas available",
      impact: result.impact || "No impact information available",
      confidence: result.confidence || 0.5
    };
  } catch (error) {
    console.error("Error identifying plastic:", error);
    throw error;
  }
};