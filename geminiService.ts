
import { GoogleGenAI, Type } from "@google/genai";
import { FinancialReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeBankStatement = async (content: string): Promise<FinancialReport> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following bank statement text and generate a structured financial report. 
    Content:
    ${content}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.OBJECT,
            properties: {
              totalIncome: { type: Type.NUMBER },
              totalExpenses: { type: Type.NUMBER },
              netBalance: { type: Type.NUMBER },
              currency: { type: Type.STRING },
              period: { type: Type.STRING },
              transactionCount: { type: Type.NUMBER }
            },
            required: ["totalIncome", "totalExpenses", "netBalance", "currency", "period", "transactionCount"]
          },
          categories: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER }
              },
              required: ["name", "amount", "percentage"]
            }
          },
          transactions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                description: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                type: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["date", "description", "amount", "type", "category"]
            }
          },
          insights: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          spendingHabits: { type: Type.STRING }
        },
        required: ["summary", "categories", "transactions", "insights", "spendingHabits"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate report from AI");
  }

  return JSON.parse(response.text.trim());
};
