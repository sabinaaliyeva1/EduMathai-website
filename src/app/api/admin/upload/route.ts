import { NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { supabase } from '@/lib/supabase';
// Примечание: В реальной среде здесь будет импорт pdf-parse

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'Файл не найден' }, { status: 400 });
    }

    // 1. Имитация извлечения текста (в проде используем pdf-parse)
    const rawText = "Пример текста из книги по математике: Тема Натуральные числа. Задача: 2+2=?.";

    // 2. Отправка в OpenAI для структурирования
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Ты — эксперт по образованию. Преобразуй текст учебника в JSON формат: { topics: [{ title: '', subtopics: [{ title: '', questions: [{ text: '', options: [], answer: 0, explanation: '' }] }] }] }"
        },
        { role: "user", content: rawText }
      ],
      response_format: { type: "json_object" }
    });

    const structuredData = JSON.parse(response.choices[0].message.content || '{}');

    // 3. Сохранение в Supabase (Упрощенно)
    // Здесь мы бы делали циклы по topics и questions
    
    return NextResponse.json({ success: true, data: structuredData });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
