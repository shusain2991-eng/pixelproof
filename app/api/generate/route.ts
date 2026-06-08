import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { review } = await req.json();

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert conversion copywriter and marketer. Analyze the provided customer review. Return a strictly formatted JSON object with these exact keys: 'pain_point' (a 3-5 word summary of the problem solved), 'copy_1' (short and punchy), 'copy_2' (story-driven), 'copy_3' (question-based hook), and 'visual_idea' (a 1-sentence description of a simple, aesthetic background or icon for the ad). Do not include markdown formatting like ```json, just raw JSON."
        },
        {
          role: "user",
          content: review
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0]?.message?.content || "{}";
    // Clean up any accidental markdown wrapping just in case
    const cleanContent = content.replace(/^```json\n?|\n?```$/g, '');
    const result = JSON.parse(cleanContent);
    
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Groq API Error:", error.message || error);
    return NextResponse.json({ error: "Failed to generate ad copy" }, { status: 500 });
  }
}