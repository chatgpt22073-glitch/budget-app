import { useState, useRef } from 'react';
import { Camera, Loader2, Check, X } from 'lucide-react';
import { useBudget } from '../../context/BudgetContext';
import Button from '../ui/Button';

interface ReceiptScannerProps {
  onResult: (data: { amount: number; description: string; categoryId?: string }) => void;
  onClose: () => void;
}

export default function ReceiptScanner({ onResult, onClose }: ReceiptScannerProps) {
  const { geminiApiKey, categories } = useBudget();
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ amount: number; description: string; store?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const base64 = (ev.target?.result as string).split(',')[1];
      setImage(ev.target?.result as string);
      await processImage(base64);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (base64: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const categoryNames = categories
        .filter((c) => c.type === 'expense')
        .map((c) => c.name)
        .join(', ');

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Проанализируй этот чек/квитанцию. Извлеки:
1. Итоговую сумму (число)
2. Краткое описание покупки (1-2 слова)
3. Название магазина (если видно)

Доступные категории расходов: ${categoryNames}

Ответь ТОЛЬКО в формате JSON:
{"amount": число, "description": "текст", "store": "название_магазина", "suggestedCategory": "название_категории"}`,
                  },
                  {
                    inlineData: {
                      mimeType: 'image/jpeg',
                      data: base64,
                    },
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.1, maxOutputTokens: 512 },
          }),
        }
      );

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

      const jsonMatch = text.match(/\{[\s\S]*?\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        const suggestedCat = categories.find(
          (c) => c.name.toLowerCase() === parsed.suggestedCategory?.toLowerCase()
        );
        setResult({
          amount: parsed.amount || 0,
          description: parsed.store
            ? `${parsed.store}: ${parsed.description || ''}`
            : parsed.description || 'Покупка',
          store: parsed.store,
        });

        if (parsed.amount) {
          onResult({
            amount: parsed.amount,
            description: parsed.store
              ? `${parsed.store}: ${parsed.description || ''}`
              : parsed.description || 'Покупка',
            categoryId: suggestedCat?.id,
          });
        }
      } else {
        setError('Не удалось распознать данные чека');
      }
    } catch {
      setError('Ошибка при обработке изображения');
    } finally {
      setIsLoading(false);
    }
  };

  if (!geminiApiKey) {
    return (
      <div className="text-center py-6">
        <p className="text-sm text-[var(--text-muted)]">
          Для сканирования чеков необходим API-ключ Gemini
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!image ? (
        <div className="flex flex-col items-center py-8">
          <div className="w-20 h-20 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
            <Camera size={32} className="text-violet-400" />
          </div>
          <p className="text-sm text-[var(--text-secondary)] mb-4">
            Сфотографируйте чек для автоматического распознавания
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleCapture}
            className="hidden"
          />
          <Button onClick={() => fileRef.current?.click()} icon={<Camera size={16} />}>
            Сканировать чек
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden max-h-48">
            <img src={image} alt="Чек" className="w-full object-cover" />
            {isLoading && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <Loader2 size={32} className="text-violet-400 animate-spin" />
              </div>
            )}
          </div>

          {result && (
            <div className="glass-card p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Check size={16} className="text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">Распознано</span>
              </div>
              <div className="text-sm text-[var(--text-primary)]">
                <p>Сумма: <span className="font-semibold">{result.amount} ₽</span></p>
                <p>Описание: {result.description}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="glass-card p-3 border-rose-500/20">
              <div className="flex items-center gap-2">
                <X size={16} className="text-rose-400" />
                <span className="text-sm text-rose-400">{error}</span>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={() => { setImage(null); setResult(null); setError(null); }}
              className="flex-1"
            >
              Переснять
            </Button>
            <Button variant="ghost" onClick={onClose} className="flex-1">
              Закрыть
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
