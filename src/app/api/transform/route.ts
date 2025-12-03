import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

type AIMode = 'summarize' | 'rewrite' | 'explain' | 'convert_to_json';

const modePrompts: Record<AIMode, string> = {
  summarize: 'Summarize this clearly:',
  rewrite: 'Rewrite this more clearly and concisely:',
  explain: 'Explain this text in simple terms:',
  convert_to_json: 'Convert the following into clean JSON structure:',
};

export async function POST(request: NextRequest) {
  try {
    const { text, mode } = await request.json();

    if (!text || !mode) {
      return NextResponse.json(
        { error: 'Text and mode are required' },
        { status: 400 }
      );
    }

    if (!modePrompts[mode as AIMode]) {
      return NextResponse.json(
        { error: 'Invalid mode' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      const mockResult = `Mock result for "${mode}" mode.\n\nOriginal text length: ${text.length} characters.\n\nTo enable real AI transformations, add your OPENAI_API_KEY to .env.local`;
      return NextResponse.json({ result: mockResult });
    }

    const openai = new OpenAI({ apiKey });

    const prompt = `${modePrompts[mode as AIMode]}\n\n${text}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that transforms text according to user requests. Provide clear, accurate responses.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const result = completion.choices[0]?.message?.content || 'No response generated';

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Error transforming text:', error);
    return NextResponse.json(
      { error: 'Failed to transform text' },
      { status: 500 }
    );
  }
}
