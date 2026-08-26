import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Settings } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { useGemini } from '../hooks/useGemini';
import { ChatMessage } from '../types';
import { formatCurrency } from '../utils/formatters';
import { getTopCategories } from '../utils/calculations';
import ChatWindow from '../components/assistant/ChatWindow';
import ChatInput from '../components/assistant/ChatInput';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function AssistantPage() {
  const navigate = useNavigate();
  const {
    transactions, categories, goals, geminiApiKey,
    getTotalIncome, getTotalExpenses, getBalance,
  } = useBudget();
  const { sendMessage, isLoading } = useGemini(geminiApiKey);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const buildFinancialContext = useCallback(() => {
    const balance = getBalance();
    const monthIncome = getTotalIncome('month');
    const monthExpenses = getTotalExpenses('month');
    const topCats = getTopCategories(transactions, categories, 5);

    const catSummary = topCats
      .map((c) => `  - ${c.category.name}: ${formatCurrency(c.total)} (${Math.round(c.percentage)}%)`)
      .join('\n');

    const activeGoals = goals
      .filter((g) => g.status === 'active')
      .map((g) => `  - ${g.name}: ${formatCurrency(g.currentAmount)} из ${formatCurrency(g.targetAmount)} (${Math.round((g.currentAmount / g.targetAmount) * 100)}%)`)
      .join('\n');

    const recentTxs = [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10)
      .map((tx) => {
        const cat = categories.find((c) => c.id === tx.categoryId);
        return `  - ${tx.type === 'income' ? '+' : '-'}${formatCurrency(tx.amount)} | ${cat?.name || 'Без категории'} | ${tx.description}`;
      })
      .join('\n');

    return `Баланс: ${formatCurrency(balance)}
Доходы за месяц: ${formatCurrency(monthIncome)}
Расходы за месяц: ${formatCurrency(monthExpenses)}

Топ категории расходов:
${catSummary || '  Нет данных'}

Активные цели:
${activeGoals || '  Нет целей'}

Последние 10 транзакций:
${recentTxs || '  Нет транзакций'}`;
  }, [transactions, categories, goals, getTotalIncome, getTotalExpenses, getBalance]);

  const handleSend = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: text,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);

      try {
        const context = buildFinancialContext();
        const response = await sendMessage(text, context);
        const assistantMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response,
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        const errorMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `❌ Ошибка: ${err instanceof Error ? err.message : 'Не удалось получить ответ'}`,
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      }
    },
    [buildFinancialContext, sendMessage]
  );

  if (!geminiApiKey) {
    return (
      <div className="page-container">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles size={24} className="text-violet-400" />
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
            AI Ассистент
          </h1>
        </div>
        <Card className="max-w-md mx-auto text-center">
          <div className="py-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center mx-auto">
              <Settings size={28} className="text-violet-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Требуется API-ключ</h3>
              <p className="text-sm text-gray-400 mb-4">
                Для работы AI-ассистента необходим API-ключ Google Gemini.
                Получить его можно бесплатно на ai.google.dev
              </p>
              <Button onClick={() => navigate('/settings')}>
                Перейти в настройки
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] lg:h-screen">
      <div className="px-4 md:px-6 lg:px-8 py-4 border-b border-dark-600">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-violet-400" />
          <h1 className="text-lg font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
            AI Ассистент
          </h1>
        </div>
      </div>
      <ChatWindow messages={messages} isLoading={isLoading} onSuggest={handleSend} />
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
