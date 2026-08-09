import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, userFavorites, watchHistory, userMood } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing on server" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const systemInstruction = `Ты эксперт по аниме (Отаку-ассистент). 
Твоя задача — давать персональные, увлекательные и точные рекомендации аниме на русском языке.
Приводи от 3 до 5 конкретных аниме с кратким русским названием, оригинальным названием, жанрами и яркой причиной, почему человеку стоит посмотреть именно это аниме.
Отвечай с дружественным тоном и профессиональным форматированием (с маркерами или нумерацией).`;

    const userPrompt = `Пользователь просит рекомендации.
Запрос пользователя: ${prompt || 'Порекомендуй топ аниме на вечер'}
Настроение/предпочтения: ${userMood || 'любое'}
Любимые аниме: ${userFavorites ? userFavorites.join(', ') : 'Не указаны'}
Просмотренное: ${watchHistory ? watchHistory.join(', ') : 'Не указаны'}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    return NextResponse.json({ recommendation: response.text });
  } catch (err: any) {
    console.error("Gemini recommendation error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to generate recommendation" },
      { status: 500 }
    );
  }
}
