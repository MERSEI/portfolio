export type CaseLocaleCopy = {
  tagline: string;
  problem: string;
  system: string;
  role: string;
  outcome: string;
};

export type Case = {
  slug: string;
  title: string;
  isPrivateScope: boolean;
  stack: string[];
  links: { live?: string; repo?: string };
  ru: CaseLocaleCopy;
  en: CaseLocaleCopy;
};

export const cases: Case[] = [
  {
    slug: "map-mini-app",
    title: "Map Directory Mini App",
    isPrivateScope: true,
    stack: ["Node.js", "Telegram Mini Apps", "Telegram Bot API", "Geo API (bbox)", "k6", "Railway"],
    links: {},
    ru: {
      tagline: "Каталог на карте внутри Telegram, проверенный нагрузкой до 3 000 человек одновременно",
      problem:
        "Клиенту нужен справочник объектов на карте прямо в Telegram: каталог с фильтрами, карточки, платное размещение с модерацией и напоминаниями о продлении. Цель — аудитория порядка 100 000 пользователей, и на вопрос «выдержит ли» нужен был ответ цифрами, а не обещанием.",
      system:
        "Один Node-процесс отдаёт Mini App, API и вебхук бота. Пользователь авторизуется подписанным Telegram initData, без отдельной регистрации. Карта запрашивает только объекты в видимой области (bbox), выдача кэшируется на 30 секунд. Напоминания о продлении идут через очередь с лимитом 25 сообщений в секунду, ниже лимита Telegram примерно в 30 в секунду. Нагрузочный сценарий k6 повторяет живого пользователя: открыть приложение с настоящей авторизацией, трижды сдвинуть карту, открыть карточку, полистать каталог с паузами 1–7 секунд. Нагрузка растёт ступенями.",
      role: "Соло: исследование, архитектура, MVP, нагрузочное тестирование и отчёт для клиента.",
      outcome:
        "На демо-стенде из одного экземпляра 1 000 и 3 000 одновременных пользователей прошли с 0% ошибок: p95 196 и 275 мс, из которых около 175 мс занимает сеть до сервера в США. Сервер при этом загружен не больше чем на 0,48 vCPU и 119 МБ памяти. Ограничения теста записаны в отчёте: данные в памяти (87 объектов), нагрузку давал один генератор. Перед продом прогон повторяется с Postgres/PostGIS и реальным объёмом данных.",
    },
    en: {
      tagline: "A map directory inside Telegram, load-tested to 3,000 concurrent users",
      problem:
        "The client wanted a map-based directory right inside Telegram: a filterable catalogue, listing cards, paid placement with moderation and renewal reminders. The target is an audience of around 100,000, and \"will it hold\" needed an answer in numbers, not a promise.",
      system:
        "A single Node process serves the Mini App, the API and the bot webhook. Users authenticate with signed Telegram initData, no separate sign-up. The map asks only for objects in the visible area (bbox), and responses are cached for 30 seconds. Renewal reminders go through a queue capped at 25 messages per second, below Telegram's limit of roughly 30. The k6 scenario mimics a real user: open the app with genuine auth, pan the map three times, open a card, browse the catalogue, with 1–7 second pauses. Load ramps up in steps.",
      role: "Solo: research, architecture, MVP, load testing and the client report.",
      outcome:
        "On a single-instance demo stack, 1,000 and 3,000 concurrent users ran with 0% errors: p95 of 196 and 275 ms, about 175 ms of which is network to a US server. Peak server load stayed at 0.48 vCPU and 119 MB of memory. The report states the limits: in-memory data (87 objects) and a single load generator. Before production the run is repeated with Postgres/PostGIS and real data volume.",
    },
  },
  {
    slug: "sales-bot",
    title: "AI Sales Consultant",
    isPrivateScope: true,
    stack: ["Claude API", "Telegram Bot API", "CRM pipeline", "Railway"],
    links: {},
    ru: {
      tagline: "AI-продавец модульных домов, который считает по базе и не выдумывает скидки",
      problem:
        "Производителю модульных домов нужен консультант, который отвечает в мессенджере сразу, а не когда освободится менеджер. Главный риск AI-продавца в том, что ради сделки он пообещает несуществующую скидку или посчитает цену «на глаз».",
      system:
        "Ответы генерирует Claude, но цены, опции, доставка и условия берутся только из базы знаний компании. Бот выясняет потребность, подбирает модели, считает итог по позициям и называет «от»-цены отдельно, как они заданы. На возражения отвечает составом цены и предложением шоурума, не уступая. Всё, чего нет в базе (нестандартная скидка, спорный случай), передаётся менеджеру с пометкой «нужен менеджер». Диалог помнит сказанное и не переспрашивает. Карточка клиента ведётся по стадиям CRM вплоть до записи на выезд, страница лидов закрыта токеном.",
      role: "Соло: логика диалога, база знаний, CRM-стадии, деплой и живой прогон.",
      outcome:
        "Работает на Railway и подключён к Telegram. В живом прогоне из пяти реплик бот подобрал две модели под запрос, посчитал итог, сходящийся до доллара, выдержал возражение «у конкурента на 30% дешевле», на просьбу о скидке 15% честно передал вопрос менеджеру и предложил рассрочку из базы, а затем записал клиента на выезд со стадией booked в CRM. Ответ занимает около 10 секунд. Найденный недочёт (возражение дважды записалось в карточку) учтён в доработках.",
    },
    en: {
      tagline: "An AI sales rep for modular homes that prices from the catalogue and never invents discounts",
      problem:
        "A modular-home maker needed a consultant that replies in the messenger right away, not when a manager is free. The main risk of an AI salesperson is that, to close a deal, it promises a discount that doesn't exist or prices things by guesswork.",
      system:
        "Claude writes the replies, but prices, options, delivery and terms come only from the company's knowledge base. The bot finds out what the client needs, suggests models, totals the line items and quotes \"from\" prices separately, exactly as defined. It answers objections with what the price includes and a showroom offer, without caving. Anything not in the base (a non-standard discount, an edge case) goes to a manager flagged \"manager needed\". The dialog remembers what was said and doesn't re-ask. The client card moves through CRM stages up to a booked site visit; the leads page is token-protected.",
      role: "Solo: dialog logic, knowledge base, CRM stages, deployment and the live run.",
      outcome:
        "Running on Railway and connected to Telegram. In a five-message live run the bot matched two models to the request, produced a total that checks out to the dollar, held its ground on \"a competitor is 30% cheaper\", answered a request for 15% off by handing it to a manager and offering the 0% instalment plan from the base, then booked a site visit with the booked stage in CRM. Each reply takes about 10 seconds. The one flaw found (an objection logged twice on the card) is queued for the next iteration.",
    },
  },
  {
    slug: "rafiq-x",
    title: "Rafiq: X channel",
    isPrivateScope: true,
    stack: ["X API v2", "OAuth 2.0 + PKCE", "SQLite", "Chunked media upload"],
    links: {},
    ru: {
      tagline: "Канал X для системы автопубликаций, где каждый вызов API стоит денег",
      problem:
        "Системе публикаций нужен был ещё один канал — X. У X API оплата за использование, ротация refresh-токенов и отдельная загрузка медиа, поэтому наивная интеграция либо разлогинивается через день, либо тихо тратит бюджет.",
      system:
        "Адаптер X API v2 публикует текст, фото и видео (видео загружается частями), читает статистику постов и упоминания и отвечает в треде. Владелец подключает аккаунт один раз через OAuth 2.0 + PKCE кнопкой «Подключить X». Токены хранятся в SQLite, потому что refresh-токен меняется при каждом обновлении и в переменных окружения устареет. Callback вынесен из /api: cookie панели с SameSite=Strict не переживает редирект с x.com. Защита от лишних трат: ссылки заблокированы флагом, планировщик пишет посты для X без URL, а упоминания опрашиваются по since_id на собственном интервале.",
      role: "Соло: адаптер, OAuth-поток, хранение токенов, ограничители расходов.",
      outcome:
        "Интеграция влита в main репозитория проекта. Проверка на живом X API (приложение в консоли X, тестовый пост с видео) ещё впереди, поэтому результат здесь описан как реализованный, а не как проверенный в бою.",
    },
    en: {
      tagline: "An X channel for an autoposting system where every API call costs money",
      problem:
        "The publishing system needed one more channel: X. The X API is pay-per-use, rotates refresh tokens and has its own media upload flow, so a naive integration either logs itself out within a day or quietly burns the budget.",
      system:
        "An X API v2 adapter posts text, photos and video (uploaded in chunks), reads post stats and mentions, and replies in the thread. The owner connects once via OAuth 2.0 + PKCE with a \"Connect X\" button. Tokens live in SQLite because the refresh token rotates on every refresh and would go stale in an env var. The callback sits outside /api: the panel's SameSite=Strict cookie doesn't survive the redirect from x.com. Spend guards: links are blocked behind a flag, the planner writes X posts without URLs, and mentions are polled with since_id on their own interval.",
      role: "Solo: adapter, OAuth flow, token storage, spend guards.",
      outcome:
        "Merged into the project's main branch. The live check against the X API (an app in the X console, a test post with video) is still ahead, so this is described as built, not as battle-tested.",
    },
  },
  {
    slug: "debrief",
    title: "Debrief",
    isPrivateScope: true,
    stack: [
      "Python 3.11+",
      "PyAudioWPatch (WASAPI loopback)",
      "faster-whisper",
      "Anthropic structured outputs",
      "Pydantic",
      "httpx",
      "pytest",
    ],
    links: {},
    ru: {
      tagline: "Протокол созвона из двух дорожек вместо диаризации",
      problem:
        "Стандартный путь — записать созвон одним смешанным потоком и потом разделить голоса диаризацией. Это вероятностный шаг, и ошибается он ровно там, где дороже всего: на перебиваниях и коротких репликах, из которых и состоят договорённости.",
      system:
        "Микрофон и системный вывод пишутся двумя независимыми потоками WASAPI в два файла с общим нулём времени, поэтому спикер известен по источнику дорожки, а не по похожести голоса. Взамен появляется акустическое эхо: при звуке в колонках фраза собеседника попадает в обе дорожки. Эхо-фильтр требует одновременно перекрытия по времени и текстуальной похожести — перекрытие без похожести это обычное перебивание, и терять его нельзя. Распознавание локальное, поэтому запись не покидает машину и час разговора стоит ноль. Протокол собирается через structured outputs с валидацией схемы на стороне API, а не парсингом markdown из ответа.",
      role: "Соло-разработка: архитектура захвата, ядро слияния дорожек, схема разбора.",
      outcome:
        "Прогон на живом железе вскрыл то, чего не показали тесты. WASAPI loopback молчит буквально: пока через устройство вывода ничего не играет, поток не отдаёт буферов вообще, и дорожка собеседника получалась длиной в один WAV-заголовок — реплика с третьей минуты легла бы в позицию 0, и общая ось времени существовала только на бумаге. Пропуски теперь добиваются тишиной по монотонным часам: на живой записи дорожки расходятся на 15 мс за 12 секунд. Там же выяснилось, что дефолтный выбор устройства падал из коробки — видеокарта видна через драйвер, а считает через cuBLAS, который ставится отдельно, причём конструктор модели проходит молча и падает первое вычисление. Устройства перебираются по плану с прогревом на секунде тишины. 35 тестов, 9.9× реального времени на 12 ядрах; сбой разбора больше не уносит с собой запись.",
    },
    en: {
      tagline: "Meeting minutes from two tracks instead of diarization",
      problem:
        "The standard approach records a call as one mixed stream and then splits the voices by diarization. That step is probabilistic, and it fails exactly where the cost is highest — on interruptions and short replies, which is what commitments are made of.",
      system:
        "The microphone and the system output are captured as two independent WASAPI streams into two files sharing one time origin, so the speaker follows from the track, not from voice similarity. The tradeoff is acoustic echo: with sound on speakers, the other party's words land on both tracks. The echo filter demands time overlap and textual similarity at once — overlap without similarity is an ordinary interruption, and losing it is not acceptable. Transcription runs locally, so recordings never leave the machine and an hour of talk costs nothing. The minutes are produced through structured outputs validated against a schema API-side, not by parsing markdown out of the reply.",
      role: "Solo build: capture architecture, track-merging core, extraction schema.",
      outcome:
        "Running it on real hardware exposed what the tests could not. WASAPI loopback goes silent literally: while nothing plays through the output device the stream yields no buffers at all, so the other party's track came out as a lone WAV header — a line spoken in the third minute would have landed at position 0, and the shared time axis existed only on paper. Gaps are now padded with silence against a monotonic clock: on a live recording the tracks drift 15 ms over 12 seconds. The same run showed the default device choice crashing out of the box — the GPU is visible through the driver but computes through cuBLAS, which installs separately, and the model constructor passes silently while the first computation fails. Devices are now tried in order, each warmed up on a second of silence. 35 tests, 9.9× realtime on 12 cores; a failed analysis no longer takes the recording down with it.",
    },
  },
  {
    slug: "pulse",
    title: "Pulse",
    isPrivateScope: true,
    stack: [
      "Python 3.11+ (asyncio)",
      "aiogram 3",
      "httpx",
      "Railway GraphQL API",
      "Vercel REST API",
      "SQLite",
      "Anthropic structured outputs",
      "Docker",
      "Railway",
    ],
    links: {},
    ru: {
      tagline: "Watchdog для десятка сервисов, который не превращается в шум",
      problem:
        "Дёргать URL раз в минуту и писать в Telegram на каждый пятисотый — час работы. Через день такой бот превращается в поток, который перестают читать, и тогда он хуже, чем ничего: создаёт ощущение контроля, которого нет.",
      system:
        "Пробы по HTTP, Railway GraphQL и Vercel REST — обвязка; ядро это политика алертинга. Инцидент подтверждается N подряд отказами, поэтому одиночный таймаут сети никого не будит. Пока инцидент открыт, повтор не шлётся — только редкое напоминание по cooldown. Отдельный статус «не знаю» разводит падение сервиса и неспособность пробы это выяснить: протухший токен не выглядит как отказ и не закрывает открытый инцидент. Состояние живёт в SQLite, иначе перезапуск контейнера рассылал бы алерты по уже известным падениям заново. При подтверждённом падении тянется хвост логов деплоя и модель называет причину по схеме — причина, строка-основание, действие, уверенность.",
      role: "Соло-разработка: архитектура, политика алертинга, интеграции с провайдерами.",
      outcome:
        "Политика проверена не на моках, а на шести реальных адресах: первый отказ проходит молча, второй открывает инцидент, третий давится дедупом, восстановление инцидент закрывает — живые сервисы всё это время молчат, как и должны. Отдельно вскрылся барьер в порядке действий: разовый прогон требовал Telegram-токен, то есть проверить «вижу ли я вообще свои сервисы» нельзя было, не заведя сначала бота. Теперь он работает без единого токена. 40 тестов, CI на Python 3.11–3.13. Падение триажа не роняет алерт — сообщение о том, что сервис лежит, важнее объяснения почему; перезапуск деплоя из чата требует отдельного подтверждения.",
    },
    en: {
      tagline: "A watchdog over a dozen services that doesn't become noise",
      problem:
        "Polling a URL every minute and pinging Telegram on every 500 is an hour of work. A day later that bot is a stream nobody reads, which is worse than nothing: it creates a sense of control that isn't there.",
      system:
        "The HTTP, Railway GraphQL and Vercel REST probes are plumbing; the core is the alerting policy. An incident is confirmed only after N consecutive failures, so a single network timeout wakes no one. While an incident is open no repeat is sent — only a rare reminder on a cooldown. A separate \"unknown\" health separates a service being down from the probe being unable to tell: an expired token neither looks like an outage nor closes an open incident. State lives in SQLite, otherwise a container restart would re-announce failures already reported. On a confirmed outage the deployment's log tail is pulled and the model names the cause against a schema — cause, the line it rests on, first action, confidence.",
      role: "Solo build: architecture, alerting policy, provider integrations.",
      outcome:
        "The policy was exercised against six real addresses rather than mocks: the first failure passes in silence, the second opens an incident, the third is swallowed by deduplication, and recovery closes it — while the live services stay quiet throughout, as they should. A separate barrier surfaced in the order of operations: a one-off run demanded a Telegram token, so \"can I even see my services\" could not be answered without first creating a bot. It now runs with no token at all. 40 tests, CI on Python 3.11–3.13. A failing triage never drops the alert — knowing the service is down matters more than knowing why; restarting a deployment from chat takes a separate confirmation.",
    },
  },
  {
    slug: "remote-jobs-hub",
    title: "Remote Jobs Hub",
    isPrivateScope: false,
    stack: [
      "Python",
      "FastAPI",
      "Telethon (MTProto)",
      "ARQ",
      "PostgreSQL + pgvector",
      "Alembic",
      "aiogram 3",
      "Next.js",
      "Docker Compose",
    ],
    links: {
      repo: "https://github.com/MERSEI/remote-jobs-hub",
    },
    ru: {
      tagline: "Агрегатор удалённых вакансий из Telegram",
      problem:
        "Вакансии и заказы живут в десятках Telegram-каналов вперемешку с шумом, дублями и перепостами одного и того же оффера в пяти местах. Читать это вручную — час в день ради двух релевантных строк.",
      system:
        "Шесть сервисов в одном compose: MTProto-коллектор на Telethon читает только whitelisted-источники, rule-based префильтр отсекает очевидный шум до LLM, экстрактор на Anthropic structured outputs раскладывает пост в нормализованные поля (зарплата, формат, стек), дедупликация работает в два слоя — точная и семантическая через pgvector. Каталог отдаётся пользователю как Telegram Mini App, модерация источников — в отдельной админке. Авторизация Mini App проверяется по HMAC-SHA256 от initData на бэкенде: фронт никогда не передаёт telegram_id напрямую.",
      role: "Соло-разработка: архитектура, все шесть сервисов, схема данных, CI.",
      outcome:
        "Монорепо из 5 приложений и 2 общих пакетов, тесты гоняются на sqlite без поднятого Postgres, Alembic-миграция проверяется вживую в CI. Экстрактор по контракту не выдумывает факты — неизвестные поля остаются null (extra=\"forbid\" в Pydantic-схеме).",
    },
    en: {
      tagline: "Remote-job aggregator over Telegram",
      problem:
        "Jobs and contract offers live across dozens of Telegram channels, mixed with noise, duplicates, and the same posting reflected in five places. Reading that by hand costs an hour a day for two relevant lines.",
      system:
        "Six services in one compose file: a Telethon MTProto collector reads whitelisted sources only, a rule-based prefilter drops obvious noise before any LLM call, an extractor built on Anthropic structured outputs normalizes each post into fields (salary, work format, stack), and deduplication runs in two layers — exact and semantic via pgvector. The catalogue ships to users as a Telegram Mini App; source moderation lives in a separate admin panel. Mini App auth is verified server-side by HMAC-SHA256 over initData — the frontend never passes a trusted telegram_id.",
      role: "Solo build: architecture, all six services, data model, CI.",
      outcome:
        "A monorepo of 5 apps and 2 shared packages; tests run on sqlite with no Postgres required, while the Alembic migration is exercised for real in CI. The extractor is contractually barred from inventing facts — unknown fields stay null (extra=\"forbid\" on the Pydantic schema).",
    },
  },
  {
    slug: "leadradar",
    title: "LeadRadar",
    isPrivateScope: false,
    stack: [
      "TypeScript (strict, ESM)",
      "BullMQ + Redis",
      "Playwright",
      "Google Gemini",
      "grammY",
      "pino",
      "zod",
      "Railway",
    ],
    links: {
      repo: "https://github.com/MERSEI/LeadRadar",
    },
    ru: {
      tagline: "Пайплайн лидов из Threads, который переживает падение",
      problem:
        "Скрапинг и скоринг ломаются по-разному: краш страницы Playwright не должен терять уже собранные посты, а разовый 429 от Gemini не должен убивать весь прогон. Наивный цикл теряет и то и другое.",
      system:
        "Две очереди BullMQ на Redis между стадиями. Скрапер (headless Chromium) держит низкую конкурентность — он упирается в браузер и I/O; скорер идёт с высокой — он в основном ждёт API. Каждая стадия ретраится независимо, с экспоненциальным backoff, и переживает рестарт процесса, потому что состояние в Redis, а не в памяти. Оценки кэшируются по sha256(текста поста) с TTL 24 часа: один и тот же пост, всплывший под несколькими ключевыми словами, стоит одного GET, а не второго платного вызова Gemini. Ниша не в коде — она в JSON-конфиге по пути из env, так что смена вертикали или запуск второго инстанса под другую нишу это конфиг, а не деплой.",
      role: "Соло-разработка, включая решения по архитектуре очередей.",
      outcome:
        "Задеплоено на Railway из Dockerfile поверх официального образа Playwright. Порог релевантности гейтит доставку в Telegram, но кэш наполняют все оценённые посты, а не только прошедшие. Переход на официальный Threads API проверен до заявки: без одобренного App Review keyword_search возвращает только посты самого аккаунта (по слову «animation» 10 из 10 — свои), поэтому скрапер остаётся основным источником, пока ревью не одобрено.",
    },
    en: {
      tagline: "A Threads lead pipeline that survives a crash",
      problem:
        "Scraping and scoring fail in different ways: a Playwright page crash shouldn't lose already-scraped posts, and a transient Gemini 429 shouldn't kill the whole run. A naive loop loses both.",
      system:
        "Two BullMQ queues on Redis sit between the stages. The scraper (headless Chromium) runs at low concurrency — it's browser- and I/O-bound; the scorer runs high — it's mostly waiting on an API. Each stage retries independently with exponential backoff and survives a process restart, because state lives in Redis, not memory. Scores are cached by sha256(post text) with a 24h TTL, so the same post surfacing under several keywords costs one Redis GET instead of a second billed Gemini call. The niche isn't in source — it's a JSON config resolved from an env path, so switching verticals or running a second instance is configuration, not a deploy.",
      role: "Solo build, including the queue architecture decisions.",
      outcome:
        "Deployed on Railway from a Dockerfile built on Playwright's official image. A relevance threshold gates Telegram delivery, while the cache is filled by every scored post, not just the ones that alert. The move to the official Threads API was tested before applying: without an approved App Review, keyword_search returns only the account's own posts (10 of 10 for “animation”), so the scraper stays the main source until review is approved.",
    },
  },
  {
    slug: "agent-farm",
    title: "Agent Farm",
    isPrivateScope: true,
    stack: [
      "TypeScript",
      "Node.js 20",
      "Fastify",
      "BullMQ",
      "grammY",
      "PostgreSQL (RLS)",
      "Docker Compose",
      "Tailscale",
      "Caddy",
    ],
    links: {},
    ru: {
      tagline: "Ферма агентов hub-and-spoke с изолированными RAG-воркспейсами",
      problem:
        "Несколько LLM-агентов на нескольких VPS — это в первую очередь вопрос изоляции, а не оркестрации. Утечка контекста между воркспейсами или агент с доступом к shell превращают удобство в инцидент.",
      system:
        "Хаб (VPS-0) держит Telegram-бота, Fastify-оркестратор, BullMQ, Postgres и Redis; спицы (VPS-N) — воркеры с RAG-пайплайном, каждый в своём воркспейсе. Изоляция вшита в базу, а не в код приложения: воркеры ходят в Postgres под ролью worker, а RLS требует SET LOCAL app.workspace_id — забыть про фильтр по воркспейсу физически нельзя. Единственная публичная поверхность — Telegram-вебхук через Caddy; Postgres и Redis слушают только Tailscale-меш со своим ACL. Привилегированные действия требуют inline Yes/No прямо в чате, а модели никогда не выдаётся инструмент shell или exec.",
      role: "Соло-разработка: архитектура, инварианты безопасности, инфраструктура.",
      outcome:
        "MVP с пятистадийным планом раскатки, heartbeat-сбором и алертингом. Инварианты безопасности зафиксированы в README как контракт, а не как пожелание.",
    },
    en: {
      tagline: "Hub-and-spoke agent farm with isolated RAG workspaces",
      problem:
        "Several LLM agents across several VPS boxes is first an isolation problem, not an orchestration one. Context leaking between workspaces — or an agent holding a shell tool — turns convenience into an incident.",
      system:
        "The hub (VPS-0) runs the Telegram bot, a Fastify orchestrator, BullMQ, Postgres and Redis; the spokes (VPS-N) run workers with a RAG pipeline, one workspace each. Isolation is enforced in the database, not in application code: workers connect to Postgres as role worker, and RLS demands SET LOCAL app.workspace_id — forgetting the workspace filter is physically impossible. The only public surface is the Telegram webhook through Caddy; Postgres and Redis listen on a Tailscale mesh with its own ACL. Privileged actions require an inline Yes/No in chat, and the model is never handed a shell or exec tool.",
      role: "Solo build: architecture, security invariants, infrastructure.",
      outcome:
        "MVP with a five-stage rollout plan, heartbeat collection and alerting. The safety invariants are written into the README as a contract, not an aspiration.",
    },
  },
  {
    slug: "chronicles",
    title: "Chronicles",
    isPrivateScope: true,
    stack: [
      "TypeScript",
      "pnpm monorepo",
      "Anthropic API",
      "Детерминированное ядро",
      "Vitest",
    ],
    links: {},
    ru: {
      tagline: "Текстовая игра, где кубик бросает код, а не модель",
      problem:
        "Если позволить LLM самой решать, получилось ли действие у игрока, она будет подгонять исход под красоту сцены. Ощущение честного расчёта — единственное, чем такая игра отличается от AI Dungeon, — исчезает за первые двадцать минут.",
      system:
        "Модель до броска называет релевантный навык и сложность, после броска описывает уже готовый исход. Вся математика — бросок, ресурсы, смерть, выбор типа карты — живёт в детерминированном ядре с нулём зависимостей и нулём обращений к API. Сложность выводится в два шага: правдоподобность действия по шкале с закреплёнными якорями, затем поправка на явные законы сгенерированного мира. Каждый вариант обязан нести обоснование сложности — вариант без него отбраковывает валидатор.",
      role: "Соло-разработка: движок, слой LLM, харнесс симуляции.",
      outcome:
        "Движок отлаживается без единого платного вызова: 500 партий на заглушках поймали четыре дефекта баланса, включая тот, где успешные проверки делали игрока слабее случайного. Дефект нашёлся только сравнением двух стратегий — сравнение закреплено тестом. 46 тестов, партия обходится ≈$0.24 при плановых $0.28.",
    },
    en: {
      tagline: "A text game where code rolls the dice, not the model",
      problem:
        "Let an LLM decide whether the player's action succeeded and it will bend the outcome toward the prettier scene. The sense of an honest roll — the only thing separating this from AI Dungeon — evaporates in the first twenty minutes.",
      system:
        "Before the roll the model names the relevant skill and a difficulty; after the roll it narrates an outcome already decided. All the math — the roll, resources, death, card selection — lives in a deterministic engine with zero dependencies and zero API calls. Difficulty is derived in two steps: real-world plausibility on an anchored scale, then a correction for the generated world's explicit laws. Every option must carry a difficulty rationale — the validator rejects options without one.",
      role: "Solo build: engine, LLM layer, simulation harness.",
      outcome:
        "The engine is debugged without a single billed call: 500 stubbed runs caught four balance defects, including one where succeeding at checks made a skilled player die sooner than a random one. That defect only shows up when two strategies are compared — so the comparison is pinned by a test. 46 tests; a run costs ≈$0.24 against a $0.28 budget.",
    },
  },
  {
    slug: "crypto-widget",
    title: "crypto-widget",
    isPrivateScope: false,
    stack: ["Tauri 2", "Rust", "React 19", "TypeScript", "Binance API"],
    links: {
      repo: "https://github.com/MERSEI/crypto-widget",
    },
    ru: {
      tagline: "Резидентный десктоп-виджет рыночной обстановки",
      problem:
        "Держать вкладку с графиками открытой — значит либо смотреть в неё, либо забыть про неё. Нужен периферийный канал: видно краем глаза, разворачивается по требованию, не претендует на внимание.",
      system:
        "Пристыкованная к краю экрана «пилюля», которая раскрывается в живой watchlist Binance с графиками и алертами по цене и всплескам. Нативное поведение окна — always-on-top, докинг, клик-сквозь — сделано на стороне Rust, потому что из веб-слоя это не выражается. Фронт на React 19, состояние рынка приходит стримом.",
      role: "Соло-разработка, включая нативный слой.",
      outcome:
        "Работающее десктоп-приложение, собирается как нативный бандл Tauri 2. Торговые действия только ручные, за подтверждающей фразой: виджет сам не торгует.",
    },
    en: {
      tagline: "Resident desktop widget for peripheral market awareness",
      problem:
        "Keeping a chart tab open means either staring at it or forgetting it exists. What's needed is a peripheral channel: visible out of the corner of your eye, expandable on demand, never demanding attention.",
      system:
        "A pill docked to the screen edge that expands into a live Binance watchlist with charts and price/spike alerts. Native window behaviour — always-on-top, docking, click-through — is handled on the Rust side, because the web layer simply can't express it. React 19 on the front, market state arriving as a stream.",
      role: "Solo build, native layer included.",
      outcome:
        "A working desktop app, shipped as a native Tauri 2 bundle. Trading actions are manual and sit behind a confirmation phrase: the widget never trades on its own.",
    },
  },
  {
    slug: "ton-testnet",
    title: "TON Testnet Wallet",
    isPrivateScope: false,
    stack: ["TypeScript", "React", "Vite", "WebSocket", "TON", "Vitest"],
    links: {
      repo: "https://github.com/MERSEI/Ton-testnet",
    },
    ru: {
      tagline: "Self-custodial кошелёк TON с аудитом безопасности",
      problem:
        "Кошелёк — это код, где обычная небрежность становится потерей средств. Первая рабочая версия проходила ручные сценарии и всё равно содержала два с половиной десятка проблем разной тяжести.",
      system:
        "React + TypeScript фронт с Telegram-подобным UI и обновлением баланса и транзакций по WebSocket. После MVP — целенаправленный аудит: 25 исправлений по обработке ключей, валидации ввода, состояниям гонки в обновлении баланса и краевым случаям сети, плюс редизайн интерфейса.",
      role: "Соло-разработка, аудит и редизайн.",
      outcome:
        "Тестовое покрытие выросло с 78 до 347 тестов, всё влито в main. Тесты писались под найденные дефекты, а не ради процента покрытия.",
    },
    en: {
      tagline: "Self-custodial TON wallet, security-audited",
      problem:
        "A wallet is code where ordinary sloppiness becomes lost funds. The first working version passed manual scenarios and still held two dozen-plus issues of varying severity.",
      system:
        "A React + TypeScript front-end with a Telegram-style UI, balances and transactions updating over WebSocket. After the MVP came a deliberate audit pass: 25 fixes across key handling, input validation, race conditions in balance refresh, and network edge cases — plus an interface redesign.",
      role: "Solo build, audit and redesign.",
      outcome:
        "Test coverage grew from 78 to 347 tests, all merged to main. Tests were written against the defects found, not to chase a coverage percentage.",
    },
  },
  {
    slug: "data-rooms",
    title: "Data Room MVP",
    isPrivateScope: false,
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "Tailwind CSS",
      "IndexedDB",
      "Vitest",
    ],
    links: {
      live: "https://acme-data-rooms.vercel.app",
      repo: "https://github.com/MERSEI/data-rooms",
    },
    ru: {
      tagline: "Комната документов для due diligence без бэкенда",
      problem:
        "Задача была на аккуратность, а не на объём: вложенные папки, загрузка и просмотр PDF, мгновенный поиск — и всё это должно переживать перезагрузку страницы без единого серверного вызова.",
      system:
        "React 19 + TypeScript, состояние в Zustand, персистентность на IndexedDB — дерево папок, файлы и метаданные лежат локально и восстанавливаются при следующем открытии. Просмотр PDF встроенный, поиск идёт по дереву без задержки на ввод.",
      role: "Соло-разработка (take-home с ограничением по времени).",
      outcome: "Задеплоено, покрыто unit-тестами, сдано в срок.",
    },
    en: {
      tagline: "A due-diligence document room with no backend",
      problem:
        "The brief was about care, not scale: nested folders, PDF upload and preview, instant search — all surviving a page reload without a single server call.",
      system:
        "React 19 + TypeScript with Zustand for state and IndexedDB for persistence — the folder tree, files and metadata live locally and come back on the next visit. PDF preview is inline; search walks the tree with no input lag.",
      role: "Solo build (timeboxed take-home).",
      outcome: "Deployed, unit-tested, delivered on time.",
    },
  },
  {
    slug: "wallet-dashboard",
    title: "Wallet Analytics Dashboard",
    isPrivateScope: false,
    stack: ["Next.js", "TypeScript", "Etherscan V2 API", "Vitest", "Vercel"],
    links: {
      live: "https://dashboard-bice-rho-61.vercel.app",
      repo: "https://github.com/MERSEI/Dashboard",
    },
    ru: {
      tagline: "Аналитика любого Ethereum-адреса",
      problem:
        "Понять, что происходило с адресом, по сырому списку транзакций невозможно — нужны потоки токенов и история баланса, а не лента хешей.",
      system:
        "Next.js-дашборд поверх Etherscan V2 API: транзакции, потоки токенов, история баланса по произвольному адресу. Данные нормализуются на сервере, чтобы клиент не тянул сырые ответы API.",
      role: "Соло-разработка, позже — аудит безопасности.",
      outcome:
        "В ходе аудита закрыт публичный withdraw-эндпоинт, миграция на Etherscan V2, тестов с 0 до 175. Влито в main.",
    },
    en: {
      tagline: "Analytics for any Ethereum address",
      problem:
        "A raw transaction list tells you nothing about what happened to an address — you need token flows and balance history, not a feed of hashes.",
      system:
        "A Next.js dashboard on the Etherscan V2 API: transactions, token flows and balance history for an arbitrary address. Data is normalized server-side so the client never handles raw API payloads.",
      role: "Solo build, later a security audit pass.",
      outcome:
        "The audit closed a publicly reachable withdraw endpoint, migrated to Etherscan V2, and took the suite from 0 to 175 tests. Merged to main.",
    },
  },
  {
    slug: "antitck",
    title: "antiTCK",
    isPrivateScope: false,
    stack: [
      "Node.js 22",
      "TypeScript",
      "grammY",
      "PostgreSQL + Prisma",
      "Zod",
      "pino",
      "Docker",
      "Vitest",
    ],
    links: {
      repo: "https://github.com/MERSEI/antiTCK",
    },
    ru: {
      tagline: "Анонимные сообщения об инцидентах с ручной модерацией",
      problem:
        "Канал, куда люди пишут об инцидентах, обязан защищать отправителя. Автопубликация в такой задаче — не фича, а способ выдать человека фоном на фотографии или номером в тексте.",
      system:
        "Пошаговый визард заявки в личке бота (медиа, описание, место), затем — приватный модераторский чат, где заявку одобряют, отклоняют или возвращают на уточнение. Публикация только после ручного одобрения и автоматической очистки: sanitizeSubmission вырезает телефоны, email, @username, URL, номера авто и документов; координаты округляются до уровня района. Заявки с призывами к насилию блокируются автоматически, все действия модераторов пишутся в аудит.",
      role: "Соло-разработка: модель угроз, конвейер модерации, санитизация.",
      outcome:
        "Ни одного пути автопубликации в коде — это архитектурный инвариант, а не настройка. Покрыто тестами, разворачивается одним compose.",
    },
    en: {
      tagline: "Anonymous incident reports with human moderation",
      problem:
        "A channel where people report incidents owes its senders protection. Auto-publishing here isn't a feature — it's a way to expose someone via a face in the background or a number in the text.",
      system:
        "A step-by-step submission wizard in the bot's DMs (media, description, location), then a private moderator chat where a report is approved, rejected, or sent back for clarification. Publication happens only after human approval and an automatic sanitization pass: sanitizeSubmission strips phone numbers, emails, @usernames, URLs, licence plates and document numbers, and coordinates are rounded to roughly district level. Submissions calling for violence are blocked automatically, and every moderator action is audited.",
      role: "Solo build: threat model, moderation pipeline, sanitization.",
      outcome:
        "There is no auto-publish path in the codebase — that's an architectural invariant, not a setting. Test-covered, deployable with a single compose file.",
    },
  },
  {
    slug: "tr-dev",
    title: "Content Intelligence Bot",
    isPrivateScope: false,
    stack: [
      "Python",
      "aiogram 3",
      "ARQ",
      "PostgreSQL",
      "Redis",
      "Whisper STT",
      "OCR",
      "LLM function calling",
      "Docker",
    ],
    links: {
      repo: "https://github.com/MERSEI/Tr-Dev",
    },
    ru: {
      tagline: "Суточная выжимка контента блогера в Telegram",
      problem:
        "Чтобы понять, о чём говорил автор за сутки, нужно пересмотреть сторис и рилсы целиком. Текста там нет — смысл распределён по речи, надписям на видео и подписям.",
      system:
        "Асинхронный конвейер: контент забирается, речь расшифровывается через Whisper, текст с кадров снимается OCR, дальше LLM с function calling сводит это в структурированную сводку. Долгие стадии вынесены в ARQ-воркеры, состояние в PostgreSQL, очередь на Redis — бот отвечает мгновенно, обработка идёт фоном.",
      role: "Соло-разработка коммерческого проекта.",
      outcome:
        "Упаковано в Docker, покрыто тестами, работало в проде у заказчика.",
    },
    en: {
      tagline: "A 24-hour digest of a creator's content, in Telegram",
      problem:
        "Understanding what a creator said in a day means watching every story and reel end to end. There's no text to read — the meaning is spread across speech, on-screen captions and overlays.",
      system:
        "An async pipeline: content is fetched, speech is transcribed with Whisper, on-frame text is lifted by OCR, and an LLM with function calling folds it into a structured summary. Slow stages run in ARQ workers with state in PostgreSQL and the queue on Redis — the bot answers instantly while processing continues in the background.",
      role: "Solo build, commercial project.",
      outcome: "Dockerised, test-covered, ran in production for the client.",
    },
  },
  {
    slug: "vibeide",
    title: "VibeIDE",
    isPrivateScope: false,
    stack: [
      "React",
      "Vite",
      "Liveblocks",
      "Yjs",
      "Gemini 2.0 Flash",
      "Express",
      "PostgreSQL + pgvector",
      "NATS",
      "OpenTelemetry",
      "Clerk",
      "Railway",
    ],
    links: {
      live: "https://vibe-production-cd60.up.railway.app",
      repo: "https://github.com/MERSEI/Vibe",
    },
    ru: {
      tagline: "AI-среда разработки за 4 дня",
      problem:
        "Показать, что связка real-time коллаборации, мультиагентной оркестрации и полной observability — это не квартал командной работы, а дни одного инженера с правильным инструментом.",
      system:
        "Monaco-редактор с CRDT-синхронизацией текста (Liveblocks + Yjs, ручной биндинг после того, как y-monaco оказался несовместим), мультиагентный DAG-оркестратор с параллельным выполнением через топологическую сортировку, RAG-пайплайн на pgvector с гибридным поиском (BM25 + vector), OpenTelemetry-трейсинг с двойным экспортом в Grafana Tempo. Все внешние интеграции построены по паттерну «real API + mock fallback» — демо работает без единого ключа.",
      role: "Соло-разработка в паре с Claude Code.",
      outcome:
        "Задеплоено и работает: 4 дня, 40+ коммитов. Демо открывается без единого ключа благодаря mock-fallback у каждой интеграции.",
    },
    en: {
      tagline: "AI dev environment in 4 days",
      problem:
        "Prove that real-time collaboration, multi-agent orchestration, and full observability aren't a team-quarter of work — they're days for one engineer with the right tool.",
      system:
        "Monaco editor with CRDT text sync (Liveblocks + Yjs, hand-rolled binding after y-monaco proved incompatible), a multi-agent DAG orchestrator with parallel execution via topological sort, a pgvector RAG pipeline with hybrid BM25/vector search, and OpenTelemetry tracing dual-exported to Grafana Tempo. Every external integration follows a real-API-plus-mock-fallback pattern — the demo works with zero keys configured.",
      role: "Solo build, paired with Claude Code.",
      outcome:
        "Deployed and running: 4 days, 40+ commits. The demo opens with zero keys thanks to the mock fallback on every integration.",
    },
  },
  {
    slug: "ai-integrator",
    title: "AI Integrator Landing",
    isPrivateScope: false,
    stack: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Gemini API",
      "Upstash Redis",
      "Vercel",
    ],
    links: {
      live: "https://ai-integrator-landing.vercel.app",
      repo: "https://github.com/MERSEI/ai-integrator-landing",
    },
    ru: {
      tagline: "Двуязычный лендинг с десятью живыми AI-инструментами",
      problem:
        "Проверить спрос на AI-автоматизацию продаж быстрее, чем строить продукт: показать инструменты работающими, а не на скриншотах.",
      system:
        "Next.js 15 с двуязычным контентом и десятью инструментами поверх Gemini: холодные письма, обработка возражений, разбор бизнеса и другие. Двухуровневый rate limit на Upstash Redis — общий суточный бюджет на IP плюс burst-guard в каждом роуте, потому что бесплатный тир модели упирается в лимит быстрее, чем кошелёк. Инструменты, которым нужен живой скрапинг, недоступный из serverless, честно помечены демо-режимом вместо имитации работы.",
      role: "Соло-разработка, включая дизайн-систему и лидогенерацию.",
      outcome:
        "Задеплоено, форма шлёт лиду автоответ через Gmail SMTP и пишет заявку в Upstash и Google Sheets независимо от статуса почты — сбой SMTP не роняет форму.",
    },
    en: {
      tagline: "Bilingual landing with ten live AI tools",
      problem:
        "Validate demand for sales automation faster than building the product: show the tools working, not screenshotted.",
      system:
        "Next.js 15 with bilingual content and ten Gemini-backed tools — cold email, objection handling, business diagnosis and more. A two-tier rate limit on Upstash Redis: a shared daily per-IP budget plus a per-route burst guard, because the model's free tier hits a wall long before the wallet does. Tools that need live scraping unavailable from serverless are honestly marked as demos rather than faking the work.",
      role: "Solo build, design system and lead capture included.",
      outcome:
        "Deployed; the form sends the lead an auto-reply over Gmail SMTP and writes the submission to Upstash and Google Sheets regardless of mail status — an SMTP failure never takes the form down.",
    },
  },
  {
    slug: "streamwidget",
    title: "StreamWidget",
    isPrivateScope: true,
    stack: [
      "Chrome extension (MV3)",
      "Python",
      "FastAPI",
      "WebSocket",
      "DeepInfra (Qwen, Llama-3)",
      "Railway",
    ],
    links: {},
    ru: {
      tagline: "Суфлёр для стримера: подсказки в реальном времени поверх чата",
      problem:
        "Ведущему прямого эфира некогда читать чат и придумывать ответ одновременно. Подсказка должна приходить за секунды, на языке зрителя, и не путать, кто в диалоге кто.",
      system:
        "Chrome-расширение читает чат и держит WebSocket с FastAPI-бэкендом на Railway. Генерацией занимаются две модели с разными ролями: основная ведёт диалог и всегда делает перевод, вторая — специализированная англоязычная — пишет только по-английски. Так сделано сознательно: у второй модели слабый русский, смысл терялся, а ники зрителей переводились как обычные слова. Поэтому перевод всегда за основной моделью, а ники перед ним маскируются плейсхолдерами и возвращаются на место после. Разбор ответа второй модели терпим к кривому JSON и делает один повтор.",
      role: "Соло-разработка по заказу: расширение, бэкенд, маршрутизация моделей, деплой.",
      outcome:
        "Выкачено на Railway и проверено живым WebSocket-запросом после деплоя. Качество маршрутизации измеряется скриптом-бенчем на парах EN/RU (стоит центы за прогон), а не на ощущениях.",
    },
    en: {
      tagline: "A live prompter for streamers: real-time suggestions over chat",
      problem:
        "A live host can't read chat and invent a reply at the same time. The suggestion must arrive within seconds, in the viewer's language, and never confuse who is who in the dialogue.",
      system:
        "A Chrome extension reads the chat and holds a WebSocket to a FastAPI backend on Railway. Two models with different jobs do the generating: the primary one drives the dialogue and always handles translation, the second — a specialised English-only model — writes only in English. That split is deliberate: the second model's Russian is weak, meaning got lost and viewer nicknames were translated like ordinary words. So translation always belongs to the primary model, and nicknames are masked with placeholders before it and restored after. Parsing of the second model's output tolerates malformed JSON and retries once.",
      role: "Solo contract build: extension, backend, model routing, deployment.",
      outcome:
        "Shipped to Railway and verified with a live WebSocket request after deploy. Routing quality is measured by a bench script over EN/RU pairs (cents per run), not by feel.",
    },
  },
  {
    slug: "reporadar",
    title: "RepoRadar",
    isPrivateScope: true,
    stack: [
      "Python 3.12",
      "FastAPI",
      "Telethon",
      "aiogram 3",
      "Gemini 2.0 Flash",
      "PostgreSQL 16 + SQLAlchemy 2 async",
      "Alembic",
      "Docker Compose",
    ],
    links: {},
    ru: {
      tagline: "Разбор GitHub-репозиториев из Telegram-чата в карточки",
      problem:
        "В чат каждый день падают ссылки на репозитории. Открывать каждый, читать README и решать «полезно ли мне» — рутина, которая съедает больше времени, чем сами находки.",
      system:
        "Telethon читает один целевой чат, ссылки на репозитории уходят в анализ Gemini со строгой схемой ответа, результат складывается в PostgreSQL и рассылается ботом карточкой. Синхронизация — POST /sync, который сразу отвечает 202 и работает фоновым воркером. Для базы две строки подключения: asyncpg для приложения и psycopg v3 для Alembic. Telethon-сессия живёт в Docker volume, авторизация — отдельным профилем compose, чтобы логин не смешивался с рабочим запуском.",
      role: "Соло-разработка: архитектура, интеграции, схема БД, упаковка.",
      outcome:
        "MVP в Docker Compose, секреты вынесены в переменные окружения (разовый скрипт рассылки раньше хранил их в коде — исправлено). Репозиторий приватный, показана архитектура.",
    },
    en: {
      tagline: "Turning GitHub links from a Telegram chat into digest cards",
      problem:
        "Repository links land in a chat every day. Opening each one, reading the README and deciding whether it's useful is a routine that costs more time than the finds are worth.",
      system:
        "Telethon reads a single target chat, repository links go to Gemini analysis against a strict response schema, results land in PostgreSQL and are broadcast by a bot as cards. Sync is POST /sync, which answers 202 at once and runs a background worker. The database has two connection strings: asyncpg for the app and psycopg v3 for Alembic. The Telethon session lives in a Docker volume, and authorisation is a separate compose profile so login never mixes with a normal run.",
      role: "Solo build: architecture, integrations, schema, packaging.",
      outcome:
        "An MVP in Docker Compose with secrets moved to environment variables (a one-off broadcast script used to hold them in code — fixed). The repository is private; the architecture is shown here.",
    },
  },
  {
    slug: "personal-ai-ops",
    title: "Personal AI Ops",
    isPrivateScope: true,
    stack: [
      "Python 3.12",
      "FastAPI",
      "Telethon",
      "Gemini 2.0 Flash",
      "Pydantic",
      "SQLAlchemy 2 async + Alembic",
      "Notion API",
      "structlog",
      "tenacity",
    ],
    links: {},
    ru: {
      tagline: "Из переписки в задачи: чат превращается в проект со списком дел",
      problem:
        "Договорённости о проектах живут в Telegram-чатах и теряются среди сообщений. Ручной перенос в таск-трекер никто не делает, а полностью автономный агент, который сам пишет людям, — риск, на который я не готов.",
      system:
        "Фиксированный шестишаговый конвейер: Telethon читает только чаты из явного белого списка, снимок нормализуется, Gemini со строгой response_schema разбирает его на проект и задачи, Pydantic проверяет ответ, результат пишется в Postgres, затем в Notion, затем приходит уведомление отдельным ботом. Границы выбраны жёстко: читать, анализировать, структурировать, сохранить, уведомить. Никаких исходящих сообщений людям, никаких «роёв» агентов. OCR и транскрипция спроектированы как будущие сервисы, которые подключаются без правки оркестратора.",
      role: "Соло-разработка: архитектура, схема данных, интеграции.",
      outcome:
        "Рабочий MVP с чёткой границей полномочий: система не может написать никому в обход меня. Оркестратор остаётся линейным и читаемым, расширения идут через сервисы, а не через условия внутри него.",
    },
    en: {
      tagline: "From chat to tasks: a conversation becomes a project with a to-do list",
      problem:
        "Project agreements live in Telegram chats and get lost in the scroll. Nobody moves them into a tracker by hand, and a fully autonomous agent that writes to people on its own is a risk I won't take.",
      system:
        "A fixed six-step pipeline: Telethon reads only chats on an explicit whitelist, the snapshot is normalised, Gemini with a strict response_schema parses it into a project and tasks, Pydantic validates the reply, the result goes to Postgres, then Notion, then a notification arrives from a separate bot. The boundaries are deliberately tight: read, analyse, structure, save, notify. No outbound messages to people, no agent swarms. OCR and transcription are designed as future services that plug in without touching the orchestrator.",
      role: "Solo build: architecture, data model, integrations.",
      outcome:
        "A working MVP with a clear limit on authority: the system cannot message anyone behind my back. The orchestrator stays linear and readable; extensions go in as services, not as conditionals inside it.",
    },
  },
  {
    slug: "ai-video-pipeline",
    title: "AI Video Pipeline",
    isPrivateScope: true,
    stack: [
      "Comfy Cloud (partner APIs)",
      "Veo 3.1",
      "Kling",
      "Seedance",
      "Wan 2.2",
      "nano-banana",
      "ElevenLabs",
      "ffmpeg",
      "PIL",
    ],
    links: {},
    ru: {
      tagline: "Вертикальные рекрутинговые ролики: от раскадровки до одного mp4",
      problem:
        "Видеомодели не держат пять смен кадра в одном дубле, коверкают кириллицу и держат палитру ровно до первого перегруза. А на выходе нужен один файл строго 15 секунд, 1080×1920, с читаемыми титрами.",
      system:
        "Конвейер из раскадровки (5 кадров 9:16), коротких дублей видеомодели и сборки в ffmpeg. Палитра закреплена в промптах и негативах, титры никогда не генерируются моделью — только drawtext со шрифтом с полной кириллицей, по одной строке на фильтр (перенос строки рисуется квадратом). Переходы встают в паузы между словами, длительность считается по фактическому ffprobe, а не по заказанной. Когда основная видеомодель падает с «high load», тот же промпт уходит на запасную. Опечатку в уже готовом ролике я исправил без перегенерации: нужную букву скопировал из соседнего слова в том же кадре, поэтому шрифт, кернинг и затухание совпали идеально.",
      role: "Соло-разработка: пайплайн, промпты, сборка, пост-обработка.",
      outcome:
        "Сборка воспроизводима одной командой, длина сходится в 15.000 с. Стоимость сцены я считаю по реальному биллингу, а не по прайсу, и самую дорогую модель оставляю только там, где без неё нельзя. Все персонажи синтетические, без клонирования реальных людей.",
    },
    en: {
      tagline: "Vertical recruitment videos: from storyboard to a single mp4",
      problem:
        "Video models can't hold five shot changes in one take, they mangle Cyrillic, and they keep a palette only until the first overload. Yet the output must be one file of exactly 15 seconds, 1080×1920, with legible titles.",
      system:
        "A pipeline of a storyboard (5 frames, 9:16), short video-model takes and an ffmpeg assembly. The palette is pinned in prompts and negatives, titles are never generated by the model — only drawtext with a full-Cyrillic font, one line per filter (a newline renders as a tofu box). Transitions sit in the gaps between words, durations come from the actual ffprobe, not the ordered ones. When the primary video model fails with \"high load\", the same prompt goes to a fallback. A typo in an already finished video I fixed without regenerating: the needed letter was copied from a neighbouring word in the same frame, so font, kerning and fade matched exactly.",
      role: "Solo build: pipeline, prompts, assembly, post-processing.",
      outcome:
        "The build is reproducible in one command and the length lands on exactly 15.000 s. I price a scene from real billing, not the price list, and keep the most expensive model only where nothing else will do. All characters are synthetic — no cloning of real people.",
    },
  },
  {
    slug: "sporysh",
    title: "Sporysh",
    isPrivateScope: false,
    stack: ["WordPress", "HTML", "CSS", "JavaScript"],
    links: {
      live: "https://sporysh.pp.ua",
      repo: "https://github.com/MERSEI/Sporysh",
    },
    ru: {
      tagline: "B2B-сайт для поставщика растительного сырья",
      problem:
        "У украинского B2B-поставщика не было сайта, который бы продавал международным закупщикам — а закупщик открывает его один раз перед звонком.",
      system:
        "Каталог продукции и презентация компании с акцентом на сигналы доверия: происхождение сырья, объёмы, сертификация. Статическая вёрстка рендерится темой WordPress, чтобы заказчик правил тексты сам.",
      role: "Клиентский проект: дизайн, вёрстка, деплой, передача заказчику.",
      outcome: "Задеплоено и работает на боевом домене.",
    },
    en: {
      tagline: "B2B site for a raw-materials supplier",
      problem:
        "A Ukrainian B2B supplier had no site that actually sold to international buyers — and a buyer opens it once, right before the call.",
      system:
        "A product catalogue and company presentation built around trust signals: sourcing, volumes, certification. The static build is rendered by a WordPress theme so the client can edit copy without a developer.",
      role: "Client project: design, build, deploy, handover.",
      outcome: "Deployed and live on the production domain.",
    },
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
