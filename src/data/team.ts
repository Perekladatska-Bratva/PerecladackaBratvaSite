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

export interface TeamMember {
  id: string;
  name: string;
  gender: Gender;
  primaryRole: string;
  showInTeam: boolean;
  link?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'temonchik',
    name: 'Temonchik',
    gender: 'm',
    primaryRole: 'Керівник',
    showInTeam: true,
    link: 'https://github.com/Temonchik01',
  },
  {
    id: 'inter360',
    name: 'Inter360',
    gender: 'm',
    primaryRole: 'Віце-керівник',
    showInTeam: true,
  },
  {
    id: 'marta',
    name: 'Марта',
    gender: 'f',
    primaryRole: 'Художниця',
    showInTeam: true,
  },
  {
    id: 'kartinx',
    name: 'KartinX',
    gender: 'm',
    primaryRole: 'Програміст',
    showInTeam: true,
  },
  {
    id: 'krapka',
    name: 'Крапка',
    gender: 'f',
    primaryRole: 'Редакторка',
    showInTeam: true,
  },
  {
    id: 'baget',
    name: 'багет',
    gender: 'f',
    primaryRole: 'Редакторка',
    showInTeam: true,
  },
  {
    id: 'fireol',
    name: 'Fireol',
    gender: 'm',
    primaryRole: 'Перекладач',
    showInTeam: true,
  },
  {
    id: 'dimocracy',
    name: 'Dimocracy',
    gender: 'm',
    primaryRole: 'Перекладач',
    showInTeam: true,
  },
  {
    id: 'herrdolnik',
    name: 'HerrDolnik',
    gender: 'm',
    primaryRole: 'Перекладач',
    showInTeam: true,
  },
  {
    id: 'hanabi',
    name: 'hanabi',
    gender: 'm',
    primaryRole: 'Колишній перекладач',
    showInTeam: false,
  },
];

export const TEAM_BY_ID: Record<string, TeamMember> = Object.fromEntries(
  TEAM_MEMBERS.map((member) => [member.id, member]),
);

export const PUBLIC_TEAM: TeamMember[] = TEAM_MEMBERS.filter((member) => member.showInTeam);
