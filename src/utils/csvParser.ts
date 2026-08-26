import { Transaction, Category } from '../types';

interface ParsedRow {
  date: string;
  amount: number;
  description: string;
  type: 'income' | 'expense';
}

type BankFormat = 'sber' | 'tinkoff' | 'universal';

function detectFormat(headers: string[]): BankFormat {
  const h = headers.map((s) => s.toLowerCase().trim());
  if (h.some((s) => s.includes('номер карты') || s.includes('авторизации'))) return 'sber';
  if (h.some((s) => s.includes('статус') && h.some((x) => x.includes('категория')))) return 'tinkoff';
  return 'universal';
}

function parseSber(rows: string[][]): ParsedRow[] {
  return rows.map((cols) => {
    const amount = parseFloat((cols[3] || '0').replace(/[^\d.-]/g, ''));
    return {
      date: parseDate(cols[0]),
      amount: Math.abs(amount),
      description: cols[5] || cols[4] || 'Операция',
      type: amount < 0 ? 'expense' as const : 'income' as const,
    };
  }).filter((r) => r.amount > 0);
}

function parseTinkoff(rows: string[][]): ParsedRow[] {
  return rows.map((cols) => {
    const amount = parseFloat((cols[4] || '0').replace(/[^\d.-]/g, ''));
    return {
      date: parseDate(cols[0]),
      amount: Math.abs(amount),
      description: cols[11] || cols[5] || 'Операция',
      type: amount < 0 ? 'expense' as const : 'income' as const,
    };
  }).filter((r) => r.amount > 0);
}

function parseUniversal(rows: string[][], headers: string[]): ParsedRow[] {
  const h = headers.map((s) => s.toLowerCase().trim());
  const dateIdx = h.findIndex((s) => s.includes('дата') || s.includes('date'));
  const amountIdx = h.findIndex((s) => s.includes('сумма') || s.includes('amount'));
  const descIdx = h.findIndex((s) => s.includes('описание') || s.includes('description') || s.includes('наименование'));

  return rows.map((cols) => {
    const raw = cols[amountIdx >= 0 ? amountIdx : 1] || '0';
    const amount = parseFloat(raw.replace(/[^\d.-]/g, ''));
    return {
      date: parseDate(cols[dateIdx >= 0 ? dateIdx : 0] || ''),
      amount: Math.abs(amount),
      description: cols[descIdx >= 0 ? descIdx : 2] || 'Операция',
      type: amount < 0 || raw.includes('-') ? 'expense' as const : 'income' as const,
    };
  }).filter((r) => r.amount > 0);
}

function parseDate(s: string): string {
  if (!s) return new Date().toISOString();
  const cleaned = s.trim().replace(/["']/g, '');

  // DD.MM.YYYY or DD/MM/YYYY
  const dmyMatch = cleaned.match(/(\d{2})[./](\d{2})[./](\d{4})/);
  if (dmyMatch) {
    return new Date(+dmyMatch[3], +dmyMatch[2] - 1, +dmyMatch[1]).toISOString();
  }

  // YYYY-MM-DD
  const isoMatch = cleaned.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return new Date(cleaned).toISOString();
  }

  try {
    return new Date(cleaned).toISOString();
  } catch {
    return new Date().toISOString();
  }
}

function splitCSV(line: string, sep: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (const char of line) {
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === sep && !inQuotes) {
      result.push(current.trim().replace(/^"|"$/g, ''));
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim().replace(/^"|"$/g, ''));
  return result;
}

export function parseCSV(content: string): ParsedRow[] {
  const sep = content.includes(';') ? ';' : ',';
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const headers = splitCSV(lines[0], sep);
  const format = detectFormat(headers);
  const rows = lines.slice(1).map((line) => splitCSV(line, sep));

  switch (format) {
    case 'sber': return parseSber(rows);
    case 'tinkoff': return parseTinkoff(rows);
    default: return parseUniversal(rows, headers);
  }
}

export function convertToTransactions(
  parsed: ParsedRow[],
  defaultCategoryId: string
): Omit<Transaction, 'id' | 'createdAt'>[] {
  return parsed.map((row) => ({
    type: row.type,
    amount: row.amount,
    categoryId: defaultCategoryId,
    description: row.description,
    date: row.date,
  }));
}

export function suggestCategory(
  description: string,
  categories: Category[]
): string | undefined {
  const desc = description.toLowerCase();
  const keywords: Record<string, string[]> = {
    'Еда': ['продукты', 'магазин', 'супермаркет', 'пятёрочка', 'пятерочка', 'перекрёсток', 'лента', 'магнит', 'ашан', 'metro', 'spar'],
    'Транспорт': ['яндекс.такси', 'uber', 'метро', 'бензин', 'азс', 'parking', 'парковка', 'каршеринг'],
    'Развлечения': ['кино', 'театр', 'netflix', 'spotify', 'youtube', 'steam', 'playstation', 'кафе', 'бар', 'ресторан'],
    'Жильё': ['аренда', 'квартира', 'жкх', 'свет', 'газ', 'вода', 'интернет'],
    'Одежда': ['zara', 'h&m', 'одежда', 'обувь', 'lamoda', 'wildberries', 'ozon'],
    'Здоровье': ['аптека', 'клиника', 'врач', 'стоматолог', 'анализы', 'медицина'],
    'Подписки': ['подписка', 'subscription', 'premium', 'plus', 'плюс'],
    'Образование': ['курс', 'обучение', 'книга', 'школа', 'university'],
  };

  for (const [catName, words] of Object.entries(keywords)) {
    if (words.some((w) => desc.includes(w))) {
      const match = categories.find((c) => c.name.toLowerCase().includes(catName.toLowerCase()));
      if (match) return match.id;
    }
  }

  return undefined;
}
