export type SupporterCategory = 'financial' | 'contribution';

export interface Supporter {
  name: string;
  category: SupporterCategory;
  note?: string;
  link?: string;
}

/**
 * Список подяк для прокрутки внизу головної сторінки.
 * Просто додавайте нові записи у відповідну категорію:
 * - 'financial'    : фінансова підтримка (меценати / донатори)
 * - 'contribution' : внесок у проєкти (інструменти, тестування, ресурси, допомога)
 */
export const SUPPORTERS: Supporter[] = [
  // === Фінансова підтримка ===
  // Замініть або доповніть реальними іменами/ніками меценатів:
  {
    name: 'Підтримати на Donatello',
    category: 'financial',
    note: 'Ваше імʼя може бути тут',
    link: 'https://donatello.to/PerecladatskaBratva',
  },

  // === Внесок та допомога проєктам ===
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
    link: 'https://lbklauncher.com/open/cassette_beasts/perekladatska-bratva',
  },
  {
    name: 'Спільнота тестувальників',
    category: 'contribution',
    note: 'Баг-репорти та перевірка в грі',
  },
];

export const FINANCIAL_SUPPORTERS = SUPPORTERS.filter((item) => item.category === 'financial');
export const CONTRIBUTION_SUPPORTERS = SUPPORTERS.filter((item) => item.category === 'contribution');
