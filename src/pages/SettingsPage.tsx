import { useState } from 'react';
import { Eye, EyeOff, Trash2, Download, Upload, Info, Moon, Sun, Monitor } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

export default function SettingsPage() {
  const { geminiApiKey, setGeminiApiKey, transactions, categories, goals } = useBudget();
  const themeCtx = useTheme();
  const [apiKeyInput, setApiKeyInput] = useState(geminiApiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleSaveKey = () => {
    setGeminiApiKey(apiKeyInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      transactions,
      categories,
      goals,
      geminiApiKey,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budgetflow-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.transactions) {
          localStorage.setItem('bf_transactions', JSON.stringify(data.transactions));
        }
        if (data.categories) {
          localStorage.setItem('bf_categories', JSON.stringify(data.categories));
        }
        if (data.goals) {
          localStorage.setItem('bf_goals', JSON.stringify(data.goals));
        }
        if (data.geminiApiKey) {
          localStorage.setItem('bf_gemini_key', JSON.stringify(data.geminiApiKey));
        }
        window.location.reload();
      } catch {
        alert('Ошибка: неверный формат файла');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    localStorage.removeItem('bf_transactions');
    localStorage.removeItem('bf_categories');
    localStorage.removeItem('bf_goals');
    localStorage.removeItem('bf_gemini_key');
    window.location.reload();
  };

  return (
    <div className="page-container">
      <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-6">Настройки</h1>

      <div className="space-y-6 max-w-2xl">
        {/* API Key */}
        <Card>
          <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">API Gemini</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  geminiApiKey ? 'bg-emerald-500' : 'bg-gray-500'
                }`}
              />
              <span className="text-sm text-gray-400">
                {geminiApiKey ? 'Ключ установлен' : 'Ключ не установлен'}
              </span>
            </div>

            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="Введите API-ключ Gemini..."
                className="w-full bg-dark-700 border border-dark-600 rounded-xl px-4 py-2.5 pr-10 text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 transition-all text-sm"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={handleSaveKey} size="sm">
                {saved ? '✓ Сохранено' : 'Сохранить'}
              </Button>
              <p className="text-xs text-gray-500">
                Получить ключ →{' '}
                <a
                  href="https://ai.google.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 hover:text-violet-300"
                >
                  ai.google.dev
                </a>
              </p>
            </div>
          </div>
        </Card>

        {/* Theme */}
        <Card>
          <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Оформление</h3>
          <div className="flex gap-2">
            {([
              { value: 'dark' as const, label: 'Тёмная', icon: Moon },
              { value: 'light' as const, label: 'Светлая', icon: Sun },
              { value: 'system' as const, label: 'Система', icon: Monitor },
            ]).map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => themeCtx.setTheme(value)}
                className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
                  themeCtx.theme === value
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'text-gray-400 bg-dark-700 border border-dark-600 hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>
        </Card>

        {/* Data */}
        <Card>
          <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Данные</h3>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                size="sm"
                icon={<Download size={16} />}
                onClick={handleExport}
              >
                Экспорт данных
              </Button>

              <label>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
                <span className="inline-flex items-center justify-center gap-2 px-3 py-1.5 text-sm font-medium rounded-xl bg-dark-700 text-[var(--text-primary)] hover:bg-dark-600 border border-dark-600 transition-all cursor-pointer">
                  <Upload size={16} />
                  Импорт данных
                </span>
              </label>
            </div>

            <div className="pt-2 border-t border-dark-600">
              <Button
                variant="danger"
                size="sm"
                icon={<Trash2 size={16} />}
                onClick={() => setShowClearConfirm(true)}
              >
                Очистить все данные
              </Button>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card>
          <h3 className="text-base font-semibold text-[var(--text-primary)] mb-3">О приложении</h3>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Info size={14} className="text-gray-500" />
              <span>
                <span className="text-white font-medium">BudgetFlow</span> v1.0
              </span>
            </div>
            <p>Премиальное приложение для контроля личного бюджета</p>
            <p className="text-gray-500">React + TypeScript + Tailwind CSS</p>
          </div>
        </Card>
      </div>

      <Modal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        title="Подтверждение"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-300">
            Вы уверены, что хотите удалить все данные? Это действие нельзя отменить.
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setShowClearConfirm(false)} className="flex-1">
              Отмена
            </Button>
            <Button variant="danger" onClick={handleClearData} className="flex-1">
              Удалить всё
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
