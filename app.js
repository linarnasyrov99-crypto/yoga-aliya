(() => {
  const STORAGE_KEY = 'yoga_aliya_pilot_v1';
  const AI_PIN_KEY = 'yoga_aliya_editor_pin_v1';
  const AI_API_URL = 'https://178-212-15-91.sslip.io/yoga-ai';
  const AI_SUGGESTIONS = [
    'Поменяй цену всех групповых занятий на 1 400 ₽',
    'Добавь в описание, что первое пробное занятие — 700 ₽',
    'Сделай заголовок на баннере: «Йога и дыхание с Алиёй»',
    'Добавь новый блок с 3 отзывами учениц на главную',
  ];

  const ICONS = {
    calendar: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    pin: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.75"/></svg>',
    ticket: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>',
    wallet: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    sliders: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/></svg>',
    spark: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3Z"/></svg>',
    gift: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    ig: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    arrowDown: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7L7 17M17 17H7V7"/></svg>',
    arrowUp: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>',
    check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    palette: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2a10 10 0 0 0 0 20c1.4 0 2-1 2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3a1.5 1.5 0 0 1 1.5-1.5H16a6 6 0 0 0 6-6c0-4.4-4.5-7.8-10-7.8Z"/></svg>',
    edit: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    download: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    upload: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
    reset: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  };

  const THEMES = [
    {
      id: 'sage',
      name: 'Шалфей и лён',
      sage: '#4a6155',
      sageDark: '#384c42',
      sageSoft: '#eaf2ec',
      sageText: '#2c4e3b',
      clay: '#c47b5b',
      heroBg: 'linear-gradient(135deg, #3c5247 0%, #4d6558 55%, #627a6c 100%)',
    },
    {
      id: 'terracotta',
      name: 'Тёплая терракота',
      sage: '#9d5a42',
      sageDark: '#7c4430',
      sageSoft: '#f8ebe4',
      sageText: '#7a3c26',
      clay: '#4a6155',
      heroBg: 'linear-gradient(135deg, #7c4430 0%, #9d5a42 55%, #ba765c 100%)',
    },
    {
      id: 'lavender',
      name: 'Лаванда и шёлк',
      sage: '#635376',
      sageDark: '#4c3e5c',
      sageSoft: '#f0ebf6',
      sageText: '#49385b',
      clay: '#b87662',
      heroBg: 'linear-gradient(135deg, #4b3d5c 0%, #635376 55%, #7e6c94 100%)',
    },
    {
      id: 'graphite',
      name: 'Графит и песок',
      sage: '#343c39',
      sageDark: '#232927',
      sageSoft: '#eceee9',
      sageText: '#262c29',
      clay: '#b58854',
      heroBg: 'linear-gradient(135deg, #252b29 0%, #37403d 55%, #4f5955 100%)',
    },
  ];

  const DEFAULT_SITE_CONFIG = {
    theme: 'sage',
    brandTitle: 'Йога с Алиёй',
    heroBadge: 'Онлайн-запись на практику · без звонков',
    heroTitle: 'Йога с Алиёй',
    heroDescription:
      'Мягкая хатха, виньяса, здоровая спина и индивидуальные занятия. Выберите удобное окошко ниже — место закрепится за вами сразу.',
    heroTags: ['Студия «Воздух»', 'Онлайн Zoom', 'Коврики и чай в зале'],
    showBonus: true,
    bonusTitle: 'Бонус подписчикам',
    bonusText: 'Пришли из Instagram? Первое занятие можно зачесть в абонемент со скидкой до 30%.',
    instagram: '@aliya.yoga',
    defaultLocation: 'Студия «Воздух», зал 2',
    defaultGroupPrice: 1200,
    defaultPrivatePrice: 3500,
    practiceTemplates: [
      'Утренняя Хатха-йога',
      'Виньяса Флоу · пробуждение',
      'Здоровая спина и мягкий МФР',
      'Инь-йога, дыхание и шавасана',
      'Онлайн-йога (Zoom)',
      'Индивидуальная практика',
    ],
  };

  const DEFAULT_PLANS = [
    {
      id: 'plan-4',
      name: 'Абонемент на 4 занятия',
      sessions: 4,
      price: 4200,
      validDays: 30,
      badge: '',
    },
    {
      id: 'plan-8',
      name: 'Абонемент на 8 занятий',
      sessions: 8,
      price: 7600,
      validDays: 45,
      badge: 'Популярный',
    },
    {
      id: 'plan-12',
      name: 'Абонемент на 12 занятий',
      sessions: 12,
      price: 10200,
      validDays: 60,
      badge: 'Выгодно',
    },
  ];

  function getPlanDesc(p) {
    const perOne = p.sessions > 0 ? Math.round(p.price / p.sessions) : p.price;
    return `${formatRub(perOne)} за практику · действует ${p.validDays} дней`;
  }

  function applyTheme(themeId) {
    const t = THEMES.find((x) => x.id === themeId) || THEMES[0];
    const root = document.documentElement.style;
    root.setProperty('--sage', t.sage);
    root.setProperty('--sage-dark', t.sageDark);
    root.setProperty('--sage-soft', t.sageSoft);
    root.setProperty('--sage-text', t.sageText);
    root.setProperty('--clay', t.clay);
    root.setProperty('--hero-bg', t.heroBg);
  }

  const INCOME_CATEGORIES = ['Абонементы', 'Разовые занятия', 'Индивидуальные', 'Прочее'];
  const EXPENSE_CATEGORIES = [
    'Аренда зала',
    'Реклама и Instagram',
    'Оборудование и коврики',
    'Сервисы и музыка',
    'Прочее',
  ];

  const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const WEEKDAYS_FULL = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const MONTHS_GEN = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ];
  const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

  // ---------- Утилиты ----------
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(base, days) {
    const d = new Date(base);
    d.setDate(d.getDate() + days);
    return d;
  }

  function parseISO(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function formatDayShort(iso) {
    const d = parseISO(iso);
    return { weekday: WEEKDAYS_SHORT[d.getDay()], day: d.getDate(), month: MONTHS_SHORT[d.getMonth()] };
  }

  function formatDateLong(iso) {
    const d = parseISO(iso);
    const todayIso = formatISO(new Date());
    const tomorrowIso = formatISO(addDays(new Date(), 1));
    const prefix =
      iso === todayIso ? 'Сегодня, ' : iso === tomorrowIso ? 'Завтра, ' : `${WEEKDAYS_FULL[d.getDay()]}, `;
    return `${prefix}${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
  }

  function formatDateShort(iso) {
    const d = parseISO(iso);
    return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
  }

  function formatRub(n) {
    return `${new Intl.NumberFormat('ru-RU').format(Math.round(n || 0))} ₽`;
  }

  function normalizePhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 11 && (digits.startsWith('8') || digits.startsWith('7'))) {
      return '7' + digits.slice(1);
    }
    return digits;
  }

  function pluralWindows(n) {
    if (n === 1) return '1 окно';
    if (n >= 2 && n <= 4) return `${n} окна`;
    return `${n} окон`;
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  // ---------- Демо-данные ----------
  function createSeedState() {
    const today = new Date();
    const d = (offset) => formatISO(addDays(today, offset));

    return {
      siteConfig: JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG)),
      plans: JSON.parse(JSON.stringify(DEFAULT_PLANS)),
      clients: [
        { id: 'cl-1', name: 'Динара Сафина', phone: '+7 917 245-18-90', instagram: '@dinara.saf', note: 'Любит утреннюю хатху, мягкий фокус на поясницу', createdAt: d(-18) },
        { id: 'cl-2', name: 'Екатерина Морозова', phone: '+7 927 811-04-32', instagram: '@kate.morozova', note: 'Ходит 3 раза в неделю, пришла с Reels', createdAt: d(-14) },
        { id: 'cl-3', name: 'Алина Халикова', phone: '+7 987 603-55-12', instagram: '@alina_kh', note: 'Индивидуальные + вечерняя растяжка', createdAt: d(-10) },
        { id: 'cl-4', name: 'Мария Волкова', phone: '+7 919 334-77-21', instagram: '@masha.volk', note: 'Начинающая, первый абонемент', createdAt: d(-6) },
        { id: 'cl-5', name: 'Гузель Рахимова', phone: '+7 937 509-12-44', instagram: '@guzel_r', note: 'Занимается онлайн и в студии', createdAt: d(-4) },
      ],
      subscriptions: [
        { id: 'sub-1', clientId: 'cl-1', planId: 'plan-8', planName: 'Абонемент на 8 занятий', totalSessions: 8, usedSessions: 5, price: 7600, purchasedAt: d(-15), expiresAt: d(30), paymentMethod: 'Карта / СБП' },
        { id: 'sub-2', clientId: 'cl-2', planId: 'plan-12', planName: 'Абонемент на 12 занятий', totalSessions: 12, usedSessions: 4, price: 10200, purchasedAt: d(-11), expiresAt: d(49), paymentMethod: 'Карта / СБП' },
        { id: 'sub-3', clientId: 'cl-4', planId: 'plan-4', planName: 'Абонемент на 4 занятия', totalSessions: 4, usedSessions: 2, price: 4200, purchasedAt: d(-5), expiresAt: d(25), paymentMethod: 'Наличные' },
        { id: 'sub-4', clientId: 'cl-5', planId: 'plan-4', planName: 'Абонемент на 4 занятия', totalSessions: 4, usedSessions: 1, price: 4200, purchasedAt: d(-3), expiresAt: d(27), paymentMethod: 'Карта / СБП' },
      ],
      slots: [
        { id: 'slot-1', date: d(0), time: '09:30', durationMin: 75, title: 'Утренняя Хатха-йога', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Для всех' },
        { id: 'slot-2', date: d(0), time: '13:00', durationMin: 60, title: 'Индивидуальная практика', format: 'private', location: 'Студия «Воздух» или Zoom', capacity: 1, price: 3500, level: 'Для всех' },
        { id: 'slot-3', date: d(0), time: '19:00', durationMin: 75, title: 'Здоровая спина и мягкий МФР', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Начинающие' },
        { id: 'slot-4', date: d(1), time: '09:00', durationMin: 75, title: 'Виньяса Флоу · пробуждение', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Средний' },
        { id: 'slot-5', date: d(1), time: '12:00', durationMin: 60, title: 'Индивидуальная практика', format: 'private', location: 'Студия «Воздух» или Zoom', capacity: 1, price: 3500, level: 'Для всех' },
        { id: 'slot-6', date: d(1), time: '19:30', durationMin: 90, title: 'Инь-йога, дыхание и шавасана', format: 'group', location: 'Студия «Воздух», зал 1', capacity: 10, price: 1200, level: 'Для всех' },
        { id: 'slot-7', date: d(2), time: '10:00', durationMin: 75, title: 'Хатха-йога · баланс и сила', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Для всех' },
        { id: 'slot-8', date: d(2), time: '18:30', durationMin: 60, title: 'Онлайн-йога (Zoom)', format: 'group', location: 'Онлайн · ссылка за 15 мин', capacity: 12, price: 900, level: 'Для всех' },
        { id: 'slot-9', date: d(3), time: '09:30', durationMin: 75, title: 'Утренняя Хатха-йога', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Для всех' },
        { id: 'slot-10', date: d(3), time: '15:00', durationMin: 60, title: 'Индивидуальная практика', format: 'private', location: 'Студия «Воздух» или Zoom', capacity: 1, price: 3500, level: 'Для всех' },
        { id: 'slot-11', date: d(4), time: '11:00', durationMin: 90, title: 'Йога выходного дня + звуковая релаксация', format: 'group', location: 'Студия «Воздух», зал 1', capacity: 10, price: 1500, level: 'Для всех' },
        { id: 'slot-12', date: d(5), time: '19:00', durationMin: 75, title: 'Здоровая спина и мягкий МФР', format: 'group', location: 'Студия «Воздух», зал 2', capacity: 8, price: 1200, level: 'Начинающие' },
      ],
      bookings: [
        { id: 'bk-1', slotId: 'slot-1', clientId: 'cl-1', clientName: 'Динара Сафина', clientPhone: '+7 917 245-18-90', paymentType: 'subscription', subscriptionId: 'sub-1', amountPaid: 0, status: 'confirmed', createdAt: d(-1) },
        { id: 'bk-2', slotId: 'slot-1', clientId: 'cl-2', clientName: 'Екатерина Морозова', clientPhone: '+7 927 811-04-32', paymentType: 'subscription', subscriptionId: 'sub-2', amountPaid: 0, status: 'confirmed', createdAt: d(-1) },
        { id: 'bk-3', slotId: 'slot-2', clientId: 'cl-3', clientName: 'Алина Халикова', clientPhone: '+7 987 603-55-12', paymentType: 'single', amountPaid: 3500, paymentMethod: 'Карта / СБП', status: 'confirmed', createdAt: d(-1), comment: 'Фокус на раскрытие грудного отдела' },
        { id: 'bk-4', slotId: 'slot-3', clientId: 'cl-4', clientName: 'Мария Волкова', clientPhone: '+7 919 334-77-21', paymentType: 'subscription', subscriptionId: 'sub-3', amountPaid: 0, status: 'confirmed', createdAt: d(0) },
        { id: 'bk-5', slotId: 'slot-4', clientId: 'cl-2', clientName: 'Екатерина Морозова', clientPhone: '+7 927 811-04-32', paymentType: 'subscription', subscriptionId: 'sub-2', amountPaid: 0, status: 'confirmed', createdAt: d(0) },
        { id: 'bk-6', slotId: 'slot-6', clientId: 'cl-5', clientName: 'Гузель Рахимова', clientPhone: '+7 937 509-12-44', paymentType: 'subscription', subscriptionId: 'sub-4', amountPaid: 0, status: 'confirmed', createdAt: d(0) },
      ],
      cashflow: [
        { id: 'cf-1', date: d(-15), type: 'income', category: 'Абонементы', amount: 7600, paymentMethod: 'Карта / СБП', description: 'Абонемент на 8 занятий — Динара Сафина', clientId: 'cl-1', subscriptionId: 'sub-1', autoGenerated: true },
        { id: 'cf-2', date: d(-11), type: 'income', category: 'Абонементы', amount: 10200, paymentMethod: 'Карта / СБП', description: 'Абонемент на 12 занятий — Екатерина Морозова', clientId: 'cl-2', subscriptionId: 'sub-2', autoGenerated: true },
        { id: 'cf-3', date: d(-8), type: 'expense', category: 'Аренда зала', amount: 9000, paymentMethod: 'Карта / СБП', description: 'Аренда зала «Воздух» (предоплата за 2 недели)', autoGenerated: false },
        { id: 'cf-4', date: d(-5), type: 'income', category: 'Абонементы', amount: 4200, paymentMethod: 'Наличные', description: 'Абонемент на 4 занятия — Мария Волкова', clientId: 'cl-4', subscriptionId: 'sub-3', autoGenerated: true },
        { id: 'cf-5', date: d(-4), type: 'expense', category: 'Оборудование и коврики', amount: 2400, paymentMethod: 'Карта / СБП', description: 'МФР-роллы (2 шт.) и аромамасло лаванды', autoGenerated: false },
        { id: 'cf-6', date: d(-3), type: 'income', category: 'Абонементы', amount: 4200, paymentMethod: 'Карта / СБП', description: 'Абонемент на 4 занятия — Гузель Рахимова', clientId: 'cl-5', subscriptionId: 'sub-4', autoGenerated: true },
        { id: 'cf-7', date: d(-1), type: 'income', category: 'Индивидуальные', amount: 3500, paymentMethod: 'Карта / СБП', description: 'Индивидуальная практика — Алина Халикова', clientId: 'cl-3', bookingId: 'bk-3', autoGenerated: true },
        { id: 'cf-8', date: d(-1), type: 'expense', category: 'Реклама и Instagram', amount: 1500, paymentMethod: 'Карта / СБП', description: 'Продвижение Reels + тест воронки', autoGenerated: false },
      ],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.slots) && Array.isArray(parsed.cashflow)) {
          if (!parsed.siteConfig) {
            parsed.siteConfig = JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
          } else {
            parsed.siteConfig = { ...DEFAULT_SITE_CONFIG, ...parsed.siteConfig };
          }
          if (!Array.isArray(parsed.plans) || parsed.plans.length === 0) {
            parsed.plans = JSON.parse(JSON.stringify(DEFAULT_PLANS));
          }
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return createSeedState();
  }

  let data = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }

  // ---------- UI состояние ----------
  const next7Days = Array.from({ length: 7 }, (_, i) => formatISO(addDays(new Date(), i)));

  const params = new URLSearchParams(window.location.search);
  const initialMode =
    window.location.hash === '#admin' || params.get('mode') === 'admin' ? 'admin' : 'client';
  const initialTab = ['schedule', 'subscriptions', 'cashflow', 'settings'].includes(params.get('tab'))
    ? params.get('tab')
    : 'schedule';

  const ui = {
    mode: initialMode, // 'client' | 'admin'
    clientDate: next7Days[0],
    clientFormat: 'all', // 'all' | 'group' | 'private'
    adminTab: initialTab, // 'schedule' | 'subscriptions' | 'cashflow' | 'settings'
    adminDateFilter: 'all',
    showAddSlot: false,
    showAddClient: false,
    clientSearch: '',
    cfFilter: 'all', // 'all' | 'income' | 'expense'
    showAddCf: false,
    cfFormType: 'expense',
    // Модалки
    bookingModal: null, // { slotId, name, phone, instagram, comment, paymentType, planId, paymentMethod, error, successMsg }
    sellSubModal: null, // { clientId, planId, paymentMethod }
  };

  const ai = {
    pin: (() => {
      try {
        return localStorage.getItem(AI_PIN_KEY) || '';
      } catch {
        return '';
      }
    })(),
    online: null, // null | true | false
    model: 'GPT-6.1-Sol',
    messages: [],
    loaded: false,
    sending: false,
    draft: '',
    error: null,
  };

  async function aiFetch(path, { method = 'GET', body = null, pin = ai.pin } = {}) {
    const headers = {};
    if (body !== null) headers['Content-Type'] = 'application/json';
    if (pin) headers['X-Editor-Pin'] = pin;
    const res = await fetch(`${AI_API_URL}${path}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(json.error || `Ошибка сервера (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return json;
  }

  async function initAiChat() {
    try {
      const health = await aiFetch('/health', { pin: '' });
      ai.online = Boolean(health.ok);
      ai.model = health.model || 'GPT-6.1-Sol';
      if (ai.pin) {
        const hist = await aiFetch('/history');
        ai.messages = hist.messages || [];
        ai.loaded = true;
        ai.error = null;
      }
    } catch (err) {
      if (err.status === 401) {
        ai.pin = '';
        try {
          localStorage.removeItem(AI_PIN_KEY);
        } catch {}
        ai.error = 'PIN-код изменился. Введите актуальный PIN.';
      } else {
        ai.online = false;
      }
    }
    if (ui.mode === 'admin' && ui.adminTab === 'settings') {
      render();
    }
  }

  async function sendAiMessage(text) {
    const msg = String(text || '').trim();
    if (!msg || ai.sending || !ai.pin) return;
    ai.sending = true;
    ai.error = null;
    ai.draft = '';
    ai.messages = [...ai.messages, { role: 'user', text: msg, ts: new Date().toISOString() }];
    render();
    scrollAiToBottom();

    try {
      const res = await aiFetch('/chat', { method: 'POST', body: { message: msg } });
      ai.messages = res.messages || [
        ...ai.messages,
        { role: 'assistant', text: res.reply, siteUpdated: res.siteUpdated, commit: res.commit },
      ];
      if (res.siteUpdated) {
        showToast('ИИ обновил сайт и отправил правки на GitHub Pages!');
      }
    } catch (err) {
      ai.error = err.message || 'Не удалось связаться с ИИ-помощником.';
    } finally {
      ai.sending = false;
      render();
      scrollAiToBottom();
    }
  }

  function scrollAiToBottom() {
    requestAnimationFrame(() => {
      const box = document.getElementById('aiMessagesBox');
      if (box) box.scrollTop = box.scrollHeight;
    });
  }

  function showToast(text) {
    const root = document.getElementById('toastRoot');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    root.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  // ---------- Бизнес-логика ----------
  function getActiveBookingsForSlot(slotId) {
    return data.bookings.filter((b) => b.slotId === slotId && b.status !== 'cancelled');
  }

  function findClientByPhone(phone) {
    const norm = normalizePhone(phone);
    if (norm.length < 7) return null;
    return data.clients.find((c) => normalizePhone(c.phone) === norm) || null;
  }

  function getActiveSub(clientId) {
    const today = formatISO(new Date());
    return (
      data.subscriptions.find(
        (s) => s.clientId === clientId && s.usedSessions < s.totalSessions && s.expiresAt >= today
      ) || null
    );
  }

  function performBooking(m) {
    const slot = data.slots.find((s) => s.id === m.slotId);
    if (!slot || slot.isCancelled) return { ok: false, error: 'Это занятие недоступно.' };

    const activeBookings = getActiveBookingsForSlot(slot.id);
    if (activeBookings.length >= slot.capacity) {
      return { ok: false, error: 'Свободных мест на это время уже нет.' };
    }
    if (!m.name.trim()) return { ok: false, error: 'Укажите, пожалуйста, ваше имя.' };
    if (normalizePhone(m.phone).length < 7) return { ok: false, error: 'Укажите корректный номер телефона.' };

    const todayIso = formatISO(new Date());
    const existing = findClientByPhone(m.phone);
    let client;

    if (existing) {
      client = {
        ...existing,
        name: m.name.trim() || existing.name,
        instagram: m.instagram.trim() || existing.instagram,
      };
      data.clients = data.clients.map((c) => (c.id === client.id ? client : c));
    } else {
      client = {
        id: uid('cl'),
        name: m.name.trim(),
        phone: m.phone.trim(),
        instagram: m.instagram.trim() || '',
        createdAt: todayIso,
      };
      data.clients = [client, ...data.clients];
    }

    if (activeBookings.some((b) => b.clientId === client.id)) {
      return { ok: false, error: 'Вы уже записаны на это занятие.' };
    }

    let subscriptionId = null;
    let amountPaid = 0;
    let message = 'Место забронировано!';
    let effectiveType = m.paymentType;

    if (effectiveType === 'subscription') {
      const sub = getActiveSub(client.id);
      if (!sub || slot.format !== 'group') {
        return { ok: false, error: 'Активный абонемент не найден. Выберите разовую оплату или новый абонемент.' };
      }
      sub.usedSessions += 1;
      subscriptionId = sub.id;
      const rem = sub.totalSessions - sub.usedSessions;
      message = `Запись подтверждена! Списано 1 занятие с абонемента (осталось ${rem}).`;
    } else if (effectiveType === 'new_subscription') {
      const plan = data.plans.find((p) => p.id === m.planId) || data.plans[0];
      const newSub = {
        id: uid('sub'),
        clientId: client.id,
        planId: plan.id,
        planName: plan.name,
        totalSessions: plan.sessions,
        usedSessions: 1,
        price: plan.price,
        purchasedAt: todayIso,
        expiresAt: formatISO(addDays(new Date(), plan.validDays)),
        paymentMethod: m.paymentMethod,
      };
      data.subscriptions.unshift(newSub);
      subscriptionId = newSub.id;
      amountPaid = plan.price;

      data.cashflow.unshift({
        id: uid('cf'),
        date: todayIso,
        type: 'income',
        category: 'Абонементы',
        amount: plan.price,
        paymentMethod: m.paymentMethod,
        description: `${plan.name} — ${client.name} (онлайн-запись)`,
        clientId: client.id,
        subscriptionId: newSub.id,
        autoGenerated: true,
      });
      message = `Оформлен ${plan.name.toLowerCase()} и бронь на занятие! Остаток: ${plan.sessions - 1} зан. Оплата автоматически учтена в ДДС.`;
    } else {
      amountPaid = slot.price;
      data.cashflow.unshift({
        id: uid('cf'),
        date: todayIso,
        type: 'income',
        category: slot.format === 'private' ? 'Индивидуальные' : 'Разовые занятия',
        amount: slot.price,
        paymentMethod: m.paymentMethod,
        description: `${slot.title} — ${client.name}`,
        clientId: client.id,
        autoGenerated: true,
      });
      message = `Запись подтверждена! Оплата ${formatRub(slot.price)} автоматически отражена в ДДС.`;
    }

    data.bookings.unshift({
      id: uid('bk'),
      slotId: slot.id,
      clientId: client.id,
      clientName: client.name,
      clientPhone: client.phone,
      paymentType: effectiveType,
      subscriptionId,
      amountPaid,
      paymentMethod: m.paymentMethod,
      status: 'confirmed',
      createdAt: todayIso,
      comment: m.comment.trim() || '',
    });

    saveState();
    return { ok: true, message };
  }

  function updateBookingStatus(bookingId, newStatus) {
    const b = data.bookings.find((x) => x.id === bookingId);
    if (!b || b.status === newStatus) return;

    if (b.status !== 'cancelled' && newStatus === 'cancelled' && b.subscriptionId) {
      const sub = data.subscriptions.find((s) => s.id === b.subscriptionId);
      if (sub) {
        sub.usedSessions = Math.max(0, sub.usedSessions - 1);
        showToast('Запись отменена, 1 занятие возвращено на абонемент');
      }
    } else if (b.status === 'cancelled' && newStatus !== 'cancelled' && b.subscriptionId) {
      const sub = data.subscriptions.find((s) => s.id === b.subscriptionId);
      if (sub) {
        sub.usedSessions = Math.min(sub.totalSessions, sub.usedSessions + 1);
        showToast('Запись восстановлена, списано 1 занятие');
      }
    } else if (newStatus === 'attended') {
      showToast(`${b.clientName} — отмечена явка`);
    }

    b.status = newStatus;
    saveState();
    render();
  }

  // ---------- Рендер клиентской части ----------
  function renderClientView() {
    const daySlots = data.slots
      .filter((s) => s.date === ui.clientDate && !s.isCancelled)
      .filter((s) => (ui.clientFormat === 'all' ? true : s.format === ui.clientFormat))
      .sort((a, b) => a.time.localeCompare(b.time));

    const daysHtml = next7Days
      .map((iso) => {
        const { weekday, day, month } = formatDayShort(iso);
        const freeWindows = data.slots.filter((s) => {
          if (s.date !== iso || s.isCancelled) return false;
          return s.capacity - getActiveBookingsForSlot(s.id).length > 0;
        }).length;

        return `
          <button type="button" class="day-card ${ui.clientDate === iso ? 'active' : ''}" data-select-day="${iso}">
            <div class="day-wd">${weekday}</div>
            <div class="day-num">${day}</div>
            <div class="day-month">${month}</div>
            <span class="day-count ${freeWindows === 0 ? 'empty' : ''}">
              ${freeWindows > 0 ? pluralWindows(freeWindows) : 'нет'}
            </span>
          </button>
        `;
      })
      .join('');

    const slotsHtml =
      daySlots.length === 0
        ? `<div class="card-panel" style="text-align:center; padding:32px;">
             <div style="font-weight:600; margin-bottom:4px;">На этот день свободных окошек по фильтру нет</div>
             <div style="font-size:13px; color:var(--muted);">Выберите соседний день или переключите фильтр «Все».</div>
           </div>`
        : daySlots
            .map((slot) => {
              const booked = getActiveBookingsForSlot(slot.id).length;
              const left = Math.max(0, slot.capacity - booked);
              const isFull = left === 0;
              const fillPct = slot.capacity > 0 ? Math.round((booked / slot.capacity) * 100) : 100;
              return `
                <div class="slot-card ${slot.format === 'private' ? 'is-private' : ''} ${isFull ? 'is-full' : ''}">
                  <div class="slot-left">
                    <div class="slot-time-box">
                      <div class="slot-time">${esc(slot.time)}</div>
                      <div class="slot-dur">${slot.durationMin} мин</div>
                    </div>
                    <div>
                      <div class="slot-badges">
                        <span class="badge ${slot.format === 'private' ? 'badge-clay' : 'badge-sage'}">
                          ${slot.format === 'private' ? 'Индивидуально' : 'Группа'}
                        </span>
                        <span class="badge badge-soft">${esc(slot.level)}</span>
                      </div>
                      <h3 class="slot-title">${esc(slot.title)}</h3>
                      <div class="slot-meta">
                        <span class="slot-meta-item">${ICONS.pin} ${esc(slot.location)}</span>
                        <span class="slot-meta-item">${ICONS.users} ${isFull ? 'Все места заняты' : `Свободно ${left} из ${slot.capacity}`}</span>
                      </div>
                      ${
                        slot.format === 'group'
                          ? `<div class="spots-bar" title="Заполнено ${booked} из ${slot.capacity}"><i style="width:${fillPct}%;"></i></div>`
                          : ''
                      }
                    </div>
                  </div>
                  <div class="slot-right">
                    <div>
                      <div class="slot-price">${formatRub(slot.price)}</div>
                      ${slot.format === 'group' ? '<div class="slot-price-note">или по абонементу</div>' : ''}
                    </div>
                    <button type="button" class="btn btn-primary" ${isFull ? 'disabled' : ''} data-open-booking="${slot.id}">
                      ${isFull ? 'Мест нет' : 'Забронировать'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('');

    const cfg = data.siteConfig;
    const nextOpenSlot = data.slots
      .filter((s) => !s.isCancelled && s.date >= next7Days[0] && s.capacity - getActiveBookingsForSlot(s.id).length > 0)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];

    const plansHtml = data.plans
      .map(
        (p) => `
        <div class="plan-card ${p.badge ? 'featured' : ''}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span style="font-size:12px; font-weight:700; color:var(--sage);">${p.sessions} занятий</span>
              ${p.badge ? `<span class="badge badge-clay">${esc(p.badge)}</span>` : ''}
            </div>
            <div class="plan-price">${formatRub(p.price)}</div>
            <div class="plan-desc">${esc(getPlanDesc(p))}</div>
          </div>
          <div class="plan-foot">Оформляется прямо при записи на слот</div>
        </div>
      `
      )
      .join('');

    const tagsHtml = (cfg.heroTags || [])
      .filter(Boolean)
      .map((t) => `<span class="hero-tag">${esc(t)}</span>`)
      .join('');

    const ornamentSvg = `
      <svg class="hero-ornament" viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="1">
        <circle cx="120" cy="120" r="96" />
        <circle cx="120" cy="120" r="68" stroke-dasharray="4 6" />
        <path d="M120 24 C144 68, 144 172, 120 216 C96 172, 96 68, 120 24 Z" />
        <path d="M24 120 C68 96, 172 96, 216 120 C172 144, 68 144, 24 120 Z" />
      </svg>
    `;

    return `
      <div class="container fade-in">
        <section class="hero" style="${cfg.showBonus || nextOpenSlot ? '' : 'grid-template-columns:1fr;'}">
          ${ornamentSvg}
          <div class="hero-main">
            <div>
              ${cfg.heroBadge ? `<div class="hero-badge">${ICONS.spark} ${esc(cfg.heroBadge)}</div>` : ''}
              <h1>${esc(cfg.heroTitle)}</h1>
              <p>${esc(cfg.heroDescription)}</p>
            </div>
            <div class="hero-tags">${tagsHtml}</div>
          </div>
          ${
            cfg.showBonus || nextOpenSlot
              ? `<div class="hero-side">
                  ${
                    nextOpenSlot
                      ? `<div class="hero-next">
                          <div class="hero-next-label"><span class="live-dot"></span> Ближайшее окошко</div>
                          <div class="hero-next-title">${esc(nextOpenSlot.title)}</div>
                          <div class="hero-next-meta tnum">${formatDateLong(nextOpenSlot.date)} · ${esc(nextOpenSlot.time)}</div>
                          <button type="button" class="hero-next-btn" data-open-booking="${nextOpenSlot.id}">Записаться в 2 клика →</button>
                        </div>`
                      : ''
                  }
                  ${
                    cfg.showBonus
                      ? `<div class="hero-bonus">
                          <div class="hero-bonus-title">${ICONS.gift} ${esc(cfg.bonusTitle)}</div>
                          <p>${esc(cfg.bonusText)}</p>
                          ${cfg.instagram ? `<div class="hero-bonus-ig">${ICONS.ig} ${esc(cfg.instagram)}</div>` : ''}
                        </div>`
                      : ''
                  }
                </div>`
              : ''
          }
        </section>

        <section>
          <div class="section-head">
            <div>
              <h2>Свободные окошки</h2>
              <p class="section-sub">Нажмите на удобное время, чтобы забронировать слот</p>
            </div>
            <div class="pills">
              <button type="button" class="pill-btn ${ui.clientFormat === 'all' ? 'active' : ''}" data-client-format="all">Все</button>
              <button type="button" class="pill-btn ${ui.clientFormat === 'group' ? 'active' : ''}" data-client-format="group">Группы</button>
              <button type="button" class="pill-btn ${ui.clientFormat === 'private' ? 'active' : ''}" data-client-format="private">Индивидуально</button>
            </div>
          </div>

          <div class="days-strip">${daysHtml}</div>
          <div class="day-heading">${ICONS.calendar} ${formatDateLong(ui.clientDate)}</div>
          <div class="slot-list">${slotsHtml}</div>
        </section>

        <section style="margin-top:34px;">
          <div class="section-head">
            <div>
              <h2>Абонементы на групповые практики</h2>
              <p class="section-sub">Остаток занятий списывается автоматически при каждой записи</p>
            </div>
          </div>
          <div class="plans-grid">${plansHtml}</div>
        </section>
      </div>
    `;
  }

  // ---------- Рендер админки ----------
  function renderAdminSchedule() {
    const uniqueDates = Array.from(new Set(data.slots.map((s) => s.date))).sort();
    const filteredSlots = (
      ui.adminDateFilter === 'all' ? data.slots : data.slots.filter((s) => s.date === ui.adminDateFilter)
    )
      .slice()
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    const byDate = new Map();
    for (const s of filteredSlots) {
      if (!byDate.has(s.date)) byDate.set(s.date, []);
      byDate.get(s.date).push(s);
    }

    const chipsHtml = [
      `<button type="button" class="chip ${ui.adminDateFilter === 'all' ? 'active' : ''}" data-admin-date="all">Все дни (${data.slots.length})</button>`,
      ...uniqueDates.map((d) => {
        const cnt = data.bookings.filter(
          (b) => b.status !== 'cancelled' && data.slots.some((s) => s.id === b.slotId && s.date === d)
        ).length;
        return `<button type="button" class="chip ${ui.adminDateFilter === d ? 'active' : ''}" data-admin-date="${d}">${formatDateLong(d).split(',')[0]} · ${cnt} чел</button>`;
      }),
    ].join('');

    const addSlotHtml = ui.showAddSlot
      ? `
        <form id="addSlotForm" class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong>Новое окошко в расписании</strong>
            <button type="button" class="btn btn-secondary btn-sm" data-toggle-add-slot>Закрыть</button>
          </div>
          <div class="form-grid-3" style="margin-bottom:12px;">
            <div class="field">
              <label>Название практики</label>
              <input class="input" name="title" list="practiceTemplatesList" value="${esc(data.siteConfig.practiceTemplates[0] || 'Хатха-йога')}" required />
              <datalist id="practiceTemplatesList">
                ${(data.siteConfig.practiceTemplates || []).map((t) => `<option value="${esc(t)}"></option>`).join('')}
              </datalist>
            </div>
            <div class="field">
              <label>Дата</label>
              <input class="input" type="date" name="date" value="${formatISO(new Date())}" required />
            </div>
            <div class="field">
              <label>Время</label>
              <input class="input" type="time" name="time" value="18:00" required />
            </div>
            <div class="field">
              <label>Формат</label>
              <select class="select" name="format">
                <option value="group">Групповое</option>
                <option value="private">Индивидуальное</option>
              </select>
            </div>
            <div class="field">
              <label>Цена (₽)</label>
              <input class="input" type="number" name="price" value="${data.siteConfig.defaultGroupPrice || 1200}" min="0" step="100" required />
            </div>
            <div class="field">
              <label>Мест / минут</label>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <input class="input" type="number" name="capacity" value="8" min="1" />
                <input class="input" type="number" name="durationMin" value="75" min="30" step="15" />
              </div>
            </div>
          </div>
          <div class="form-grid" style="margin-bottom:14px;">
            <div class="field">
              <label>Локация</label>
              <input class="input" name="location" value="${esc(data.siteConfig.defaultLocation || 'Студия «Воздух», зал 2')}" />
            </div>
            <div class="field">
              <label>Уровень</label>
              <select class="select" name="level">
                <option value="Для всех">Для всех</option>
                <option value="Начинающие">Начинающие</option>
                <option value="Средний">Средний</option>
              </select>
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button type="submit" class="btn btn-primary btn-sm">Сохранить окошко</button>
          </div>
        </form>
      `
      : '';

    const groupsHtml = Array.from(byDate.entries())
      .map(([dateIso, slots]) => {
        const cards = slots
          .map((slot) => {
            const slotBookings = data.bookings.filter((b) => b.slotId === slot.id);
            const activeCount = slotBookings.filter((b) => b.status !== 'cancelled').length;

            const rowsHtml =
              slotBookings.length === 0
                ? `<div class="empty-box">Пока никто не записался на это время.</div>`
                : `<div class="bookings-box">${slotBookings
                    .map((b) => {
                      const sub = b.subscriptionId
                        ? data.subscriptions.find((s) => s.id === b.subscriptionId)
                        : null;
                      const payBadge = sub
                        ? `<span class="badge badge-sage">${ICONS.ticket} Абонемент (ост. ${sub.totalSessions - sub.usedSessions}/${sub.totalSessions})</span>`
                        : `<span class="badge badge-clay">Разово · ${formatRub(b.amountPaid)}</span>`;

                      return `
                        <div class="booking-row ${b.status === 'cancelled' ? 'cancelled' : ''}">
                          <div>
                            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                              <strong class="booking-name">${esc(b.clientName)}</strong>
                              <span style="color:var(--muted); font-size:12px;">${esc(b.clientPhone)}</span>
                              ${payBadge}
                            </div>
                            ${b.comment ? `<div style="font-size:11px; color:var(--muted); margin-top:2px;">Комментарий: ${esc(b.comment)}</div>` : ''}
                          </div>
                          <div class="booking-actions">
                            <button type="button" class="status-btn ${b.status === 'attended' ? 'attended' : ''}" data-bk-status="${b.id}:attended">${ICONS.check} Пришёл</button>
                            <button type="button" class="status-btn ${b.status === 'noshow' ? 'noshow' : ''}" data-bk-status="${b.id}:noshow">Неявка</button>
                            ${
                              b.status === 'cancelled'
                                ? `<button type="button" class="status-btn" data-bk-status="${b.id}:confirmed">Вернуть</button>`
                                : `<button type="button" class="status-btn cancel" data-bk-status="${b.id}:cancelled" title="Отменить (занятие вернётся на абонемент)">Отмена</button>`
                            }
                          </div>
                        </div>
                      `;
                    })
                    .join('')}</div>`;

            return `
              <div class="admin-slot-card ${slot.isCancelled ? 'cancelled' : ''}">
                <div class="admin-slot-head">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <div class="slot-time-box" style="width:62px; padding:6px;">
                      <div class="slot-time" style="font-size:15px;">${esc(slot.time)}</div>
                    </div>
                    <div>
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <strong>${esc(slot.title)}</strong>
                        ${slot.isCancelled ? '<span class="badge badge-danger">Закрыт</span>' : ''}
                      </div>
                      <div style="font-size:12px; color:var(--muted);">
                        ${esc(slot.location)} · ${formatRub(slot.price)} · Записано <strong>${activeCount} из ${slot.capacity}</strong>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-toggle-slot="${slot.id}">
                    ${slot.isCancelled ? 'Вернуть слот' : 'Закрыть слот'}
                  </button>
                </div>
                ${rowsHtml}
              </div>
            `;
          })
          .join('');

        return `
          <div style="margin-bottom:20px;">
            <div class="day-heading">${ICONS.calendar} ${formatDateLong(dateIso)}</div>
            ${cards}
          </div>
        `;
      })
      .join('');

    return `
      <div class="toolbar">
        <div class="chip-scroll">${chipsHtml}</div>
        <button type="button" class="btn btn-primary btn-sm" data-toggle-add-slot>+ Добавить окошко</button>
      </div>
      ${addSlotHtml}
      ${groupsHtml}
    `;
  }

  function renderAdminSubscriptions() {
    const todayIso = formatISO(new Date());
    const q = ui.clientSearch.trim().toLowerCase();
    const filteredClients = data.clients.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (c.instagram || '').toLowerCase().includes(q)
      );
    });

    const totalSubsRevenue = data.subscriptions.reduce((s, x) => s + x.price, 0);
    const activeSubsCount = data.subscriptions.filter(
      (s) => s.usedSessions < s.totalSessions && s.expiresAt >= todayIso
    ).length;

    const addClientHtml = ui.showAddClient
      ? `
        <form id="addClientForm" class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong>Новый ученик</strong>
            <button type="button" class="btn btn-secondary btn-sm" data-toggle-add-client>Закрыть</button>
          </div>
          <div class="form-grid" style="margin-bottom:12px;">
            <input class="input" name="name" placeholder="Имя и фамилия *" required />
            <input class="input" name="phone" placeholder="Телефон *" required />
            <input class="input" name="instagram" placeholder="Instagram (@ник)" />
            <input class="input" name="note" placeholder="Заметка (уровень, пожелания)" />
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">Сохранить ученика</button>
          </div>
        </form>
      `
      : '';

    const cardsHtml = filteredClients
      .map((client) => {
        const clientSubs = data.subscriptions.filter((s) => s.clientId === client.id);
        const totalPaid = clientSubs.reduce((sum, s) => sum + s.price, 0);
        const activeSub = clientSubs.find(
          (s) => s.usedSessions < s.totalSessions && s.expiresAt >= todayIso
        );
        const rem = activeSub ? activeSub.totalSessions - activeSub.usedSessions : 0;
        const pct = activeSub ? Math.round((rem / activeSub.totalSessions) * 100) : 0;

        return `
          <div class="card-panel" style="margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong style="font-size:15px;">${esc(client.name)}</strong>
                  ${client.instagram ? `<span class="badge badge-soft">${esc(client.instagram)}</span>` : ''}
                </div>
                <div style="font-size:12px; color:var(--muted); margin-top:2px;">${esc(client.phone)}</div>
                ${client.note ? `<div style="font-size:12px; color:var(--muted-light); margin-top:4px;">${esc(client.note)}</div>` : ''}
              </div>
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="text-align:right;">
                  <div style="font-size:12px; color:var(--muted);">Оплачено абонементов: <strong>${clientSubs.length}</strong></div>
                  <div style="font-size:15px; font-weight:700;">${formatRub(totalPaid)}</div>
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-open-sell-sub="${client.id}">+ Абонемент</button>
              </div>
            </div>
            ${
              activeSub
                ? `
                  <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:10px 12px;">
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:12px; margin-bottom:6px;">
                      <strong style="color:var(--sage-text); display:inline-flex; align-items:center; gap:5px;">${ICONS.ticket} ${esc(activeSub.planName)}</strong>
                      <span style="color:var(--muted);">Осталось <strong>${rem}</strong> из ${activeSub.totalSessions} · до ${formatDateShort(activeSub.expiresAt)}</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
                  </div>
                `
                : `<div class="empty-box">Нет активного абонемента (ходит разово или абонемент закончился)</div>`
            }
          </div>
        `;
      })
      .join('');

    return `
      <div class="kpi-grid-3">
        <div class="kpi-card">
          <div class="kpi-label">Всего учеников</div>
          <div class="kpi-value">${data.clients.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Активных абонементов</div>
          <div class="kpi-value positive">${activeSubsCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Оплачено абонементов</div>
          <div class="kpi-value">${formatRub(totalSubsRevenue)}</div>
          <div class="kpi-note">Все продажи подтянуты в ДДС</div>
        </div>
      </div>

      <div class="toolbar">
        <input class="input" id="clientSearchInput" style="max-width:360px;" value="${esc(ui.clientSearch)}" placeholder="Поиск по имени, телефону или Instagram..." />
        <button type="button" class="btn btn-primary btn-sm" data-toggle-add-client>+ Новый ученик</button>
      </div>
      ${addClientHtml}
      ${cardsHtml}
    `;
  }

  function renderAdminCashflow() {
    let income = 0;
    let expense = 0;
    let autoIncome = 0;
    const catMap = {};

    for (const item of data.cashflow) {
      if (item.type === 'income') {
        income += item.amount;
        if (item.autoGenerated) autoIncome += item.amount;
      } else {
        expense += item.amount;
      }
      const key = `${item.type}|${item.category}`;
      if (!catMap[key]) catMap[key] = { type: item.type, category: item.category, amount: 0 };
      catMap[key].amount += item.amount;
    }

    const net = income - expense;
    const margin = income > 0 ? Math.round((net / income) * 100) : 0;

    const catsHtml = Object.values(catMap)
      .sort((a, b) => b.amount - a.amount)
      .map((c) => {
        const base = c.type === 'income' ? income : expense;
        const pct = base > 0 ? Math.round((c.amount / base) * 100) : 0;
        return `
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
              <span>${esc(c.category)}</span>
              <strong style="color:${c.type === 'income' ? 'var(--sage-text)' : 'var(--danger)'};">
                ${c.type === 'income' ? '+' : '−'}${formatRub(c.amount)} (${pct}%)
              </strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${c.type === 'expense' ? 'expense' : ''}" style="width:${pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');

    const addCfHtml = ui.showAddCf
      ? `
        <form id="addCfForm" class="card-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong>Новая операция ДДС</strong>
            <button type="button" class="btn btn-secondary btn-sm" data-toggle-add-cf>Закрыть</button>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
            <button type="button" class="btn btn-sm ${ui.cfFormType === 'expense' ? 'btn-primary' : 'btn-secondary'}" style="${ui.cfFormType === 'expense' ? 'background:var(--clay);' : ''}" data-cf-form-type="expense">Расход (−)</button>
            <button type="button" class="btn btn-sm ${ui.cfFormType === 'income' ? 'btn-primary' : 'btn-secondary'}" data-cf-form-type="income">Доход (+)</button>
          </div>
          <div class="form-grid" style="margin-bottom:12px;">
            <div class="field">
              <label>Статья ДДС</label>
              <select class="select" name="category">
                ${(ui.cfFormType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES)
                  .map((c) => `<option value="${c}">${c}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="field">
              <label>Сумма (₽) *</label>
              <input class="input" type="number" name="amount" min="1" placeholder="3000" required />
            </div>
            <div class="field">
              <label>Дата</label>
              <input class="input" type="date" name="date" value="${formatISO(new Date())}" required />
            </div>
            <div class="field">
              <label>Способ оплаты</label>
              <select class="select" name="paymentMethod">
                <option value="Карта / СБП">Карта / СБП</option>
                <option value="Наличные">Наличные</option>
              </select>
            </div>
          </div>
          <div class="field" style="margin-bottom:12px;">
            <label>Комментарий</label>
            <input class="input" name="description" placeholder="Например, аренда зала «Воздух»" />
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">Записать в ДДС</button>
          </div>
        </form>
      `
      : '';

    const list = (ui.cfFilter === 'all' ? data.cashflow : data.cashflow.filter((x) => x.type === ui.cfFilter))
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date));

    const rowsHtml = list
      .map(
        (item) => `
          <div class="cf-row">
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <div class="cf-icon ${item.type}">${item.type === 'income' ? ICONS.arrowDown : ICONS.arrowUp}</div>
              <div>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <strong style="font-size:14px;">${esc(item.description)}</strong>
                  ${item.autoGenerated ? `<span class="badge badge-sage">${ICONS.spark} Авто</span>` : ''}
                </div>
                <div style="font-size:12px; color:var(--muted); margin-top:2px;">
                  ${formatDateShort(item.date)} · ${esc(item.category)} · ${esc(item.paymentMethod)}
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="cf-amount ${item.type}">${item.type === 'income' ? '+' : '−'}${formatRub(item.amount)}</span>
              <button type="button" class="btn btn-secondary btn-sm" data-del-cf="${item.id}" title="Удалить">✕</button>
            </div>
          </div>
        `
      )
      .join('');

    const totalFlow = income + expense;
    const inShare = totalFlow > 0 ? Math.round((income / totalFlow) * 100) : 50;
    const outShare = totalFlow > 0 ? 100 - inShare : 50;

    return `
      <div class="kpi-grid-3">
        <div class="kpi-card">
          <div class="kpi-label"><span>Поступления (Доход)</span> ${ICONS.arrowDown}</div>
          <div class="kpi-value positive">+${formatRub(income)}</div>
          <div class="kpi-note">Авто из записей и абонементов: ${formatRub(autoIncome)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Выбытия (Расход)</span> ${ICONS.arrowUp}</div>
          <div class="kpi-value negative">−${formatRub(expense)}</div>
          <div class="kpi-note">Аренда, реклама, оборудование</div>
        </div>
        <div class="kpi-card dark">
          <div class="kpi-label"><span>Чистый денежный поток</span> ${ICONS.wallet}</div>
          <div class="kpi-value">${net >= 0 ? '+' : '−'}${formatRub(Math.abs(net))}</div>
          <div class="kpi-note">Рентабельность: ${margin}%</div>
        </div>
      </div>

      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-weight:700; font-size:14px;">Баланс и структура по статьям ДДС</div>
          <div style="font-size:12px; color:var(--muted);" class="tnum">Доходы ${inShare}% · Расходы ${outShare}%</div>
        </div>
        <div class="ratio-bar">
          <div class="ratio-in" style="width:${inShare}%;"></div>
          <div class="ratio-out" style="width:${outShare}%;"></div>
        </div>
        <div class="form-grid">${catsHtml}</div>
      </div>

      <div class="toolbar">
        <div class="pills">
          <button type="button" class="pill-btn ${ui.cfFilter === 'all' ? 'active' : ''}" data-cf-filter="all">Все (${data.cashflow.length})</button>
          <button type="button" class="pill-btn ${ui.cfFilter === 'income' ? 'active' : ''}" data-cf-filter="income">Поступления</button>
          <button type="button" class="pill-btn ${ui.cfFilter === 'expense' ? 'active' : ''}" data-cf-filter="expense">Расходы</button>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-toggle-add-cf>+ Добавить операцию ДДС</button>
      </div>

      ${addCfHtml}
      <div class="cf-list">${rowsHtml}</div>
    `;
  }

  function renderAiEditorCard() {
    const statusText =
      ai.online === false
        ? 'Сервер недоступен'
        : ai.sending
        ? `${ai.model} · вносит правки...`
        : `${ai.model} · изолированная сессия`;

    if (!ai.pin) {
      return `
        <div class="ai-card">
          <div class="ai-head">
            <div>
              <div style="display:flex; align-items:center; gap:8px; font-weight:700; font-size:16px;">
                ${ICONS.spark} Чат с ИИ-редактором сайта
              </div>
              <div style="font-size:12px; opacity:0.84; margin-top:2px;">
                Напишите словами, что поменять на сайте — ИИ сам внесёт правки и обновит страницу
              </div>
            </div>
            <div class="ai-status"><span class="live-dot" style="${ai.online === false ? 'background:#f59e9e; animation:none;' : ''}"></span> ${esc(statusText)}</div>
          </div>
          <div class="ai-body">
            <form id="aiPinForm" class="ai-pin-box">
              <div style="flex:1; min-width:200px;">
                <div style="font-weight:700; font-size:13.5px;">Введите PIN-код редактора</div>
                <div style="font-size:12px; color:var(--muted); margin-top:2px;">Нужен один раз на этом устройстве, чтобы посторонние не могли править сайт.</div>
              </div>
              <div style="display:flex; gap:8px; align-items:center;">
                <input class="input" type="password" name="pin" placeholder="PIN-код" style="width:130px;" required />
                <button type="submit" class="btn btn-primary btn-sm">Подключить ИИ</button>
              </div>
            </form>
            ${ai.error ? `<div class="error-box" style="margin-top:10px; margin-bottom:0;">${esc(ai.error)}</div>` : ''}
          </div>
        </div>
      `;
    }

    const msgsHtml =
      ai.messages.length === 0
        ? `<div class="ai-msg assistant">Привет, Алия! Напиши, что хочешь изменить на сайте — тексты, цвета, цены, новые блоки или расписание.</div>`
        : ai.messages
            .map(
              (m) => `
              <div class="ai-msg ${m.role === 'user' ? 'user' : 'assistant'}">
                <div>${esc(m.text)}</div>
                ${
                  m.siteUpdated
                    ? `<div class="ai-updated-bar">
                        <span>${ICONS.check} Изменения опубликованы (${esc(m.commit || 'ok')})</span>
                        <button type="button" class="btn btn-soft btn-sm" data-reload-page>Обновить страницу</button>
                      </div>`
                    : ''
                }
              </div>
            `
            )
            .join('');

    return `
      <div class="ai-card">
        <div class="ai-head">
          <div>
            <div style="display:flex; align-items:center; gap:8px; font-weight:700; font-size:16px;">
              ${ICONS.spark} Чат с ИИ-редактором сайта
            </div>
            <div style="font-size:12px; opacity:0.84; margin-top:2px;">
              Опишите правку своими словами — ИИ сам отредактирует код и выложит на сайт
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <div class="ai-status"><span class="live-dot" style="${ai.online === false ? 'background:#f59e9e; animation:none;' : ''}"></span> ${esc(statusText)}</div>
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.14); color:#fff; border:1px solid rgba(255,255,255,0.2);" data-ai-reset ${ai.sending ? 'disabled' : ''}>Новый диалог</button>
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.08); color:#fff;" data-ai-logout>Выйти</button>
          </div>
        </div>

        <div class="ai-body">
          <div class="ai-messages" id="aiMessagesBox">
            ${msgsHtml}
            ${
              ai.sending
                ? `<div class="ai-msg assistant" style="color:var(--muted);">ИИ читает сайт, вносит правку и публикует обновление… Обычно это занимает 15–40 секунд.</div>`
                : ''
            }
          </div>

          <div class="ai-suggestions">
            ${AI_SUGGESTIONS.map(
              (s) => `<button type="button" class="ai-chip" data-ai-suggest="${esc(s)}" ${ai.sending ? 'disabled' : ''}>${esc(s)}</button>`
            ).join('')}
          </div>

          ${ai.error ? `<div class="error-box">${esc(ai.error)}</div>` : ''}

          <form id="aiChatForm" class="ai-input-row">
            <input class="input" id="aiChatInput" name="message" value="${esc(ai.draft)}" placeholder="Например: добавь блок с отзывами или поменяй цену группового на 1 400 ₽..." ${ai.sending ? 'disabled' : ''} required />
            <button type="submit" class="btn btn-primary" ${ai.sending ? 'disabled' : ''}>
              ${ai.sending ? 'Работает...' : 'Отправить'}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  function renderAdminSettings() {
    const cfg = data.siteConfig;
    const themesHtml = THEMES.map(
      (t) => `
        <button type="button" class="theme-card ${cfg.theme === t.id ? 'active' : ''}" data-pick-theme="${t.id}">
          <div class="theme-swatches">
            <span class="theme-dot" style="background:${t.sage};"></span>
            <span class="theme-dot" style="background:${t.clay};"></span>
            <span class="theme-dot" style="background:${t.sageSoft};"></span>
          </div>
          <div style="font-size:13px; font-weight:700; color:var(--text);">${t.name}</div>
          <div style="font-size:11px; color:var(--muted); margin-top:2px;">${cfg.theme === t.id ? 'Выбрана сейчас' : 'Нажмите, чтобы применить'}</div>
        </button>
      `
    ).join('');

    const plansEditHtml = data.plans
      .map(
        (p, idx) => `
          <div class="plan-edit-row">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="font-size:13px;">Тариф #${idx + 1} · ${esc(getPlanDesc(p))}</strong>
              ${
                data.plans.length > 1
                  ? `<button type="button" class="btn btn-danger-outline btn-sm" data-del-plan="${p.id}">Удалить</button>`
                  : ''
              }
            </div>
            <div class="form-grid-3" style="margin-bottom:8px;">
              <div class="field">
                <label>Название</label>
                <input class="input" data-plan-field="${p.id}:name" value="${esc(p.name)}" />
              </div>
              <div class="field">
                <label>Кол-во занятий</label>
                <input class="input" type="number" min="1" data-plan-field="${p.id}:sessions" value="${p.sessions}" />
              </div>
              <div class="field">
                <label>Цена (₽)</label>
                <input class="input" type="number" min="0" step="100" data-plan-field="${p.id}:price" value="${p.price}" />
              </div>
            </div>
            <div class="form-grid">
              <div class="field">
                <label>Срок действия (дней)</label>
                <input class="input" type="number" min="1" data-plan-field="${p.id}:validDays" value="${p.validDays}" />
              </div>
              <div class="field">
                <label>Метка на карточке (необязательно)</label>
                <input class="input" data-plan-field="${p.id}:badge" value="${esc(p.badge || '')}" placeholder="Например, Популярный или Хит" />
              </div>
            </div>
          </div>
        `
      )
      .join('');

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
        <div style="font-size:13px; color:var(--muted);">
          Здесь Алия может править сайт двумя способами: написать ИИ-помощнику словами или изменить тексты, цвета и тарифы вручную ниже.
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-preview-client>Посмотреть как клиент →</button>
      </div>

      ${renderAiEditorCard()}

      <div class="card-panel">
        <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:15px; margin-bottom:12px;">${ICONS.palette} Цветовая тема сайта</div>
        <div class="theme-grid">${themesHtml}</div>
      </div>

      <form id="siteConfigForm" class="card-panel">
        <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:15px; margin-bottom:14px;">${ICONS.edit} Тексты витрины и контакты</div>
        <div class="form-grid" style="margin-bottom:12px;">
          <div class="field">
            <label>Название в шапке</label>
            <input class="input" name="brandTitle" value="${esc(cfg.brandTitle)}" required />
          </div>
          <div class="field">
            <label>Заголовок на баннере</label>
            <input class="input" name="heroTitle" value="${esc(cfg.heroTitle)}" required />
          </div>
          <div class="field">
            <label>Короткий бейдж над заголовком</label>
            <input class="input" name="heroBadge" value="${esc(cfg.heroBadge)}" />
          </div>
          <div class="field">
            <label>Ник в Instagram</label>
            <input class="input" name="instagram" value="${esc(cfg.instagram)}" placeholder="@aliya.yoga" />
          </div>
        </div>

        <div class="field" style="margin-bottom:12px;">
          <label>Описание о себе и практиках</label>
          <textarea class="textarea" name="heroDescription">${esc(cfg.heroDescription)}</textarea>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>Теги под описанием (через запятую)</label>
          <input class="input" name="heroTags" value="${esc((cfg.heroTags || []).join(', '))}" placeholder="Студия «Воздух», Онлайн Zoom, Коврики в зале" />
        </div>

        <label class="switch-row">
          <span style="display:inline-flex; align-items:center; gap:7px;">${ICONS.gift} Показывать блок «Бонус подписчикам из Instagram»</span>
          <input type="checkbox" name="showBonus" ${cfg.showBonus ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--sage);" />
        </label>

        <div class="form-grid" style="margin-bottom:16px;">
          <div class="field">
            <label>Заголовок блока бонуса</label>
            <input class="input" name="bonusTitle" value="${esc(cfg.bonusTitle)}" />
          </div>
          <div class="field">
            <label>Текст бонуса</label>
            <input class="input" name="bonusText" value="${esc(cfg.bonusText)}" />
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:15px; margin:18px 0 12px; padding-top:14px; border-top:1px solid var(--border);">${ICONS.sliders} Студия и настройки новых окошек</div>
        <div class="form-grid-3" style="margin-bottom:12px;">
          <div class="field">
            <label>Адрес / зал по умолчанию</label>
            <input class="input" name="defaultLocation" value="${esc(cfg.defaultLocation)}" />
          </div>
          <div class="field">
            <label>Базовая цена группы (₽)</label>
            <input class="input" type="number" name="defaultGroupPrice" value="${cfg.defaultGroupPrice}" min="0" step="100" />
          </div>
          <div class="field">
            <label>Базовая цена индив. (₽)</label>
            <input class="input" type="number" name="defaultPrivatePrice" value="${cfg.defaultPrivatePrice}" min="0" step="100" />
          </div>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>Шаблоны направлений (каждое с новой строки — появятся подсказками при добавлении слота)</label>
          <textarea class="textarea" name="practiceTemplates">${esc((cfg.practiceTemplates || []).join('\n'))}</textarea>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="submit" class="btn btn-primary">Сохранить изменения сайта</button>
        </div>
      </form>

      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <div>
            <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:15px;">${ICONS.ticket} Редактор тарифов и абонементов</div>
            <div style="font-size:12px; color:var(--muted);">Изменения сразу обновятся на витрине и в окне бронирования</div>
          </div>
          <button type="button" class="btn btn-soft btn-sm" data-add-plan>+ Добавить тариф</button>
        </div>
        ${plansEditHtml}
      </div>

      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:15px;">${ICONS.download} Резервная копия настроек и базы</div>
            <div style="font-size:12px; color:var(--muted);">Можно сохранить файл на телефон/ноутбук или перенести на другое устройство</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" data-export-json>${ICONS.download} Скачать JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ${ICONS.upload} Загрузить JSON
              <input type="file" id="importJsonInput" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminView() {
    const todayIso = formatISO(new Date());
    const todaySlots = data.slots.filter((s) => s.date === todayIso && !s.isCancelled);
    const todayIds = new Set(todaySlots.map((s) => s.id));
    const todayBookings = data.bookings.filter((b) => b.status !== 'cancelled' && todayIds.has(b.slotId)).length;
    const activeSubs = data.subscriptions.filter((s) => s.usedSessions < s.totalSessions && s.expiresAt >= todayIso).length;
    const income = data.cashflow.filter((c) => c.type === 'income').reduce((s, c) => s + c.amount, 0);
    const expense = data.cashflow.filter((c) => c.type === 'expense').reduce((s, c) => s + c.amount, 0);

    let tabContent = '';
    if (ui.adminTab === 'schedule') tabContent = renderAdminSchedule();
    else if (ui.adminTab === 'subscriptions') tabContent = renderAdminSubscriptions();
    else if (ui.adminTab === 'cashflow') tabContent = renderAdminCashflow();
    else tabContent = renderAdminSettings();

    return `
      <div class="container-wide fade-in">
        <div class="admin-header">
          <div>
            <div class="admin-kicker">Кабинет преподавателя · Пилот (без входа)</div>
            <h1>Управление студией</h1>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-reset-demo>${ICONS.reset} Сбросить демо</button>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label"><span>Записей сегодня</span> ${ICONS.calendar}</div>
            <div class="kpi-value">${todayBookings}</div>
            <div class="kpi-note">на ${todaySlots.length} занятиях</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label"><span>Активные абонементы</span> ${ICONS.ticket}</div>
            <div class="kpi-value">${activeSubs}</div>
            <div class="kpi-note">из ${data.clients.length} учеников</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label"><span>Поступления ДДС</span> ${ICONS.arrowDown}</div>
            <div class="kpi-value positive">${formatRub(income)}</div>
            <div class="kpi-note">подтянуто автоматически</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label"><span>Чистый остаток</span> ${ICONS.wallet}</div>
            <div class="kpi-value">${formatRub(income - expense)}</div>
            <div class="kpi-note">доход минус расходы</div>
          </div>
        </div>

        <div class="tabs">
          <button type="button" class="tab-btn ${ui.adminTab === 'schedule' ? 'active' : ''}" data-admin-tab="schedule">${ICONS.calendar} Записи и расписание</button>
          <button type="button" class="tab-btn ${ui.adminTab === 'subscriptions' ? 'active' : ''}" data-admin-tab="subscriptions">${ICONS.ticket} Клиенты и абонементы</button>
          <button type="button" class="tab-btn ${ui.adminTab === 'cashflow' ? 'active' : ''}" data-admin-tab="cashflow">${ICONS.wallet} ДДС (Финансы)</button>
          <button type="button" class="tab-btn ${ui.adminTab === 'settings' ? 'active' : ''}" data-admin-tab="settings">${ICONS.sliders} Редактор сайта</button>
        </div>

        ${tabContent}
      </div>
    `;
  }

  // ---------- Модалки ----------
  function renderModals() {
    const root = document.getElementById('modalRoot');

    if (ui.bookingModal) {
      const m = ui.bookingModal;
      const slot = data.slots.find((s) => s.id === m.slotId);
      if (!slot) {
        root.innerHTML = '';
        return;
      }

      const left = Math.max(0, slot.capacity - getActiveBookingsForSlot(slot.id).length);
      const matched = findClientByPhone(m.phone);
      const activeSub = matched ? getActiveSub(matched.id) : null;
      const canUseSub = Boolean(activeSub && slot.format === 'group');
      const selectedPlan = data.plans.find((p) => p.id === m.planId) || data.plans[0];
      const totalToPay =
        m.paymentType === 'subscription' && canUseSub
          ? 0
          : m.paymentType === 'new_subscription'
          ? selectedPlan.price
          : slot.price;

      if (m.successMsg) {
        root.innerHTML = `
          <div class="modal-backdrop" data-close-modal>
            <div class="modal" onclick="event.stopPropagation()">
              <div class="modal-head">
                <div>
                  <h3 style="margin:0; font-size:26px;">Вы записаны!</h3>
                </div>
                <button type="button" class="close-btn" data-close-modal>×</button>
              </div>
              <div class="modal-body" style="text-align:center;">
                <div style="font-size:40px; margin-bottom:8px;">🌿</div>
                <p style="font-size:14px; color:var(--sage-text); font-weight:600; margin:0 0 16px;">${esc(m.successMsg)}</p>
                <div class="card-panel" style="text-align:left; font-size:13px;">
                  <div><strong>Практика:</strong> ${esc(slot.title)}</div>
                  <div><strong>Когда:</strong> ${formatDateLong(slot.date)}, ${esc(slot.time)}</div>
                  <div><strong>Где:</strong> ${esc(slot.location)}</div>
                </div>
                <p style="font-size:12px; color:var(--muted); margin-bottom:16px;">
                  Запись сразу появилась в админке Алии. Переключитесь на «Админ Алии» вверху, чтобы увидеть её в расписании и ДДС.
                </p>
                <button type="button" class="btn btn-primary" style="width:100%;" data-close-modal>Готово</button>
              </div>
            </div>
          </div>
        `;
        return;
      }

      root.innerHTML = `
        <div class="modal-backdrop" data-close-modal>
          <div class="modal" onclick="event.stopPropagation()">
            <div class="modal-head">
              <div>
                <div style="font-size:11px; font-weight:700; text-transform:uppercase; color:var(--sage);">
                  ${slot.format === 'private' ? 'Индивидуально' : 'Групповая практика'} · свободно ${left}
                </div>
                <h3 style="margin:2px 0 4px; font-size:26px; line-height:1.1;">${esc(slot.title)}</h3>
                <div style="font-size:12px; color:var(--muted);">
                  ${formatDateLong(slot.date)} · ${esc(slot.time)} (${slot.durationMin} мин) · ${esc(slot.location)}
                </div>
              </div>
              <button type="button" class="close-btn" data-close-modal>×</button>
            </div>

            <form id="bookingForm" class="modal-body">
              <div class="demo-hint">
                <span>Уже есть абонемент? Введите телефон — он найдётся сам.</span>
                <button type="button" style="border:0; background:none; color:var(--sage); font-weight:700; cursor:pointer; text-decoration:underline; flex-shrink:0;" data-fill-demo>
                  Демо: Динара
                </button>
              </div>

              <div class="form-grid" style="margin-bottom:10px;">
                <div class="field">
                  <label>Ваше имя *</label>
                  <input class="input" name="name" value="${esc(m.name)}" placeholder="Например, Анна" required />
                </div>
                <div class="field">
                  <label>Телефон (WhatsApp / TG) *</label>
                  <input class="input" name="phone" type="tel" value="${esc(m.phone)}" placeholder="+7 999 123-45-67" required />
                </div>
              </div>

              ${
                matched
                  ? `<div class="recognized-box">
                      <strong>Узнали вас, ${esc(matched.name)}!</strong><br/>
                      ${
                        activeSub
                          ? `Активный абонемент: <strong>${esc(activeSub.planName)}</strong> — осталось ${activeSub.totalSessions - activeSub.usedSessions} из ${activeSub.totalSessions} занятий.`
                          : 'Активного абонемента сейчас нет.'
                      }
                    </div>`
                  : ''
              }

              <div style="font-size:12px; font-weight:600; color:var(--muted); margin:12px 0 6px;">Как оплатить практику</div>

              ${
                canUseSub
                  ? `<label class="radio-card ${m.paymentType === 'subscription' ? 'selected' : ''}">
                      <input type="radio" name="paymentType" value="subscription" ${m.paymentType === 'subscription' ? 'checked' : ''} />
                      <div style="flex:1;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px;">
                          <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.ticket} Списать с абонемента</span>
                          <span style="color:var(--sage-text);">0 ₽</span>
                        </div>
                        <div style="font-size:12px; color:var(--muted);">Останется ${activeSub.totalSessions - activeSub.usedSessions - 1} из ${activeSub.totalSessions} занятий</div>
                      </div>
                    </label>`
                  : ''
              }

              <label class="radio-card ${m.paymentType === 'single' ? 'selected' : ''}">
                <input type="radio" name="paymentType" value="single" ${m.paymentType === 'single' ? 'checked' : ''} />
                <div style="flex:1;">
                  <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px;">
                    <span>Разовая оплата</span>
                    <span>${formatRub(slot.price)}</span>
                  </div>
                  <div style="font-size:12px; color:var(--muted);">Оплата сразу отразится в ДДС Алии</div>
                </div>
              </label>

              ${
                slot.format === 'group'
                  ? `<label class="radio-card ${m.paymentType === 'new_subscription' ? 'selected' : ''}">
                      <input type="radio" name="paymentType" value="new_subscription" ${m.paymentType === 'new_subscription' ? 'checked' : ''} />
                      <div style="flex:1;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px;">
                          <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.spark} Купить абонемент + записаться</span>
                          <span style="color:var(--clay-text); font-size:12px;">выгоднее до 30%</span>
                        </div>
                        ${
                          m.paymentType === 'new_subscription'
                            ? `<div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
                                ${data.plans.map(
                                  (p) => `
                                    <button type="button" data-pick-plan="${p.id}" style="text-align:left; padding:9px 11px; border-radius:10px; border:1px solid ${m.planId === p.id ? 'var(--sage)' : 'var(--border)'}; background:${m.planId === p.id ? '#fff' : 'var(--bg)'}; cursor:pointer;">
                                      <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
                                        <span>${esc(p.name)}</span>
                                        <span>${formatRub(p.price)}</span>
                                      </div>
                                      <div style="font-size:11px; color:var(--muted);">${esc(getPlanDesc(p))}</div>
                                    </button>
                                  `
                                ).join('')}
                              </div>`
                            : ''
                        }
                      </div>
                    </label>`
                  : ''
              }

              ${
                !(m.paymentType === 'subscription' && canUseSub)
                  ? `<div style="margin:12px 0;">
                      <div style="font-size:12px; font-weight:600; color:var(--muted); margin-bottom:6px;">Способ оплаты</div>
                      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                        ${['Карта / СБП', 'Наличные']
                          .map(
                            (pm) => `<button type="button" data-pick-pm="${pm}" class="btn btn-sm ${m.paymentMethod === pm ? 'btn-primary' : 'btn-secondary'}">${pm}</button>`
                          )
                          .join('')}
                      </div>
                    </div>`
                  : ''
              }

              <div class="form-grid" style="margin:12px 0 14px;">
                <div class="field">
                  <label>Instagram (по желанию)</label>
                  <input class="input" name="instagram" value="${esc(m.instagram)}" placeholder="@ваш_ник" />
                </div>
                <div class="field">
                  <label>Комментарий Алие</label>
                  <input class="input" name="comment" value="${esc(m.comment)}" placeholder="Например, первый раз" />
                </div>
              </div>

              ${m.error ? `<div class="error-box">${esc(m.error)}</div>` : ''}

              <button type="submit" class="btn btn-primary" style="width:100%; padding:13px;">
                Подтвердить запись ${totalToPay > 0 ? `· ${formatRub(totalToPay)}` : ''}
              </button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    if (ui.sellSubModal) {
      const sm = ui.sellSubModal;
      const client = data.clients.find((c) => c.id === sm.clientId);
      if (!client) {
        root.innerHTML = '';
        return;
      }

      root.innerHTML = `
        <div class="modal-backdrop" data-close-modal>
          <div class="modal" onclick="event.stopPropagation()">
            <div class="modal-head">
              <div>
                <h3 style="margin:0; font-size:26px;">Оформить абонемент</h3>
                <div style="font-size:12px; color:var(--muted); margin-top:2px;">Ученик: <strong>${esc(client.name)}</strong> · оплата сразу уйдёт в ДДС</div>
              </div>
              <button type="button" class="close-btn" data-close-modal>×</button>
            </div>
            <form id="sellSubForm" class="modal-body">
              <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
                ${data.plans.map(
                  (p) => `
                    <button type="button" data-sell-plan="${p.id}" style="text-align:left; padding:12px; border-radius:14px; border:1px solid ${sm.planId === p.id ? 'var(--sage)' : 'var(--border)'}; background:${sm.planId === p.id ? '#eef4f0' : '#fff'}; cursor:pointer;">
                      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:14px;">
                        <span>${esc(p.name)}</span>
                        <span>${formatRub(p.price)}</span>
                      </div>
                      <div style="font-size:12px; color:var(--muted);">${esc(getPlanDesc(p))}</div>
                    </button>
                  `
                ).join('')}
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:16px;">
                ${['Карта / СБП', 'Наличные']
                  .map(
                    (pm) => `<button type="button" data-sell-pm="${pm}" class="btn btn-sm ${sm.paymentMethod === pm ? 'btn-primary' : 'btn-secondary'}">${pm}</button>`
                  )
                  .join('')}
              </div>

              <button type="submit" class="btn btn-primary" style="width:100%; padding:13px;">Оформить и зачислить в ДДС</button>
            </form>
          </div>
        </div>
      `;
      return;
    }

    root.innerHTML = '';
  }

  // ---------- Главный рендер ----------
  function render() {
    applyTheme(data.siteConfig.theme);
    const brandTitleEl = document.querySelector('.brand-title');
    if (brandTitleEl) brandTitleEl.textContent = data.siteConfig.brandTitle || 'Йога с Алиёй';
    document.title = `${data.siteConfig.brandTitle || 'Йога с Алиёй'} — Онлайн-запись и кабинет преподавателя`;

    const brandSub = document.getElementById('brandSub');
    brandSub.textContent = ui.mode === 'client' ? 'Онлайн-запись' : 'Кабинет преподавателя';

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === ui.mode);
    });

    const appRoot = document.getElementById('appRoot');
    appRoot.innerHTML = ui.mode === 'client' ? renderClientView() : renderAdminView();
    renderModals();
  }

  // ---------- Делегирование событий ----------
  document.addEventListener('click', (e) => {
    const target = e.target.closest('button, [data-close-modal]');
    if (!target) return;

    if (target.matches('.mode-btn')) {
      ui.mode = target.dataset.mode;
      render();
      return;
    }

    if (target.dataset.selectDay) {
      ui.clientDate = target.dataset.selectDay;
      render();
      return;
    }

    if (target.dataset.clientFormat) {
      ui.clientFormat = target.dataset.clientFormat;
      render();
      return;
    }

    if (target.dataset.openBooking) {
      ui.bookingModal = {
        slotId: target.dataset.openBooking,
        name: '',
        phone: '',
        instagram: '',
        comment: '',
        paymentType: 'single',
        planId: (data.plans[1] || data.plans[0]).id,
        paymentMethod: 'Карта / СБП',
        error: null,
        successMsg: null,
      };
      renderModals();
      return;
    }

    if (target.hasAttribute('data-close-modal')) {
      ui.bookingModal = null;
      ui.sellSubModal = null;
      render();
      return;
    }

    if (target.hasAttribute('data-fill-demo') && ui.bookingModal) {
      const slot = data.slots.find((s) => s.id === ui.bookingModal.slotId);
      ui.bookingModal.name = 'Динара Сафина';
      ui.bookingModal.phone = '+7 917 245-18-90';
      ui.bookingModal.instagram = '@dinara.saf';
      if (slot && slot.format === 'group') {
        ui.bookingModal.paymentType = 'subscription';
      }
      ui.bookingModal.error = null;
      renderModals();
      return;
    }

    if (target.dataset.pickPlan && ui.bookingModal) {
      ui.bookingModal.planId = target.dataset.pickPlan;
      renderModals();
      return;
    }

    if (target.dataset.pickPm && ui.bookingModal) {
      ui.bookingModal.paymentMethod = target.dataset.pickPm;
      renderModals();
      return;
    }

    if (target.dataset.adminTab) {
      ui.adminTab = target.dataset.adminTab;
      render();
      if (ui.adminTab === 'settings' && !ai.loaded) {
        initAiChat();
      }
      return;
    }

    if (target.dataset.adminDate) {
      ui.adminDateFilter = target.dataset.adminDate;
      render();
      return;
    }

    if (target.hasAttribute('data-toggle-add-slot')) {
      ui.showAddSlot = !ui.showAddSlot;
      render();
      return;
    }

    if (target.dataset.toggleSlot) {
      const s = data.slots.find((x) => x.id === target.dataset.toggleSlot);
      if (s) {
        s.isCancelled = !s.isCancelled;
        saveState();
        showToast(s.isCancelled ? 'Слот закрыт для записи' : 'Слот снова открыт');
        render();
      }
      return;
    }

    if (target.dataset.bkStatus) {
      const [id, status] = target.dataset.bkStatus.split(':');
      updateBookingStatus(id, status);
      return;
    }

    if (target.hasAttribute('data-toggle-add-client')) {
      ui.showAddClient = !ui.showAddClient;
      render();
      return;
    }

    if (target.dataset.openSellSub) {
      ui.sellSubModal = {
        clientId: target.dataset.openSellSub,
        planId: (data.plans[1] || data.plans[0]).id,
        paymentMethod: 'Карта / СБП',
      };
      renderModals();
      return;
    }

    if (target.dataset.sellPlan && ui.sellSubModal) {
      ui.sellSubModal.planId = target.dataset.sellPlan;
      renderModals();
      return;
    }

    if (target.dataset.sellPm && ui.sellSubModal) {
      ui.sellSubModal.paymentMethod = target.dataset.sellPm;
      renderModals();
      return;
    }

    if (target.dataset.cfFilter) {
      ui.cfFilter = target.dataset.cfFilter;
      render();
      return;
    }

    if (target.hasAttribute('data-toggle-add-cf')) {
      ui.showAddCf = !ui.showAddCf;
      render();
      return;
    }

    if (target.dataset.cfFormType) {
      ui.cfFormType = target.dataset.cfFormType;
      render();
      return;
    }

    if (target.dataset.delCf) {
      data.cashflow = data.cashflow.filter((x) => x.id !== target.dataset.delCf);
      saveState();
      showToast('Операция удалена из ДДС');
      render();
      return;
    }

    if (target.hasAttribute('data-reset-demo')) {
      data = createSeedState();
      saveState();
      showToast('Демо-данные восстановлены');
      render();
      return;
    }

    if (target.dataset.pickTheme) {
      data.siteConfig.theme = target.dataset.pickTheme;
      saveState();
      showToast('Цветовая тема применена');
      render();
      return;
    }

    if (target.hasAttribute('data-preview-client')) {
      ui.mode = 'client';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.hasAttribute('data-add-plan')) {
      data.plans.push({
        id: uid('plan'),
        name: 'Новый абонемент',
        sessions: 6,
        price: 6000,
        validDays: 45,
        badge: '',
      });
      saveState();
      showToast('Тариф добавлен');
      render();
      return;
    }

    if (target.dataset.delPlan) {
      if (data.plans.length <= 1) return;
      data.plans = data.plans.filter((p) => p.id !== target.dataset.delPlan);
      saveState();
      showToast('Тариф удалён');
      render();
      return;
    }

    if (target.hasAttribute('data-reload-page')) {
      window.location.reload();
      return;
    }

    if (target.dataset.aiSuggest) {
      sendAiMessage(target.dataset.aiSuggest);
      return;
    }

    if (target.hasAttribute('data-ai-logout')) {
      ai.pin = '';
      ai.messages = [];
      ai.loaded = false;
      ai.error = null;
      try {
        localStorage.removeItem(AI_PIN_KEY);
      } catch {}
      showToast('Вы вышли из ИИ-редактора');
      render();
      return;
    }

    if (target.hasAttribute('data-ai-reset')) {
      if (ai.sending) return;
      ai.sending = true;
      ai.error = null;
      render();
      aiFetch('/reset', { method: 'POST', body: {} })
        .then((res) => {
          ai.messages = res.messages || [];
          showToast('Начат новый чистый диалог с GPT-6.1-Sol');
        })
        .catch((err) => {
          ai.error = err.message || 'Не удалось сбросить диалог';
        })
        .finally(() => {
          ai.sending = false;
          render();
        });
      return;
    }

    if (target.hasAttribute('data-export-json')) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `yoga-aliya-backup-${formatISO(new Date())}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Резервная копия скачана');
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'aiChatInput') {
      ai.draft = el.value;
      return;
    }
    if (el.id === 'clientSearchInput') {
      ui.clientSearch = el.value;
      const pos = el.selectionStart;
      render();
      const nextEl = document.getElementById('clientSearchInput');
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
      return;
    }

    if (ui.bookingModal && el.closest('#bookingForm')) {
      const name = el.name;
      if (['name', 'phone', 'instagram', 'comment'].includes(name)) {
        ui.bookingModal[name] = el.value;
        if (name === 'phone') {
          const found = findClientByPhone(el.value);
          if (found) {
            if (!ui.bookingModal.name.trim()) ui.bookingModal.name = found.name;
            if (!ui.bookingModal.instagram.trim() && found.instagram) ui.bookingModal.instagram = found.instagram;
            const slot = data.slots.find((s) => s.id === ui.bookingModal.slotId);
            if (getActiveSub(found.id) && slot && slot.format === 'group') {
              ui.bookingModal.paymentType = 'subscription';
            }
            const pos = el.selectionStart;
            renderModals();
            const phoneInput = document.querySelector('#bookingForm input[name="phone"]');
            if (phoneInput) {
              phoneInput.focus();
              phoneInput.setSelectionRange(pos, pos);
            }
          }
        }
      }
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'importJsonInput' && el.files && el.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (parsed && Array.isArray(parsed.slots) && Array.isArray(parsed.cashflow)) {
            parsed.siteConfig = { ...DEFAULT_SITE_CONFIG, ...(parsed.siteConfig || {}) };
            if (!Array.isArray(parsed.plans) || parsed.plans.length === 0) {
              parsed.plans = JSON.parse(JSON.stringify(DEFAULT_PLANS));
            }
            data = parsed;
            saveState();
            showToast('Данные и настройки загружены из файла');
            render();
          } else {
            showToast('Файл не похож на резервную копию приложения');
          }
        } catch {
          showToast('Не удалось прочитать JSON-файл');
        }
      };
      reader.readAsText(el.files[0]);
      return;
    }

    if (el.dataset && el.dataset.planField) {
      const [planId, field] = el.dataset.planField.split(':');
      const plan = data.plans.find((p) => p.id === planId);
      if (plan) {
        if (['sessions', 'price', 'validDays'].includes(field)) {
          plan[field] = Math.max(field === 'price' ? 0 : 1, Number(el.value) || 0);
        } else {
          plan[field] = el.value.trim();
        }
        saveState();
        showToast('Тариф обновлён');
        render();
      }
      return;
    }

    if (ui.bookingModal && el.closest('#bookingForm') && el.name === 'paymentType') {
      ui.bookingModal.paymentType = el.value;
      renderModals();
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;

    if (form.id === 'aiPinForm') {
      const fd = new FormData(form);
      const pinVal = String(fd.get('pin') || '').trim();
      if (!pinVal) return;
      ai.error = null;
      aiFetch('/verify-pin', { method: 'POST', body: { pin: pinVal }, pin: pinVal })
        .then(async () => {
          ai.pin = pinVal;
          try {
            localStorage.setItem(AI_PIN_KEY, pinVal);
          } catch {}
          const hist = await aiFetch('/history', { pin: pinVal });
          ai.messages = hist.messages || [];
          ai.loaded = true;
          ai.online = true;
          showToast('ИИ-помощник GPT-6.1-Sol подключён!');
          render();
          scrollAiToBottom();
        })
        .catch((err) => {
          ai.error = err.message || 'Неверный PIN-код';
          render();
        });
      return;
    }

    if (form.id === 'aiChatForm') {
      const fd = new FormData(form);
      const msg = String(fd.get('message') || '').trim();
      if (msg) sendAiMessage(msg);
      return;
    }

    if (form.id === 'siteConfigForm') {
      const fd = new FormData(form);
      const tagsRaw = String(fd.get('heroTags') || '');
      const templatesRaw = String(fd.get('practiceTemplates') || '');

      data.siteConfig = {
        ...data.siteConfig,
        brandTitle: String(fd.get('brandTitle') || 'Йога с Алиёй').trim(),
        heroTitle: String(fd.get('heroTitle') || 'Йога с Алиёй').trim(),
        heroBadge: String(fd.get('heroBadge') || '').trim(),
        instagram: String(fd.get('instagram') || '').trim(),
        heroDescription: String(fd.get('heroDescription') || '').trim(),
        heroTags: tagsRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        showBonus: fd.get('showBonus') === 'on',
        bonusTitle: String(fd.get('bonusTitle') || '').trim(),
        bonusText: String(fd.get('bonusText') || '').trim(),
        defaultLocation: String(fd.get('defaultLocation') || '').trim(),
        defaultGroupPrice: Math.max(0, Number(fd.get('defaultGroupPrice')) || 1200),
        defaultPrivatePrice: Math.max(0, Number(fd.get('defaultPrivatePrice')) || 3500),
        practiceTemplates: templatesRaw
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      saveState();
      showToast('Настройки сайта сохранены и применены!');
      render();
      return;
    }

    if (form.id === 'bookingForm' && ui.bookingModal) {
      const res = performBooking(ui.bookingModal);
      if (!res.ok) {
        ui.bookingModal.error = res.error;
        renderModals();
      } else {
        ui.bookingModal.error = null;
        ui.bookingModal.successMsg = res.message;
        render();
      }
      return;
    }

    if (form.id === 'addSlotForm') {
      const fd = new FormData(form);
      const format = fd.get('format');
      data.slots.push({
        id: uid('slot'),
        date: fd.get('date'),
        time: fd.get('time'),
        durationMin: Number(fd.get('durationMin')) || 75,
        title: String(fd.get('title') || '').trim(),
        format,
        location: String(fd.get('location') || 'Студия «Воздух»').trim(),
        capacity: format === 'private' ? 1 : Math.max(1, Number(fd.get('capacity')) || 8),
        price: Math.max(0, Number(fd.get('price')) || 1200),
        level: fd.get('level') || 'Для всех',
      });
      saveState();
      ui.showAddSlot = false;
      showToast('Новое окошко добавлено в расписание');
      render();
      return;
    }

    if (form.id === 'addClientForm') {
      const fd = new FormData(form);
      data.clients.unshift({
        id: uid('cl'),
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        instagram: String(fd.get('instagram') || '').trim(),
        note: String(fd.get('note') || '').trim(),
        createdAt: formatISO(new Date()),
      });
      saveState();
      ui.showAddClient = false;
      showToast('Ученик добавлен в базу');
      render();
      return;
    }

    if (form.id === 'sellSubForm' && ui.sellSubModal) {
      const { clientId, planId, paymentMethod } = ui.sellSubModal;
      const client = data.clients.find((c) => c.id === clientId);
      const plan = data.plans.find((p) => p.id === planId);
      if (client && plan) {
        const todayIso = formatISO(new Date());
        const newSub = {
          id: uid('sub'),
          clientId: client.id,
          planId: plan.id,
          planName: plan.name,
          totalSessions: plan.sessions,
          usedSessions: 0,
          price: plan.price,
          purchasedAt: todayIso,
          expiresAt: formatISO(addDays(new Date(), plan.validDays)),
          paymentMethod,
        };
        data.subscriptions.unshift(newSub);
        data.cashflow.unshift({
          id: uid('cf'),
          date: todayIso,
          type: 'income',
          category: 'Абонементы',
          amount: plan.price,
          paymentMethod,
          description: `${plan.name} — ${client.name}`,
          clientId: client.id,
          subscriptionId: newSub.id,
          autoGenerated: true,
        });
        saveState();
        ui.sellSubModal = null;
        showToast(`${plan.name} оформлен и зачислен в ДДС (+${formatRub(plan.price)})`);
        render();
      }
      return;
    }

    if (form.id === 'addCfForm') {
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      if (!amount || amount <= 0) return;
      const category = fd.get('category');
      data.cashflow.unshift({
        id: uid('cf'),
        date: fd.get('date'),
        type: ui.cfFormType,
        category,
        amount,
        paymentMethod: fd.get('paymentMethod'),
        description: String(fd.get('description') || '').trim() || category,
        autoGenerated: false,
      });
      saveState();
      ui.showAddCf = false;
      showToast('Операция добавлена в ДДС');
      render();
    }
  });

  render();
  if (ui.mode === 'admin' && ui.adminTab === 'settings') {
    initAiChat();
  }
})();
