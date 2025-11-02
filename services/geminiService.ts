import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Job } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const findJobs = async (resumeBase64: string, resumeMimeType: string, cities: string): Promise<Job[]> => {

  const resumePart = {
    inlineData: {
      data: resumeBase64,
      mimeType: resumeMimeType,
    },
  };

  const textPart = {
    text: `
      You are an expert career consultant and job search assistant. Your task is to find relevant job or internship opportunities based on the provided resume and preferred cities.
      Use your Google Search tool to find and list **actual, publicly listed** job or internship opportunities.
      
      **CRITICAL INSTRUCTIONS**: 
      1. Your entire response MUST be a single, valid JSON array of job objects.
      2. Do NOT include any text, titles, or markdown formatting (like \`\`\`json) before or after the JSON array.
      3. Each object in the array MUST have the following properties: "title", "company", "location", "description", and "url".
      4. The "url" property MUST be the direct source URL of the job posting you found online. Do not make up URLs.

      Analyze the resume to understand the candidate's skills, experience, and career goals. Find at least 5 to 10 relevant roles in the following cities.

      **Preferred Cities:**
      ---
      ${cities}
      ---
    `,
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [resumePart, textPart] },
        config: {
          tools: [{googleSearch: {}}],
        },
    });

    let textResponse = response.text.trim();
    
    // Clean up potential markdown formatting
    if (textResponse.startsWith('```json')) {
        textResponse = textResponse.substring(7);
        if (textResponse.endsWith('```')) {
            textResponse = textResponse.slice(0, -3);
        }
    }

    const parsedJobs = JSON.parse(textResponse);
    
    if (Array.isArray(parsedJobs)) {
        return parsedJobs; // The URL is now provided by the AI
    }
    return [];

  } catch (error) {
    console.error("Error fetching or parsing job data:", error);
    throw new Error("Failed to find jobs. The AI model may be experiencing a temporary issue or could not process the resume file. Please try again with a different file or a common format like PDF or DOCX.");
  }
};