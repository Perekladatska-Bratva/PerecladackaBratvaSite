export interface CommunityLink {
  id: string;
  title: string;
  description: string;
  url: string | null;
  actionLabel: string;
  category: 'community' | 'support' | 'code';
}

export const COMMUNITY_LINKS: CommunityLink[] = [
  {
    id: 'telegram',
    title: 'Telegram-канал',
    description: 'Анонси релізів, новини перекладів та звʼязок зі спілкою',
    url: 'https://t.me/PerekladatskaBratva',
    actionLabel: '@PerekladatskaBratva',
    category: 'community',
  },
  {
    id: 'github',
    title: 'GitHub Organization',
    description: 'Відкриті репозиторії перекладів, інструменти та баг-трекер',
    url: 'https://github.com/Perekladatska-Bratva',
    actionLabel: 'Perekladatska-Bratva',
    category: 'code',
  },
  {
    id: 'donatello',
    title: 'Підтримати на Donatello',
    description: 'Добровільна підтримка спілки та майбутніх локалізацій',
    url: 'https://donatello.to/PerecladatskaBratva',
    actionLabel: 'donatello.to',
    category: 'support',
  },
  {
    id: 'youtube',
    title: 'YouTube',
    description: 'Трейлери та демонстрації українських локалізацій',
    url: null,
    actionLabel: 'Посилання додамо згодом',
    category: 'community',
  },
  {
    id: 'discord',
    title: 'Інший майданчик',
    description: 'Додатковий канал спільноти (плейсхолдер для майбутнього посилання)',
    url: null,
    actionLabel: 'Посилання додамо згодом',
    category: 'community',
  },
];
