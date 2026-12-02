export type SupporterCategory = 'financial' | 'contribution';

export interface SupporterExtraLink {
  label: string;
  url: string;
}

export interface Supporter {
  name: string;
  category: SupporterCategory;
  note?: string;
  link?: string;
  extraLinks?: SupporterExtraLink[];
}

/**
 * Список подяк для прокрутки внизу головної сторінки.
 * - 'financial'    : фінансова підтримка (меценати / донатори)
 * - 'contribution' : внесок у проєкти (логотип, інструменти, тестування, допомога)
 */
export const SUPPORTERS: Supporter[] = [
  // === Фінансова підтримка ===
  { name: 'Анонімні меценати', category: 'financial', note: '762 ₴' },
  { name: 'Владислав С.', category: 'financial', note: '350 ₴' },
  { name: 'Hikkigami', category: 'financial', note: '300 ₴' },
  { name: 'Владислав Д.', category: 'financial', note: '283 ₴' },
  { name: 'Микита Н.', category: 'financial', note: '250 ₴' },
  { name: 'Nuznhy', category: 'financial', note: '200 ₴' },
  { name: 'Денис С.', category: 'financial', note: '100 ₴' },
  { name: 'Олена А.', category: 'financial', note: '50 ₴' },
  { name: 'SigmaOhioRizzler', category: 'financial', note: '50 ₴' },
  { name: 'Dr. Eggballs', category: 'financial', note: '50 ₴' },
  { name: 'Владислав Н.', category: 'financial', note: '40 ₴' },
  { name: 'Jobitronik', category: 'financial', note: '40 ₴' },
  { name: 'Олександр Ж.', category: 'financial', note: '5 ₴' },

  // === Внесок та допомога проєктам ===
  {
    name: 'TitleChanQwerty',
    category: 'contribution',
    note: 'Логотип спілки',
    link: 'https://github.com/TitleChanQWERTY',
    extraLinks: [
      { label: 'GitHub', url: 'https://github.com/TitleChanQWERTY' },
      { label: 'X', url: 'https://x.com/titlechanqwerty' },
    ],
  },
  {
    name: 'Arficord',
    category: 'contribution',
    note: 'Допомога на початкових етапах спілки',
    link: 'https://arficord.vercel.app/',
    extraLinks: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/arficord/' },
      { label: 'Сайт', url: 'https://arficord.vercel.app/' },
    ],
  },
  {
    name: 'Genokiller',
    category: 'contribution',
    note: 'Тестування',
  },
  {
    name: 'PanVena',
    category: 'contribution',
    note: 'SteamAchievementLocalizer',
    link: 'https://github.com/PanVena/SteamAchievementLocalizer',
  },
  {
    name: 'hanabi',
    category: 'contribution',
    note: 'Переклад Persona 3 Reload',
  },
  {
    name: 'LBK Launcher',
    category: 'contribution',
    note: 'Дистрибуція локалізацій',
    link: 'https://lbklauncher.com/games?authors=%D0%9F%D0%B5%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%B4%D0%B0%D1%86%D1%8C%D0%BA%D0%B0+%D0%91%D1%80%D0%B0%D1%82%D0%B2%D0%B0',
  },
  {
    name: 'Спільнота тестувальників',
    category: 'contribution',
    note: 'Баг-репорти та перевірка в грі',
  },
];

export const FINANCIAL_SUPPORTERS = SUPPORTERS.filter((item) => item.category === 'financial');
export const CONTRIBUTION_SUPPORTERS = SUPPORTERS.filter((item) => item.category === 'contribution');
