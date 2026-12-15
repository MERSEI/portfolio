export type Category = "ai" | "bots" | "web" | "desktop" | "content";

type L10n = { ru: string; en: string };

/**
 * Горизонтальная столбчатая диаграмма для страницы кейса.
 * series[i] — серия (например «1 000 польз.» / «3 000 польз.» или «до» / «после»);
 * rows[j].values[i] — значение серии i в строке j. Одна шкала на весь график.
 * Только измеренные данные из текста кейса.
 */
export type CaseChart = {
  title: L10n;
  unit: L10n;
  /** emphasis: серия, которую выделяем акцентом; остальные — нейтральный фон для сравнения */
  series: { name: L10n; emphasis?: boolean }[];
  rows: { label: L10n; values: number[] }[];
  note?: L10n;
};

export type CaseMeta = {
  category: Category;
  featured?: boolean;
  /** Цифры берутся только из текста самого кейса, не придумываются отдельно. */
  metrics?: { value: string; ru: string; en: string }[];
  chart?: CaseChart;
};

/**
 * Порядок показа: сначала кейсы с измеренным результатом и живым клиентским контекстом,
 * затем инженерная глубина, затем остальное. Кейсы, которых нет в списке, идут в конце
 * в исходном порядке.
 */
export const PRIORITY: string[] = [
  // Главное: результат в цифрах, клиентские задачи, прод
  "map-mini-app",
  "sales-bot",
  "debrief",
  "leadradar",
  "pulse",
  "agent-farm",
  // Остальное: сначала измеримые результаты и живые версии
  "ton-testnet",
  "wallet-dashboard",
  "chronicles",
  "remote-jobs-hub",
  "ai-integrator",
  "personal-ai-ops",
  "ai-video-pipeline",
  "rafiq-x",
  "data-rooms",
  "streamwidget",
  "reporadar",
  "vibeide",
  "antitck",
  "tr-dev",
  "crypto-widget",
  "sporysh",
];

export function sortByPriority<T extends { slug: string }>(items: T[]): T[] {
  const rank = (slug: string) => {
    const i = PRIORITY.indexOf(slug);
    return i === -1 ? PRIORITY.length : i;
  };
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => rank(a.item.slug) - rank(b.item.slug) || a.i - b.i)
    .map(({ item }) => item);
}

export const categories: Category[] = ["ai", "bots", "web", "desktop", "content"];

export const caseMeta: Record<string, CaseMeta> = {
  "map-mini-app": {
    category: "bots",
    featured: true,
    metrics: [
      { value: "3 000", ru: "одновременных пользователей", en: "concurrent users" },
      { value: "0%", ru: "ошибок под нагрузкой", en: "errors under load" },
      { value: "0.48", ru: "vCPU на пике", en: "vCPU at peak" },
    ],
    chart: {
      title: { ru: "Задержка ответа под нагрузкой", en: "Response latency under load" },
      unit: { ru: "мс", en: "ms" },
      series: [
        { name: { ru: "1 000 одновременно", en: "1,000 concurrent" } },
        { name: { ru: "3 000 одновременно", en: "3,000 concurrent" }, emphasis: true },
      ],
      rows: [
        { label: { ru: "Медиана", en: "Median" }, values: [177, 182] },
        { label: { ru: "p95", en: "p95" }, values: [196, 275] },
        { label: { ru: "p99", en: "p99" }, values: [398, 536] },
      ],
      note: {
        ru: "k6, ступенчатая нагрузка, 0% ошибок в обоих прогонах. Около 175 мс в каждом ответе — сеть от генератора в Европе до сервера в США.",
        en: "k6, stepped load, 0% errors in both runs. About 175 ms of every response is network from the generator in Europe to a US server.",
      },
    },
  },
  "sales-bot": {
    category: "bots",
    featured: true,
    metrics: [
      { value: "~10 с", ru: "на ответ", en: "per reply" },
      { value: "0", ru: "выдуманных скидок", en: "invented discounts" },
      { value: "5", ru: "реплик в живом прогоне", en: "messages in the live run" },
    ],
  },
  "rafiq-x": { category: "content" },
  debrief: {
    category: "ai",
    featured: true,
    metrics: [
      { value: "15 мс", ru: "дрейф дорожек за 12 с", en: "track drift over 12 s" },
      { value: "9.9×", ru: "быстрее реального времени", en: "faster than realtime" },
      { value: "35", ru: "тестов", en: "tests" },
    ],
  },
  pulse: {
    category: "ai",
    featured: true,
    metrics: [
      { value: "6", ru: "реальных адресов в проверке", en: "real addresses exercised" },
      { value: "40", ru: "тестов", en: "tests" },
      { value: "3.11–3.13", ru: "Python в CI", en: "Python in CI" },
    ],
  },
  leadradar: {
    category: "ai",
    featured: true,
    metrics: [
      { value: "2", ru: "очереди BullMQ", en: "BullMQ queues" },
      { value: "24 ч", ru: "TTL кэша оценок", en: "score cache TTL" },
    ],
  },
  "agent-farm": {
    category: "ai",
    featured: true,
    metrics: [
      { value: "5", ru: "стадий раскатки", en: "rollout stages" },
      { value: "0", ru: "shell-инструментов у модели", en: "shell tools given to the model" },
    ],
  },
  chronicles: {
    category: "ai",
    metrics: [
      { value: "500", ru: "партий на заглушках", en: "stubbed runs" },
      { value: "≈$0.24", ru: "стоимость партии", en: "cost per run" },
      { value: "46", ru: "тестов", en: "tests" },
    ],
  },
  "remote-jobs-hub": {
    category: "bots",
    metrics: [
      { value: "6", ru: "сервисов", en: "services" },
      { value: "5 + 2", ru: "приложений и пакета", en: "apps and packages" },
    ],
  },
  streamwidget: { category: "ai" },
  reporadar: { category: "bots" },
  "personal-ai-ops": { category: "ai" },
  "ai-video-pipeline": { category: "content" },
  antitck: { category: "bots" },
  "tr-dev": { category: "bots" },
  vibeide: { category: "ai" },
  "crypto-widget": { category: "desktop" },
  "ton-testnet": {
    category: "web",
    metrics: [
      { value: "78 → 347", ru: "тестов", en: "tests" },
      { value: "25", ru: "исправлений в аудите", en: "audit fixes" },
    ],
    chart: {
      title: { ru: "Тестовое покрытие до и после аудита", en: "Test suite before and after the audit" },
      unit: { ru: "тестов", en: "tests" },
      series: [
        { name: { ru: "До", en: "Before" } },
        { name: { ru: "После", en: "After" }, emphasis: true },
      ],
      rows: [{ label: { ru: "Тесты", en: "Tests" }, values: [78, 347] }],
    },
  },
  "wallet-dashboard": {
    category: "web",
    metrics: [{ value: "0 → 175", ru: "тестов", en: "tests" }],
    chart: {
      title: { ru: "Тестовое покрытие до и после аудита", en: "Test suite before and after the audit" },
      unit: { ru: "тестов", en: "tests" },
      series: [
        { name: { ru: "До", en: "Before" } },
        { name: { ru: "После", en: "After" }, emphasis: true },
      ],
      rows: [{ label: { ru: "Тесты", en: "Tests" }, values: [0, 175] }],
    },
  },
  "data-rooms": { category: "web" },
  "ai-integrator": { category: "web" },
  sporysh: { category: "web" },
};

export function getMeta(slug: string): CaseMeta {
  return caseMeta[slug] ?? { category: "web" };
}
