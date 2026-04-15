import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(req: NextRequest) {
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const { postText } = await req.json();

    if (!postText || typeof postText !== "string" || postText.trim() === "") {
      return NextResponse.json({ error: "投稿テキストが必要です" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            'あなたはSNS上の悩み投稿を分析する専門家です。投稿を分析し、必ず以下のJSON形式のみで回答してください。マークダウンや説明文は不要です。\n\n{\n  "category": "人間関係" | "仕事" | "健康" | "お金" | "恋愛" | "その他",\n  "severity": 1〜5の整数,\n  "summary": "悩みの要約（1文）",\n  "keywords": ["キーワード1", "キーワード2", ...（最大5個）],\n  "solutions": ["解決策1", "解決策2", "解決策3"],\n  "reply_draft": "返信文案（共感を示した上で解決策を提示、140字以内）"\n}',
        },
        {
          role: "user",
          content: `以下のX投稿を分析してください：\n\n${postText}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: "AI応答が空です" }, { status: 500 });
    }

    const analysis = JSON.parse(content);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Groq API error:", error);
    return NextResponse.json(
      { error: "分析中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
