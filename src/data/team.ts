export type Gender = 'm' | 'f';

export type RoleKey =
  | 'lead'
  | 'dev'
  | 'art'
  | 'translator'
  | 'editor'
  | 'tester'
  | 'former-translator';

export const ROLE_ORDER: RoleKey[] = [
  'lead',
  'dev',
  'art',
  'translator',
  'editor',
  'tester',
  'former-translator',
];

const ROLE_LABELS: Record<RoleKey, Record<Gender, string>> = {
  lead: { m: 'Керівник', f: 'Керівниця' },
  dev: { m: 'Програміст', f: 'Програмістка' },
  art: { m: 'Художник', f: 'Художниця' },
  translator: { m: 'Перекладач', f: 'Перекладачка' },
  editor: { m: 'Редактор', f: 'Редакторка' },
  tester: { m: 'Тестувальник', f: 'Тестувальниця' },
  'former-translator': { m: 'Колишній перекладач', f: 'Колишня перекладачка' },
};

export function formatRole(role: RoleKey, gender: Gender): string {
  return ROLE_LABELS[role][gender];
}

export function sortRoles(roles: RoleKey[]): RoleKey[] {
  const unique = Array.from(new Set(roles));
  return unique.sort((a, b) => ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b));
}

export interface MemberLink {
  label: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  gender: Gender;
  primaryRole: string;
  bio?: string;
  /** Розгорнутий опис для окремої сторінки профілю /team/<id>/ (масив абзаців) */
  about?: string[];
  /** Опційні теги спеціалізації або інструментів */
  skills?: string[];
  avatar?: string;
  showInTeam: boolean;
  links?: MemberLink[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'temonchik',
    name: 'Temonchik',
    gender: 'm',
    primaryRole: 'Керівник',
    bio: 'Координація проєктів спілки, технічна частина, переклад і візуальні матеріали.',
    showInTeam: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/Temonchik01' },
      // Додайте інші посилання (портфоліо, соцмережі) за потреби:
      // { label: 'Telegram', url: 'https://t.me/...' },
    ],
  },
  {
    id: 'inter360',
    name: 'Inter360',
    gender: 'm',
    primaryRole: 'Віце-керівник',
    bio: 'Допомога з координацією, технічними задачами, перекладом і тестуванням.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'marta',
    name: 'Марта',
    gender: 'f',
    primaryRole: 'Художниця',
    bio: 'Локалізація ігрових текстур, інтерфейсної графіки, переклад та редактура.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'kartinx',
    name: 'KartinX',
    gender: 'm',
    primaryRole: 'Програміст',
    bio: 'Розробка інструментів для локалізації, робота з ресурсами ігор та шрифтами.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'krapka',
    name: 'Крапка',
    gender: 'f',
    primaryRole: 'Редакторка',
    bio: 'Вичитка, стилістичне узгодження та переклад текстів.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'baget',
    name: 'багет',
    gender: 'f',
    primaryRole: 'Редакторка',
    bio: 'Редактура та контроль мовної якості локалізацій.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'fireol',
    name: 'Fireol',
    gender: 'm',
    primaryRole: 'Перекладач',
    bio: 'Переклад сюжетних діалогів та ігрових текстів.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'dimocracy',
    name: 'Dimocracy',
    gender: 'm',
    primaryRole: 'Перекладач',
    bio: 'Переклад діалогів та інтерфейсних матеріалів.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'herrdolnik',
    name: 'HerrDolnik',
    gender: 'm',
    primaryRole: 'Перекладач',
    bio: 'Переклад ігрових текстів і діалогів.',
    showInTeam: true,
    links: [],
  },
  {
    id: 'hanabi',
    name: 'hanabi',
    gender: 'm',
    primaryRole: 'Колишній перекладач',
    showInTeam: false,
    links: [],
  },
];

export const TEAM_BY_ID: Record<string, TeamMember> = Object.fromEntries(
  TEAM_MEMBERS.map((member) => [member.id, member]),
);

export const PUBLIC_TEAM: TeamMember[] = TEAM_MEMBERS.filter((member) => member.showInTeam);
