import type { Lang } from './ui';
import type { Project, MysteryProject, InstallGuide } from '../data/projects';
import type { TeamMember, RoleKey } from '../data/team';
import type { FaqItem } from '../data/faq';
import type { SupportMethod } from '../data/support';
import type { Supporter } from '../data/supporters';
import type { IssueTypeOption } from '../data/report';

const ROLE_LABELS_EN: Record<RoleKey, string> = {
  lead: 'Project Lead',
  dev: 'Programmer',
  art: 'Artist',
  translator: 'Translator',
  editor: 'Editor',
  tester: 'Tester',
  'former-translator': 'Former Translator',
};

export function formatRoleLocalized(role: RoleKey, gender: 'm' | 'f', lang: Lang, ukFormatter: (r: RoleKey, g: 'm' | 'f') => string): string {
  if (lang === 'en') return ROLE_LABELS_EN[role];
  return ukFormatter(role, gender);
}

const PROJECT_EN: Record<
  string,
  {
    dateLabel: string;
    genre: string;
    shortDescription: string;
    description: string;
    videoTitle?: string;
    linkLabels?: Record<string, string>;
    installGuides?: Record<string, { store: string; actionLabel?: string; steps: string[]; note?: string }>;
  }
> = {
  'cassette-beasts': {
    dateLabel: 'Localization release',
    genre: 'RPG, Adventure, Creature Collector',
    shortDescription:
      'An open-world adventure RPG where you record monsters onto cassette tapes, transform into them in turn-based battles and fuse any two forms together.',
    description:
      'Stranded on the remote island of New Wirral, you record extraordinary monsters onto retro cassette tapes, transform into them during tactical turn-based battles, fuse any two forms into unique combinations and explore the world alongside your companions. Our Ukrainian localization covers over 11,300 lines of text including the Pier of the Unknown DLC and Steam achievements.',
    videoTitle: 'Ukrainian localization showcase for Cassette Beasts',
    linkLabels: {
      'Репозиторій GitHub': 'GitHub Repository',
    },
    installGuides: {
      'pc-steam-workshop': {
        store: 'Steam Workshop',
        actionLabel: 'Open in Steam Workshop',
        steps: [
          'Open the Ukrainian localization page in Steam Workshop and click Subscribe.',
          'Wait for Steam to automatically download the mod.',
          'Launch the game using "Play Cassette Beasts With Mods" and select Ukrainian in settings.',
        ],
        note: 'If both the Steam Workshop version and a manual GitHub release are installed, the GitHub version takes priority.',
      },
      'pc-lbk-launcher': {
        store: 'LBK Launcher',
        actionLabel: 'Open in LBK Launcher',
        steps: [
          'Open the localization page in LBK Launcher.',
          'Click Install and select your Cassette Beasts installation folder.',
          'Launch the game with mod support enabled and switch the language to Ukrainian.',
        ],
      },
      'pc-steam-manual': {
        store: 'Steam (manual)',
        actionLabel: 'Download from GitHub Releases',
        steps: [
          'Download the latest mod archive from GitHub Releases.',
          'In Steam, right-click Cassette Beasts -> Manage -> Browse local files.',
          'Create a "mods" folder in the game root directory if it does not exist.',
          'Extract the "ukranian_mod_vXX.XX.XX.pck" file into the "mods" folder.',
          'Launch the game via "Play Cassette Beasts With Mods".',
        ],
      },
      'pc-epic': {
        store: 'Epic Games',
        actionLabel: 'Download from GitHub Releases',
        steps: [
          'Download the latest mod archive from GitHub Releases.',
          'Open your Cassette Beasts folder and create a "mods" folder inside it.',
          'Extract "ukranian_mod_vXX.XX.XX.pck" into the "mods" folder.',
          'In Epic Games Launcher, click the three dots next to the game -> Manage.',
          'Enable Additional Command Line Arguments and enter "-load-mods".',
        ],
      },
      'pc-steam-achievements': {
        store: 'Steam Achievements',
        actionLabel: 'Download achievements file',
        steps: [
          'Download "UserGameStatsSchema_1321440.bin" from GitHub Releases.',
          'On Windows, copy the file to "C:\\Program Files (x86)\\Steam\\appcache\\stats".',
          'On Linux / Steam Deck, copy the file to "~/.steam/steam/appcache/stats".',
          'Fully restart Steam to refresh the achievements cache.',
        ],
      },
      'pc-ms-store': {
        store: 'Microsoft Store',
        steps: [
          'Installation instructions for the Microsoft Store version are currently being verified.',
        ],
      },
    },
  },
  'persona-3-reload': {
    dateLabel: 'Started work',
    genre: 'JRPG, Social Simulation',
    shortDescription:
      'A modern remake of the iconic JRPG about high school students living normal lives by day and exploring the Tartarus tower during the hidden Dark Hour.',
    description:
      'A transfer student awakens the power of Persona and joins the Specialized Extracurricular Execution Squad (SEES). Between classes, friendships and city life lies the hidden Dark Hour, when school transforms into the labyrinth of Tartarus filled with dangerous Shadows. Deep storytelling, social links and stylish turn-based combat rebuilt with modern visuals.',
  },
  'catherine-classic': {
    dateLabel: 'Started work',
    genre: 'Puzzle, Adventure, Psychological Thriller',
    shortDescription:
      'An atmospheric psychological thriller and puzzle game by Atlus about love, commitment and nightmares turned into collapsing block towers.',
    description:
      'Vincent Brooks finds himself torn between his long-time girlfriend Katherine, who is ready for marriage, and a mysterious woman with the same name. Every night his fears take the form of a deadly puzzle: to survive until morning, he must climb to the top of a constantly collapsing tower of blocks.',
  },
};

