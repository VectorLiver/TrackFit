import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const base64Data = body.image.split(',')[1];

    // FIX: Using the active 2026 model! (1.5 models were retired)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = "Look at this food. Estimate the portion sizes and name the foods in a single, simple sentence (e.g. '1 cup of white rice and 150g of grilled chicken breast'). Do not include any other text, greetings, or formatting.";

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: "image/jpeg"
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const foodDescription = result.response.text();

    return NextResponse.json({ foodDescription });
  } catch (error: any) {
    console.error("🚨 REAL GEMINI ERROR:", error);
    return NextResponse.json({ error: error.message || 'Failed to analyze image' }, { status: 500 });
  }
}