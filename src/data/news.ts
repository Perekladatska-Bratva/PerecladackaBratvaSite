export interface NewsItem {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  urlLabel?: string;
  isExternal?: boolean;
}

/**
 * Ключові оновлення та релізи спілки з Telegram-каналу @PerekladatskaBratva.
 * Додавайте нові записи на початок списку.
 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'tg-157-p3r-update',
    date: '2026-08-24',
    tag: 'Persona 3 Reload',
    title: 'Оновлення прогресу Persona 3 Reload: 46% тексту та закриті блоки Тартару',
    summary:
      'Перекладено 46% тексту, 12% затверджено, локалізовано 13% текстур. Завершено запити й діалоги Елізабет, бойові репліки в Тартарі, шкільні лекції та частину розмов із торговцями.',
    url: 'https://t.me/PerekladatskaBratva/157',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-152-cassette-beasts-release',
    date: '2026-08-07',
    tag: 'Cassette Beasts',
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
    title: 'Локалізація Cassette Beasts вийшла у ранній доступ',
    summary:
      'Перша публічна збірка (100% перекладу, 52% затвердження) зʼявилася одночасно у Steam Workshop, GitHub Releases та LBK Launcher.',
    url: 'https://t.me/PerekladatskaBratva/150',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-146-p3r-tech',
    date: '2026-06-03',
    tag: 'Persona 3 Reload',
    title: 'Усунуто критичний виліт Persona 3 Reload та досягнуто 39% перекладу',
    summary:
      'Команда полагодила помилку, що спричиняла виліт гри, завдяки чому технічна збірка працює стабільно у форматі нативного перекладу без сторонніх програм.',
    url: 'https://t.me/PerekladatskaBratva/146',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-142-catherine-announce',
    date: '2026-05-29',
    tag: 'Catherine Classic',
    title: 'Офіційний анонс української локалізації Catherine Classic',
    summary:
      'Спільно з KartinX та Крапкою розпочато переклад ПК-версії гри від Atlus. Розібрано 255 текстових файлів BMD, формати текстур SP2 та створено власний мод-лоадер.',
    url: 'https://t.me/PerekladatskaBratva/142',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
  {
    id: 'tg-132-april-report',
    date: '2026-04-25',
    tag: 'Cassette Beasts',
    title: 'Завершено переклад тексту Cassette Beasts разом із DLC «Пірс невідомого»',
    summary:
      'Увесь текст Cassette Beasts перекладено та передано на вичитку, а в Persona 3 Reload завершено пролог і перші соціальні звʼязки.',
    image: '/images/news/april-progress.jpg',
    imageAlt: 'Квітневий звіт прогресу локалізацій Перекладацької Братви',
    url: 'https://t.me/PerekladatskaBratva/132',
    urlLabel: 'Читати в Telegram',
    isExternal: true,
  },
];
