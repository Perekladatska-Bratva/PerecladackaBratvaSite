import crowdinSnapshot from './crowdin-progress.json';

export type ProjectStatus = 'completed' | 'in-progress';

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectProgress {
  translation: number;
  approval?: number;
  updatedAt: string;
  source: 'manual' | 'crowdin';
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  steamAppId: number;
  dateLabel: string;
  dateValue: string;
  genre: string;
  platforms: string[];
  shortDescription: string;
  description: string;
  crowdinProjectId?: number;
  manualProgress: {
    translation: number;
    approval?: number;
    updatedAt: string;
  };
  contributorIds: string[];
  links: ProjectLink[];
}

export interface MysteryProject {
  id: string;
  label: string;
  note: string;
}

interface CrowdinEntry {
  translation: number;
  approval?: number;
  updatedAt: string;
}

const crowdinData = crowdinSnapshot as Record<string, CrowdinEntry>;

export function getSteamHeaderUrl(appId: number): string {
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`;
}

export function getProjectProgress(project: Project): ProjectProgress {
  const fetched = crowdinData[project.slug];
  if (fetched && typeof fetched.translation === 'number') {
    return {
      translation: fetched.translation,
      approval: fetched.approval,
      updatedAt: fetched.updatedAt,
      source: 'crowdin',
    };
  }
  return {
    ...project.manualProgress,
    source: 'manual',
  };
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Завершено',
  'in-progress': 'У розробці',
};

export const PROJECTS: Project[] = [
  {
    slug: 'cassette-beasts',
    title: 'Cassette Beasts',
    status: 'completed',
    steamAppId: 1321440,
    dateLabel: 'Дата релізу локалізації',
    dateValue: '2026',
    genre: 'RPG, Пригоди, Колекціонування істот',
    platforms: ['Steam', 'Epic Games', 'Windows', 'Linux'],
    shortDescription:
      'Повна українська локалізація у форматі Godot-мода: увесь текст гри, шрифти, текстури інтерфейсу та досягнення Steam.',
    description:
      'Фанатський українізатор до Cassette Beasts від спілки «Перекладацька Братва». Мод охоплює переклад понад 11 300 рядків тексту, адаптовані кириличні шрифти, перемальовані текстури касетного плеєра й кнопки злиття, а також окремий файл локалізації досягнень Steam.',
    manualProgress: {
      translation: 100,
      approval: 100,
      updatedAt: '2026-11-30',
    },
    contributorIds: ['temonchik', 'marta', 'inter360'],
    links: [
      {
        label: 'Steam Workshop',
        url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3750947342',
        primary: true,
      },
      {
        label: 'LBK Launcher',
        url: 'https://lbklauncher.com/open/cassette_beasts/perekladatska-bratva',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Perekladatska-Bratva/TranslationCassetteBeasts/releases/latest',
      },
      {
        label: 'Репозиторій GitHub',
        url: 'https://github.com/Perekladatska-Bratva/TranslationCassetteBeasts',
      },
      {
        label: 'Crowdin',
        url: 'https://uk.crowdin.com/project/cassete-beasts-ua',
      },
    ],
  },
  {
    slug: 'persona-3-reload',
    title: 'Persona 3 Reload',
    status: 'in-progress',
    steamAppId: 2161700,
    dateLabel: 'Старт роботи',
    dateValue: '2026',
    genre: 'JRPG, Соціальний симулятор',
    platforms: ['Windows', 'Linux'],
    shortDescription:
      'Українська локалізація масштабної JRPG: переклад BMD-діалогів і таблиць даних, перемальовані текстури, шрифти та власні інструменти пакування.',
    description:
      'Активний проєкт української локалізації Persona 3 Reload. Команда працює над перекладом усіх сюжетних діалогів, інтерфейсних таблиць, кириличних шрифтів та графічних текстур, використовуючи власний інструментарій імпорту й пакування ресурсів Unreal Engine.',
    manualProgress: {
      translation: 56,
      approval: 16,
      updatedAt: '2026-11-08',
    },
    contributorIds: [
      'temonchik',
      'inter360',
      'marta',
      'kartinx',
      'krapka',
      'baget',
      'fireol',
      'dimocracy',
      'herrdolnik',
      'hanabi',
    ],
    links: [
      {
        label: 'Репозиторій GitHub',
        url: 'https://github.com/Perekladatska-Bratva/Persona3ReloadUA',
        primary: true,
      },
      {
        label: 'Новини в Telegram',
        url: 'https://t.me/PerekladatskaBratva',
      },
    ],
  },
  {
    slug: 'catherine-classic',
    title: 'Catherine Classic',
    status: 'in-progress',
    steamAppId: 893180,
    dateLabel: 'Старт роботи',
    dateValue: '2026',
    genre: 'Головоломка, Пригоди, Психологічний трилер',
    platforms: ['Windows'],
    shortDescription:
      'Українська локалізація культової гри від Atlus: переклад сюжету, редактура, технічна адаптація та локалізація графіки.',
    description:
      'Робота над українським перекладом Catherine Classic триває у складі команди перекладачів, редакторів, художників і розробників інструментарію. Слідкуйте за оновленнями прогресу в нашому Telegram-каналі.',
    manualProgress: {
      translation: 15,
      approval: 0,
      updatedAt: '2026-11-30',
    },
    contributorIds: ['temonchik', 'marta', 'kartinx', 'krapka', 'baget', 'fireol'],
    links: [
      {
        label: 'Новини в Telegram',
        url: 'https://t.me/PerekladatskaBratva',
        primary: true,
      },
    ],
  },
];

export const MYSTERY_PROJECTS: MysteryProject[] = [
  {
    id: 'secret-1',
    label: 'Секретний проєкт #1',
    note: 'Деталі буде розкрито після анонсу',
  },
  {
    id: 'secret-2',
    label: 'Секретний проєкт #2',
    note: 'Деталі буде розкрито після анонсу',
  },
  {
    id: 'secret-3',
    label: 'Секретний проєкт #3',
    note: 'Деталі буде розкрито після анонсу',
  },
];

export function getProjectsForMember(memberId: string): Project[] {
  return PROJECTS.filter((project) => project.contributorIds.includes(memberId));
}
