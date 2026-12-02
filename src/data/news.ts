export interface NewsItem {
  id: string;
  date: string;
  tag: string;
  projectSlugs: string[];
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  urlLabel?: string;
  isExternal?: boolean;
}

/**
 * Повна хроніка новин та релізів спілки з Telegram-каналу @PerekladatskaBratva.
 * Додавайте нові записи на початок списку.
 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'tg-169-p3r-november',
    date: '2026-11-20',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Оновлення прогресу Persona 3 Reload: 61% тексту, 19% редактури та 20% текстур',
    summary:
      'Просунулися в перекладі сюжетних і побічних сцен, бойових повідомлень та інтерфейсу, а також завершили понад 966 реплік NPC. Підготовлено тестову збірку з локалізованими текстурами бойового меню, підвищення рівня та карткових нагород.',
    url: 'https://t.me/PerekladatskaBratva/169',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-157-p3r-update',
    date: '2026-08-24',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Оновлення прогресу Persona 3 Reload: 46% тексту та закриті блоки Тартару',
    summary:
      'Перекладено 46% тексту, 12% затверджено, локалізовано 13% текстур. Завершено запити й діалоги Елізабет, бойові репліки в Тартарі, шкільні лекції та значну частину розмов із торговцями.',
    url: 'https://t.me/PerekladatskaBratva/157',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-152-cassette-beasts-release',
    date: '2026-08-07',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts'],
    title: 'Повноцінний реліз дебютного проєкту спілки: Cassette Beasts українською',
    summary:
      'Після 7 місяців роботи переклад та редактура досягли 100%. Фінальна версія вже доступна для завантаження разом з окремим файлом локалізації досягнень Steam.',
    image: '/images/news/cassette-beasts-release.jpg',
    imageAlt: 'Повноцінний реліз української локалізації Cassette Beasts',
    url: 'https://t.me/PerekladatskaBratva/152',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-150-cassette-beasts-ea',
    date: '2026-06-25',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts'],
    title: 'Локалізація Cassette Beasts вийшла у ранній доступ',
    summary:
      'Перша публічна збірка (100% перекладу, 52% затвердження) зʼявилася одночасно у Steam Workshop, GitHub Releases та LBK Launcher і охоплює основний сюжет, інтерфейс, предмети та монстрів.',
    url: 'https://t.me/PerekladatskaBratva/150',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-146-p3r-tech',
    date: '2026-06-03',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Усунуто критичний виліт Persona 3 Reload та досягнуто 39% перекладу',
    summary:
      'Команда полагодила помилку, що спричиняла виліт гри, завдяки чому технічна збірка працює стабільно у форматі нативного перекладу без сторонніх програм (39% тексту, 7% редактури, 12% текстур).',
    url: 'https://t.me/PerekladatskaBratva/146',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-142-catherine-announce',
    date: '2026-05-29',
    tag: 'Catherine Classic',
    projectSlugs: ['catherine-classic'],
    title: 'Офіційний анонс української локалізації Catherine Classic',
    summary:
      'Спільно з KartinX та Krapka розпочато переклад ПК-версії гри від Atlus. Розібрано 255 текстових файлів BMD, два типи тексту в .exe, формати текстур SP2 та створено власний DLL мод-лоадер.',
    url: 'https://t.me/PerekladatskaBratva/142',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-132-april-report',
    date: '2026-04-25',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts', 'persona-3-reload'],
    title: 'Завершено переклад тексту Cassette Beasts та пролог Persona 3 Reload',
    summary:
      'Увесь текст Cassette Beasts включно з DLC «Пірс невідомого» перекладено й передано на вичитку, а в Persona 3 Reload завершено пролог та соціальні звʼязки Юко Нішівакі й президента Танаки.',
    image: '/images/news/april-progress.jpg',
    imageAlt: 'Квітневий звіт прогресу локалізацій Перекладацької Братви',
    url: 'https://t.me/PerekladatskaBratva/132',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-128-easter-update',
    date: '2026-04-12',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts', 'persona-3-reload'],
    title: 'Відновлення Cassette Beasts (67%) та новий редактор для Persona 3 Reload',
    summary:
      'Роботу над Cassette Beasts офіційно відновлено на позначці 67% тексту. До команди Persona 3 Reload приєднався редактор для фінальної вичитки, а на Crowdin уже перенесено перші 8% перекладу.',
    url: 'https://t.me/PerekladatskaBratva/128',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-123-cb-pause',
    date: '2026-02-26',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts'],
    title: 'Тимчасова пауза в роботі над Cassette Beasts',
    summary:
      'Через особисті справи автора перекладу проєкт тимчасово поставлено на паузу орієнтовно на місяць до відновлення активної роботи.',
    url: 'https://t.me/PerekladatskaBratva/123',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-122-p3r-recruit',
    date: '2026-02-26',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Великий набір у команду для локалізації Persona 3 Reload',
    summary:
      'Спілка оновила анкету та відкрила волонтерські вакансії перекладачів, редакторів, художників і технічних спеціалістів для прискорення роботи над великими проєктами.',
    url: 'https://t.me/PerekladatskaBratva/122',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-119-february-report',
    date: '2026-02-20',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts', 'persona-3-reload'],
    title: '60% тексту Cassette Beasts та переїзд Persona 3 Reload на Crowdin',
    summary:
      'У Cassette Beasts готово 60% тексту, поступово закриваються основні завдання й діалоги. Persona 3 Reload перенесено на Crowdin з паралельним виправленням старих помилок (39% прогресу).',
    url: 'https://t.me/PerekladatskaBratva/119',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-79-cb-announce',
    date: '2026-01-12',
    tag: 'Cassette Beasts',
    projectSlugs: ['cassette-beasts'],
    title: 'Офіційний анонс: Cassette Beasts українською',
    summary:
      'Спілка оголосила про роботу над локалізацією Cassette Beasts. На момент анонсу вже подолано 20% тексту, адаптовано українські шрифти та розпочато переклад ігрових текстур.',
    url: 'https://t.me/PerekladatskaBratva/79',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-66-new-year-p3r',
    date: '2025-12-31',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Новорічне оновлення щодо Persona 3 Reload та плани на 2026 рік',
    summary:
      'Попри навчальне навантаження, робота над локалізацією Persona 3 Reload продовжується. На 2026 рік спілка запланувала анонс двох нових проєктів і перший повноцінний реліз.',
    url: 'https://t.me/PerekladatskaBratva/66',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-61-p3r-milestone',
    date: '2025-10-14',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Перші 100 підписників та демонстрація текстур Persona 3 Reload',
    summary:
      'Telegram-канал спілки подолав першу віху у 100 підписників, а команда поділилася свіжим прогресом перекладу та виправлення ігрових текстур.',
    url: 'https://t.me/PerekladatskaBratva/61',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-43-p3r-channel-start',
    date: '2025-10-09',
    tag: 'Persona 3 Reload',
    projectSlugs: ['persona-3-reload'],
    title: 'Запуск Telegram-каналу спілки та старт звітів по Persona 3 Reload',
    summary:
      'Відкрито офіційний канал «Перекладацької Братви». Команда оголосила про переклад Persona 3 Reload на рівні 39-40% тексту та перехід до редактури й локалізації елементів інтерфейсу.',
    url: 'https://t.me/PerekladatskaBratva/43',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
];

export function getNewsForProject(slug: string): NewsItem[] {
  return NEWS_ITEMS.filter((item) => item.projectSlugs.includes(slug));
}
