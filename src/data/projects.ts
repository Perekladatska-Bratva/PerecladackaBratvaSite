import crowdinSnapshot from './crowdin-progress.json';
import { SITE_LINKS } from './links';
import { PUBLIC_TEAM, sortRoles, type RoleKey, type TeamMember } from './team';

export type ProjectStatus = 'completed' | 'in-progress';
export type TranslationType = 'fan' | 'official';

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectProgress {
  translation: number;
  approval?: number;
  fonts?: number;
  textures?: number;
  updatedAt: string;
  source: 'manual' | 'crowdin';
}

export interface ProjectContributor {
  memberId: string;
  roles: RoleKey[];
}

export interface InstallGuide {
  id: string;
  platform: string;
  store: string;
  status: 'available' | 'planned';
  actionUrl?: string;
  actionLabel?: string;
  steps: string[];
  note?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectVideo {
  youtubeId: string;
  url: string;
  title: string;
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  translationType: TranslationType;
  developer: string;
  publisher: string;
  releaseYear: number;
  startDate: string;
  releaseDate?: string;
  steamAppId: number;
  dateLabel: string;
  dateValue: string;
  genre: string;
  platforms: string[];
  shortDescription: string;
  description: string;
  accentColor?: string;
  manualProgress: {
    translation: number;
    approval?: number;
    fonts?: number;
    textures?: number;
    updatedAt: string;
  };
  screenshots?: ProjectScreenshot[];
  video?: ProjectVideo;
  contributors: ProjectContributor[];
  links: ProjectLink[];
  installGuides: InstallGuide[];
}

export interface MysteryProject {
  id: string;
  label: string;
  note: string;
}

export interface TeamRoleGroup {
  id: string;
  title: string;
  subtitle: string;
  members: Array<{
    member: TeamMember;
    roles: RoleKey[];
    projects: Project[];
  }>;
}

interface CrowdinEntry {
  translation?: number;
  approval?: number;
  textures?: number;
  updatedAt: string;
}

const crowdinData = crowdinSnapshot as Record<string, CrowdinEntry>;

export function getSteamHeaderUrl(appId: number): string {
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`;
}

export function getProjectProgress(project: Project): ProjectProgress {
  const fetched = crowdinData[project.slug];
  if (fetched) {
    const hasTranslation = typeof fetched.translation === 'number';
    const hasApproval = typeof fetched.approval === 'number';
    const hasTextures = typeof fetched.textures === 'number';

    if (hasTranslation || hasApproval || hasTextures) {
      return {
        translation: hasTranslation ? fetched.translation! : project.manualProgress.translation,
        approval: hasApproval ? fetched.approval : project.manualProgress.approval,
        fonts: project.manualProgress.fonts,
        textures: hasTextures ? fetched.textures : project.manualProgress.textures,
        updatedAt: fetched.updatedAt || project.manualProgress.updatedAt,
        source: 'crowdin',
      };
    }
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
    translationType: 'fan',
    accentColor: '#8a6ad4',
    developer: 'Bytten Studio',
    publisher: 'Raw Fury',
    releaseYear: 2023,
    startDate: '01.12.2025',
    releaseDate: '07.08.2026',
    steamAppId: 1321440,
    dateLabel: 'Дата релізу локалізації',
    dateValue: '07.08.2026',
    genre: 'RPG, Пригоди, Колекціонування істот',
    platforms: ['Windows, Linux (Steam, Epic Games)'],
    shortDescription:
      'Пригодницька RPG у відкритому світі, де ви записуєте монстрів на аудіокасети, перетворюєтеся на них у покрокових боях і поєднуєте форми у злиття.',
    description:
      'Ви опиняєтеся на віддаленому острові Новий Віррал, населеному дивовижними істотами й людьми, які шукають шлях додому. Записуйте монстрів на ретро-касети, перевтілюйтеся в них у тактичних покрокових боях, поєднуйте дві будь-які форми в унікальні злиття та досліджуйте відкритий світ разом із напарниками. Українська локалізація охоплює понад 11 300 рядків тексту включно з доповненням «Пірс невідомого» та досягненнями Steam.',
    manualProgress: {
      translation: 100,
      approval: 100,
      fonts: 100,
      textures: 100,
      updatedAt: '2026-11-30',
    },
    video: {
      youtubeId: '8gSQacCSmas',
      url: 'https://youtu.be/8gSQacCSmas',
      title: 'Демонстрація української локалізації Cassette Beasts',
    },
    screenshots: [
      {
        src: '/images/screenshots/cassette-beasts/1.jpeg',
        alt: 'Українська локалізація Cassette Beasts: мапа світу та меню гри',
      },
      {
        src: '/images/screenshots/cassette-beasts/2.jpeg',
        alt: 'Українська локалізація Cassette Beasts: ігровий процес і діалоги (кадр 2)',
      },
      {
        src: '/images/screenshots/cassette-beasts/3.jpeg',
        alt: 'Українська локалізація Cassette Beasts: інтерфейс і тексти (кадр 3)',
      },
      {
        src: '/images/screenshots/cassette-beasts/4.jpeg',
        alt: 'Українська локалізація Cassette Beasts: ігровий екран (кадр 4)',
      },
      {
        src: '/images/screenshots/cassette-beasts/5.jpeg',
        alt: 'Українська локалізація Cassette Beasts: локалізовані елементи гри (кадр 5)',
      },
    ],
    contributors: [
      { memberId: 'temonchik', roles: ['lead', 'dev', 'translator', 'editor', 'art'] },
      { memberId: 'marta', roles: ['translator', 'editor'] },
      { memberId: 'inter360', roles: ['tester'] },
    ],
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
    ],
    installGuides: [
      {
        id: 'pc-steam-workshop',
        platform: 'ПК',
        store: 'Steam Workshop',
        status: 'available',
        actionUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3750947342',
        actionLabel: 'Відкрити в Steam Workshop',
        steps: [
          'Перейдіть на сторінку українізатора в Steam Workshop і натисніть «Підписатися».',
          'Дочекайтеся автоматичного завантаження мода клієнтом Steam.',
          'Запустіть гру в режимі «Грати в Cassette Beasts With Mods» та оберіть українську мову в налаштуваннях.',
        ],
        note: 'Якщо одночасно встановлено версію зі Steam Workshop і вручну з GitHub, пріоритет має версія з GitHub.',
      },
      {
        id: 'pc-lbk-launcher',
        platform: 'ПК',
        store: 'LBK Launcher',
        status: 'available',
        actionUrl: 'https://lbklauncher.com/open/cassette_beasts/perekladatska-bratva',
        actionLabel: 'Відкрити в LBK Launcher',
        steps: [
          'Відкрийте сторінку перекладу в LBK Launcher.',
          'Натисніть встановлення та оберіть теку з встановленою грою Cassette Beasts.',
          'Запустіть гру з підтримкою модів і перемкніть мову інтерфейсу на українську.',
        ],
      },
      {
        id: 'pc-steam-manual',
        platform: 'ПК',
        store: 'Steam (вручну)',
        status: 'available',
        actionUrl: 'https://github.com/Perekladatska-Bratva/TranslationCassetteBeasts/releases/latest',
        actionLabel: 'Завантажити з GitHub Releases',
        steps: [
          'Завантажте останню версію архіву мода з розділу GitHub Releases.',
          'У Steam натисніть ПКМ на Cassette Beasts -> «Управління» -> «Переглянути локальні файли».',
          'У кореневій теці гри створіть теку «mods» (якщо її ще немає).',
          'Розпакуйте файл «ukranian_mod_vXX.XX.XX.pck» у теку «mods».',
          'Запустіть гру в режимі «Грати в Cassette Beasts With Mods» (ПКМ на гру -> «Властивості» -> «Вибрана опція запуску»).',
        ],
      },
      {
        id: 'pc-epic',
        platform: 'ПК',
        store: 'Epic Games',
        status: 'available',
        actionUrl: 'https://github.com/Perekladatska-Bratva/TranslationCassetteBeasts/releases/latest',
        actionLabel: 'Завантажити з GitHub Releases',
        steps: [
          'Завантажте останню версію архіву мода з розділу GitHub Releases.',
          'Відкрийте теку з встановленою грою Cassette Beasts та створіть у ній теку «mods».',
          'Розпакуйте файл «ukranian_mod_vXX.XX.XX.pck» у теку «mods».',
          'В Epic Games Launcher натисніть на три крапки біля гри -> «Керувати».',
          'Увімкніть додаткові параметри запуску та впишіть «-load-mods».',
        ],
      },
      {
        id: 'pc-steam-achievements',
        platform: 'ПК',
        store: 'Досягнення Steam',
        status: 'available',
        actionUrl: 'https://github.com/Perekladatska-Bratva/TranslationCassetteBeasts/releases/latest',
        actionLabel: 'Завантажити файл досягнень',
        steps: [
          'Завантажте файл «UserGameStatsSchema_1321440.bin» із розділу GitHub Releases.',
          'Для Windows скопіюйте файл у «C:\\Program Files (x86)\\Steam\\appcache\\stats».',
          'Для Linux / Steam Deck скопіюйте файл у «~/.steam/steam/appcache/stats».',
          'Повністю перезапустіть клієнт Steam, щоб оновити кеш досягнень.',
        ],
      },
      {
        id: 'pc-ms-store',
        platform: 'ПК',
        store: 'Microsoft Store',
        status: 'planned',
        steps: [
          'Інструкція встановлення для версії з Microsoft Store ще в процесі перевірки та буде додана згодом.',
        ],
      },
    ],
  },
  {
    slug: 'persona-3-reload',
    title: 'Persona 3 Reload',
    status: 'in-progress',
    translationType: 'fan',
    accentColor: '#1e78ff',
    developer: 'P-Studio, ATLUS',
    publisher: 'SEGA',
    releaseYear: 2024,
    startDate: '12.09.2024',
    steamAppId: 2161700,
    dateLabel: 'Старт роботи',
    dateValue: '12.09.2024',
    genre: 'JRPG, Соціальний симулятор',
    platforms: ['Windows, Linux (Steam)'],
    shortDescription:
      'Сучасний ремейк культової JRPG про школярів, які вдень живуть звичайним життям, а в приховану «Темну годину» досліджують вежу Тартар і бʼються з Тінями.',
    description:
      'Переведений у нову школу підліток відкриває в собі здатність пробуджувати Персону та приєднується до таємного загону СПВЗ. Щодня між навчанням, друзями й прогулянками містом на нього чекає прихована між днями «Темна година» - час, коли школа перетворюється на лабіринт Тартар, повний небезпечних Тіней. Поєднання глибокого сюжету, соціальних звʼязків і стильних покрокових боїв у повністю оновленій графіці.',
    manualProgress: {
      translation: 56,
      approval: 16,
      fonts: 100,
      textures: 20,
      updatedAt: '2026-11-08',
    },
    screenshots: [
      {
        src: '/images/screenshots/persona-3-reload/1.jpg',
        alt: 'Українська локалізація Persona 3 Reload: екран підвищення рівня та бойові характеристики',
      },
      {
        src: '/images/screenshots/persona-3-reload/2.jpg',
        alt: 'Українська локалізація Persona 3 Reload: ігровий кадр (2)',
      },
      {
        src: '/images/screenshots/persona-3-reload/3.jpg',
        alt: 'Українська локалізація Persona 3 Reload: ігровий кадр (3)',
      },
      {
        src: '/images/screenshots/persona-3-reload/4.jpg',
        alt: 'Українська локалізація Persona 3 Reload: ігровий кадр (4)',
      },
      {
        src: '/images/screenshots/persona-3-reload/5.jpg',
        alt: 'Українська локалізація Persona 3 Reload: ігровий кадр (5)',
      },
      {
        src: '/images/screenshots/persona-3-reload/6.jpg',
        alt: 'Українська локалізація Persona 3 Reload: ігровий кадр (6)',
      },
    ],
    contributors: [
      { memberId: 'temonchik', roles: ['lead', 'dev', 'translator', 'art', 'tester'] },
      { memberId: 'inter360', roles: ['dev', 'translator', 'tester'] },
      { memberId: 'marta', roles: ['translator', 'art', 'tester'] },
      { memberId: 'kartinx', roles: ['dev', 'art'] },
      { memberId: 'krapka', roles: ['editor'] },
      { memberId: 'baget', roles: ['editor'] },
      { memberId: 'fireol', roles: ['translator'] },
      { memberId: 'dimocracy', roles: ['translator'] },
      { memberId: 'herrdolnik', roles: ['translator'] },
      { memberId: 'hanabi', roles: ['former-translator'] },
    ],
    links: [
      {
        label: 'Репозиторій GitHub',
        url: 'https://github.com/Perekladatska-Bratva/Persona3ReloadUA',
        primary: true,
      },
      {
        label: 'Новини в Telegram',
        url: SITE_LINKS.telegram,
      },
    ],
    installGuides: [
      {
        id: 'p3r-pc-steam',
        platform: 'ПК',
        store: 'Steam (Windows / Linux)',
        status: 'planned',
        steps: [
          'Локалізація перебуває в активній розробці. Готовий комплект мода (.pak, .utoc, .ucas) та покрокова інструкція встановлення зʼявляться після релізу.',
        ],
      },
    ],
  },
  {
    slug: 'catherine-classic',
    title: 'Catherine Classic',
    status: 'in-progress',
    translationType: 'fan',
    accentColor: '#d92b4b',
    developer: 'ATLUS',
    publisher: 'SEGA',
    releaseYear: 2019,
    startDate: '05.02.2026',
    steamAppId: 893180,
    dateLabel: 'Старт роботи',
    dateValue: '05.02.2026',
    genre: 'Головоломка, Пригоди, Психологічний трилер',
    platforms: ['Windows, Linux (Steam)'],
    shortDescription:
      'Атмосферний психологічний трилер і головоломка від Atlus про вибір між стабільністю та спокусою, де нічні кошмари перетворюються на смертельні вежі з блоків.',
    description:
      'Вінсент Брукс опиняється на роздоріжжі між давньою дівчиною Кетрін, яка чекає на шлюб, і загадковою незнайомкою з таким самим імʼям. Щоночі його страхи та сумніви набувають форми смертельної головоломки: щоб дожити до ранку, потрібно видертися на вершину вежі з блоків, що постійно обвалюється.',
    manualProgress: {
      translation: 15,
      approval: 0,
      fonts: 100,
      textures: 0,
      updatedAt: '2026-11-30',
    },
    contributors: [
      { memberId: 'temonchik', roles: ['dev', 'translator', 'art'] },
      { memberId: 'kartinx', roles: ['dev', 'editor'] },
      { memberId: 'marta', roles: ['translator', 'editor'] },
      { memberId: 'krapka', roles: ['translator', 'editor'] },
      { memberId: 'fireol', roles: ['translator'] },
    ],
    links: [
      {
        label: 'Новини в Telegram',
        url: SITE_LINKS.telegram,
        primary: true,
      },
    ],
    installGuides: [
      {
        id: 'catherine-pc-steam',
        platform: 'ПК',
        store: 'Steam (Windows)',
        status: 'planned',
        steps: [
          'Локалізація перебуває в розробці. Файли українізатора та детальний гайд встановлення будуть опубліковані на цій сторінці після релізу.',
        ],
      },
    ],
  },

  /*
  === ШАБЛОН ДЛЯ ШВИДКОГО ДОДАВАННЯ НОВОГО ПРОЄКТУ ===
  Скопіюйте цей блок, розкоментуйте та заповніть поля. Сайт автоматично
  створить картку на головній, окрему сторінку /projects/<slug>/ та оновить
  список проєктів і ролей у відповідних учасників команди.

  {
    slug: 'new-game-slug',
    title: 'Назва гри',
    status: 'in-progress', // 'completed' або 'in-progress'
    steamAppId: 000000, // Steam AppID для автоматичної обкладинки
    dateLabel: 'Старт роботи', // або 'Дата релізу локалізації'
    dateValue: '2026',
    genre: 'Жанр гри',
    platforms: ['ПК (Steam, Windows)'],
    shortDescription: 'Короткий опис для картки на головній (1-2 речення).',
    description: 'Розгорнутий опис локалізації для сторінки проєкту.',
    // crowdinProjectId: 123456, // (опційно) для автооновлення прогресу з Crowdin
    manualProgress: {
      translation: 0,
      approval: 0,
      updatedAt: '2026-12-01',
    },
    contributors: [
      // Доступні ролі: 'lead' | 'dev' | 'art' | 'translator' | 'editor' | 'tester'
      { memberId: 'temonchik', roles: ['lead', 'translator'] },
    ],
    links: [
      { label: 'Репозиторій GitHub', url: 'https://github.com/Perekladatska-Bratva/...', primary: true },
    ],
    installGuides: [
      {
        id: 'new-game-pc-steam',
        platform: 'ПК',
        store: 'Steam',
        status: 'planned', // 'available' або 'planned'
        // actionUrl: 'https://...',
        // actionLabel: 'Завантажити',
        steps: [
          'Крок 1...',
          'Крок 2...',
        ],
        // note: 'Додаткова примітка (опційно)',
      },
    ],
  },
  */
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
  return PROJECTS.filter((project) =>
    project.contributors.some((contributor) => contributor.memberId === memberId),
  );
}

export function getMemberAggregatedRoles(memberId: string): RoleKey[] {
  const allRoles: RoleKey[] = [];
  for (const project of PROJECTS) {
    for (const contributor of project.contributors) {
      if (contributor.memberId === memberId) {
        allRoles.push(...contributor.roles);
      }
    }
  }
  return sortRoles(allRoles);
}

export function getTeamGroupsByRoleCount(): TeamRoleGroup[] {
  const enriched = PUBLIC_TEAM.map((member) => ({
    member,
    roles: getMemberAggregatedRoles(member.id),
    projects: getProjectsForMember(member.id),
  })).sort((a, b) => b.roles.length - a.roles.length || b.projects.length - a.projects.length);

  const groups: TeamRoleGroup[] = [
    {
      id: 'multi',
      title: 'Універсали (3+ ролі)',
      subtitle: 'Учасники, які поєднують одразу кілька напрямів розробки, перекладу, графіки та тестування',
      members: enriched.filter((entry) => entry.roles.length >= 3),
    },
    {
      id: 'dual',
      title: 'Два напрями (2 ролі)',
      subtitle: 'Поєднують переклад та редактуру або суміжні задачі',
      members: enriched.filter((entry) => entry.roles.length === 2),
    },
    {
      id: 'focused',
      title: 'Профільні спеціалісти (1 роль)',
      subtitle: 'Сфокусовані на перекладі або редактурі текстів',
      members: enriched.filter((entry) => entry.roles.length <= 1),
    },
  ];

  return groups.filter((group) => group.members.length > 0);
}