export function localizeProject(project: Project, lang: Lang): Project {
  if (lang === 'uk') return project;
  const en = PROJECT_EN[project.slug];
  if (!en) return project;

  const installGuides: InstallGuide[] = project.installGuides.map((g) => {
    const gEn = en.installGuides?.[g.id];
    if (!gEn) return g;
    return {
      ...g,
      platform: g.platform === 'ПК' ? 'PC' : g.platform,
      store: gEn.store,
      actionLabel: gEn.actionLabel ?? g.actionLabel,
      steps: gEn.steps,
      note: gEn.note ?? g.note,
    };
  });

  return {
    ...project,
    dateLabel: en.dateLabel,
    genre: en.genre,
    shortDescription: en.shortDescription,
    description: en.description,
    video: project.video
      ? { ...project.video, title: en.videoTitle ?? project.video.title }
      : undefined,
    links: project.links.map((l) => ({
      ...l,
      label: en.linkLabels?.[l.label] ?? l.label,
    })),
    installGuides,
  };
}

export function localizeMysteryProject(item: MysteryProject, lang: Lang): MysteryProject {
  if (lang === 'uk') return item;
  const num = item.id.replace('secret-', '');
  return {
    ...item,
    label: `Secret Project #${num}`,
    note: 'Details will be revealed after the official announcement',
  };
}

const TEAM_EN: Record<string, { name?: string; primaryRole: string; bio: string; about?: string[] }> = {
  temonchik: {
    primaryRole: 'Team Lead',
    bio: 'Project coordination, technical tools, translation and visual assets.',
    about: [
      'Somehow a programmer and tech guy got the urge to translate video games. Life is full of surprises...',
    ],
  },
  inter360: {
    primaryRole: 'Co-Lead',
    bio: 'Coordination, technical tasks, translation and QA testing.',
    about: ['I got kidnapped by a white van and told to translate Persona.'],
  },
  marta: {
    name: 'Marta',
    primaryRole: 'Artist',
    bio: 'In-game texture localization, UI graphics, translation and editing.',
  },
  kartinx: {
    primaryRole: 'Programmer',
    bio: 'Localization tooling, game asset extraction/repacking and Cyrillic fonts.',
  },
  krapka: {
    name: 'Krapka',
    primaryRole: 'Editor',
    bio: 'Proofreading, stylistic consistency and text translation.',
    about: [
      'An editor who sometimes bonks people for tiny mistakes, yet occasionally forgets a basic rule herself. Persona ambassador, especially Persona 3. Oh, and also a VTuber.',
    ],
  },
  baget: {
    name: 'baget',
    primaryRole: 'Editor',
    bio: 'Editorial review and Ukrainian language quality control.',
    about: [
      'Sometimes it feels like life runs on someone\'s attempt at vibecoding. Outside of intensely pursuing a philology degree, I try to read more, nerd out over texts, play story-driven games, watch anime, and edit videos by clicking random buttons in After Effects. I try to keep up with everything at once, so I always have my two cents to add. Since 2020 I\'ve been crafting texts to promote Ukrainian content in media. Listen to No More What Ifs!',
    ],
  },
  fireol: {
    primaryRole: 'Translator',
    bio: 'Story dialogue and in-game text translation.',
  },
  dimocracy: {
    primaryRole: 'Translator',
    bio: 'Dialogue and UI localization.',
    about: [
      'Translating Social Links from time to time. (I don\'t know what to say here........ that\'s the end)',
    ],
  },
  herrdolnik: {
    primaryRole: 'Translator',
    bio: 'In-game text and dialogue translation.',
    about: ['i want kyoko kirigiri to hug me tightly'],
  },
};

