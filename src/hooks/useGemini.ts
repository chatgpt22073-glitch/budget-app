import { useState, useCallback } from 'react';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message?: string };
}

export function useGemini(apiKey: string) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (message: string, financialContext: string): Promise<string> => {
      if (!apiKey) {
        throw new Error('API-ключ Gemini не установлен');
      }

      setIsLoading(true);
      setError(null);

      try {
        const systemPrompt = `Ты — финансовый AI-ассистент в приложении BudgetFlow. Отвечай на русском языке. Анализируй финансовые данные пользователя и давай конкретные, практичные советы по управлению бюджетом. Будь кратким и по делу. Используй эмодзи для наглядности. Вот текущие финансовые данные пользователя:\n\n${financialContext}`;

        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: systemPrompt }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: message }],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 4096,
            },
          }),
        });

        const data: GeminiResponse = await response.json();

        if (!response.ok) {
          throw new Error(data.error?.message || `Ошибка API: ${response.status}`);
        }

        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
          throw new Error('Пустой ответ от Gemini');
        }

        return text;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Неизвестная ошибка';
        setError(msg);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [apiKey]
  );

  return { sendMessage, isLoading, error };
}
