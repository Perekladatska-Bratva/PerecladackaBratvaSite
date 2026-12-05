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
  /** Дата приєднання до спілки у форматі DD.MM.YYYY */
  joinedAt?: string;
  bio?: string;
  /** Розгорнутий опис для картки та окремої сторінки профілю /team/<id>/ */
  about?: string[];
  /** Опційні теги спеціалізації або інструментів */
  skills?: string[];
  /** Персональний колір оформлення профілю (hex) */
  accentColor?: string;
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
    joinedAt: '12.09.2024',
    bio: 'Координація проєктів спілки, технічна частина, переклад і візуальні матеріали.',
    about: [
      'Якимось дивом програмісту та технарю закортіло поперекладать ігруліни. Життя бентежне...',
    ],
    accentColor: '#6B1F1F',
    avatar: '/images/team/temonchik.png',
    showInTeam: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/Temonchik01' },
      { label: 'Steam', url: 'https://steamcommunity.com/id/temonchik/' },
      { label: 'X', url: 'https://x.com/temonchik_dev' },
    ],
  },
  {
    id: 'inter360',
    name: 'Inter360',
    gender: 'm',
    primaryRole: 'Віце-керівник',
    joinedAt: '12.09.2024',
    bio: 'Допомога з координацією, технічними задачами, перекладом і тестуванням.',
    about: ['Мене викрав білий грузовик, і сказали перекладати персону'],
    accentColor: '#7F00FF',
    avatar: '/images/team/inter360.jpg',
    showInTeam: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/Inter360' },
      { label: 'Steam', url: 'https://steamcommunity.com/id/Inter360/' },
    ],
  },
  {
    id: 'marta',
    name: 'adid69_',
    gender: 'f',
    primaryRole: 'Художниця',
    joinedAt: '04.07.2025',
    bio: 'Локалізація ігрових текстур, інтерфейсної графіки, переклад та редактура.',
    about: ['оххх дідько охх дідько ісусе'],
    accentColor: '#454811',
    avatar: '/images/team/adid69_.png',
    showInTeam: true,
    links: [
      { label: 'VGen', url: 'https://vgen.co/ffffffff02' },
      { label: 'Carrd', url: 'https://ffffffff02.carrd.co/' },
      { label: 'X', url: 'https://x.com/adid67_' },
    ],
  },
  {
    id: 'kartinx',
    name: 'KartinX',
    gender: 'm',
    primaryRole: 'Програміст',
    joinedAt: '30.05.2026',
    bio: 'Розробка інструментів для локалізації, робота з ресурсами ігор та шрифтами.',
    accentColor: '#7F00FF',
    avatar: '/images/team/kartinx.png',
    showInTeam: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/Kartin8' },
      { label: 'Telegram', url: 'https://t.me/SaladPlain' },
      { label: 'X', url: 'https://x.com/Xinerus_KartinX' },
    ],
  },
  {
    id: 'krapka',
    name: 'Krapka',
    gender: 'f',
    primaryRole: 'Редакторка',
    joinedAt: '04.04.2026',
    bio: 'Вичитка, стилістичне узгодження та переклад текстів.',
    about: [
      'Редакторка, яка іноді бʼє за незначні помилки, а іноді сама забуває елементарне правило. Амбасадорка Персони, особливо третьої. О, а ще вітуберша.',
    ],
    accentColor: '#00FFFF',
    avatar: '/images/team/krapka.jpg',
    showInTeam: true,
    links: [
      { label: 'Telegram', url: 'https://t.me/krapka_koma_a' },
      { label: 'Steam', url: 'https://steamcommunity.com/id/krapka_a/' },
      { label: 'YouTube', url: 'https://youtube.com/@krapka_koma_a?si=DlxFiSuc-5iyx4LS' },
    ],
  },
  {
    id: 'baget',
    name: 'багет',
    gender: 'f',
    primaryRole: 'Редакторка',
    joinedAt: '22.09.2026',
    bio: 'Редактура та контроль мовної якості локалізацій.',
    about: [
      'Іноді здається, що життя тримається на чиїйсь спробі у вайбкодингу. У вільний від потужного здобування філологічної освіти час намагаюсь побільше читати, душнити над текстами, грати в сюжетні ігри, дивитися аніме та монтувати відео, клацаючи рандомні кнопки в афтер ефектс. Стараюся зашарити за все одразу, тому завжди можу вставити свої 5 копійок. Із 2020 періодично займаюсь оформленням текстів для просування українського в медіа. Слухайте No More What Ifs!',
    ],
    accentColor: '#0E155E',
    avatar: '/images/team/baget.jpg',
    showInTeam: true,
    links: [],
  },
  {
    id: 'fireol',
    name: 'Fireol',
    gender: 'm',
    primaryRole: 'Перекладач',
    joinedAt: '12.09.2024',
    bio: 'Переклад сюжетних діалогів та ігрових текстів.',
    about: ['Фанат Некопара, планую робити дубляж цих шедевральних ігор'],
    accentColor: '#008000',
    avatar: '/images/team/fireol.jpg',
    showInTeam: true,
    links: [],
  },
  {
    id: 'dimocracy',
    name: 'Dimocracy',
    gender: 'm',
    primaryRole: 'Перекладач',
    joinedAt: '30.01.2025',
    bio: 'Переклад діалогів та інтерфейсних матеріалів.',
    about: [
      'Перекладаю соціальні звʼязки час від часу. (я не знаю що тут сказати........ це кінець)',
    ],
    accentColor: '#DE9037',
    showInTeam: true,
    links: [{ label: 'Telegram', url: 'https://t.me/dim0cracy' }],
  },
  {
    id: 'herrdolnik',
    name: 'HerrDolnik',
    gender: 'm',
    primaryRole: 'Перекладач',
    joinedAt: '12.09.2024',
    bio: 'Переклад ігрових текстів і діалогів.',
    about: ['i want kyoko kirigiri to hug me tightly'],
    accentColor: '#A974AD',
    avatar: '/images/team/herrdolnik.jpg',
    showInTeam: true,
    links: [
      { label: 'GitHub', url: 'https://github.com/HerrDolnik' },
      { label: 'Steam', url: 'https://steamcommunity.com/id/hrdolnik/' },
    ],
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