export function localizeMember(member: TeamMember, lang: Lang): TeamMember {
  if (lang === 'uk') return member;
  const en = TEAM_EN[member.id];
  if (!en) return member;
  return {
    ...member,
    name: en.name ?? member.name,
    primaryRole: en.primaryRole,
    bio: en.bio,
    about: en.about ?? member.about,
  };
}

const FAQ_EN: FaqItem[] = [
  {
    id: 'saves-and-achievements',
    question: 'Are your Ukrainian localizations safe for saves and Steam achievements?',
    answer:
      'Yes. Our localizations do not corrupt existing save files and do not disable Steam achievements.',
  },
  {
    id: 'linux-steam-deck',
    question: 'Do your localizations work on Windows, Linux and Steam Deck?',
    answer:
      'Yes, we aim to support both Windows and Linux / Steam Deck. Exact installation steps for each platform are listed on each game page.',
  },
  {
    id: 'pricing',
    question: 'Are all localizations free?',
    answer:
      'Every fan localization by Perekladatska Bratva is made by enthusiasts in our free time and released completely free of charge.',
  },
  {
    id: 'report-bugs',
    question: 'Found a typo, bug or untranslated line? Where should I report it?',
    answer:
      'Fill out our short feedback form on the website: choose the game, version, issue type and attach a screenshot.',
    linkHref: '/report/',
    linkLabel: 'Open the issue report form',
  },
];

export function localizeFaq(items: FaqItem[], lang: Lang): FaqItem[] {
  return lang === 'en' ? FAQ_EN : items;
}

const SUPPORT_EN: Record<string, { description: string; actionLabel: string; qrAlt?: string }> = {
  donatello: {
    description:
      'One-time or recurring support for the collective. Upon request, we add your name or nickname to the supporters wall on the home page.',
    actionLabel: 'Support on Donatello',
  },
  monobank: {
    description:
      'Direct contribution to our shared Monobank Jar for buying games for testing and covering technical expenses. Use the link or scan the QR code.',
    actionLabel: 'Open Monobank Jar',
    qrAlt: 'QR code for Perekladatska Bratva Monobank Jar',
  },
};

export function localizeSupportMethods(methods: SupportMethod[], lang: Lang): SupportMethod[] {
  if (lang === 'uk') return methods;
  return methods.map((m) => {
    const en = SUPPORT_EN[m.id];
    if (!en) return m;
    return { ...m, description: en.description, actionLabel: en.actionLabel, qrAlt: en.qrAlt ?? m.qrAlt };
  });
}

const SUPPORTER_NOTE_EN: Record<string, string> = {
  'Логотип спілки': 'Collective logo',
  'Допомога на початкових етапах спілки': 'Early collective support',
  'Тестування': 'QA Testing',
  'Переклад Persona 3 Reload': 'Persona 3 Reload translation',
  'Дистрибуція локалізацій': 'Localization distribution',
  'Баг-репорти та перевірка в грі': 'Bug reports & in-game testing',
};

const SUPPORTER_NAME_EN: Record<string, string> = {
  'Анонімні меценати': 'Anonymous supporters',
  'Спільнота тестувальників': 'Community testers',
};

export function localizeSupporters(items: Supporter[], lang: Lang): Supporter[] {
  if (lang === 'uk') return items;
  return items.map((item) => ({
    ...item,
    name: SUPPORTER_NAME_EN[item.name] ?? item.name,
    note: item.note ? (SUPPORTER_NOTE_EN[item.note] ?? item.note) : undefined,
    extraLinks: item.extraLinks?.map((l) => ({
      ...l,
      label: l.label === 'Сайт' ? 'Website' : l.label,
    })),
  }));
}

const ISSUE_TYPES_EN: IssueTypeOption[] = [
  { value: 'Typo or grammar error', label: 'Typo / grammar error' },
  { value: 'Texture or UI graphic', label: 'Texture / UI graphic' },
  { value: 'Translation suggestion', label: 'Better wording suggestion' },
  { value: 'Technical bug or font', label: 'Technical bug / font / crash' },
  { value: 'Untranslated text', label: 'Untranslated text' },
  { value: 'Other', label: 'Other (specify below)' },
];

export function localizeIssueTypes(items: IssueTypeOption[], lang: Lang): IssueTypeOption[] {
  return lang === 'en' ? ISSUE_TYPES_EN : items;
}
