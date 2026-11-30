export interface TeamMember {
  id: string;
  name: string;
  roles: string[];
  showInTeam: boolean;
  link?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'temonchik',
    name: 'Temonchik',
    roles: ['Голова проєкту', 'Допомога в ПЗ', 'Перекладач', 'Художник', 'Тестувальник'],
    showInTeam: true,
    link: 'https://github.com/Temonchik01',
  },
  {
    id: 'inter360',
    name: 'Inter360',
    roles: ['Допомога в ПЗ', 'Перекладач', 'Тестувальник'],
    showInTeam: true,
  },
  {
    id: 'marta',
    name: 'Марта',
    roles: ['Перекладачка', 'Художниця', 'Тестувальниця'],
    showInTeam: true,
  },
  {
    id: 'kartinx',
    name: 'KartinX',
    roles: ['ПЗ розробка', 'Художник'],
    showInTeam: true,
  },
  {
    id: 'krapka',
    name: 'Крапка',
    roles: ['Редакторка'],
    showInTeam: true,
  },
  {
    id: 'baget',
    name: 'багет',
    roles: ['Редакторка'],
    showInTeam: true,
  },
  {
    id: 'fireol',
    name: 'Fireol',
    roles: ['Перекладач'],
    showInTeam: true,
  },
  {
    id: 'dimocracy',
    name: 'Dimocracy',
    roles: ['Перекладач'],
    showInTeam: true,
  },
  {
    id: 'herrdolnik',
    name: 'HerrDolnik',
    roles: ['Перекладач'],
    showInTeam: true,
  },
  {
    id: 'hanabi',
    name: 'hanabi',
    roles: ['Колишній перекладач'],
    showInTeam: false,
  },
];

export const TEAM_BY_ID: Record<string, TeamMember> = Object.fromEntries(
  TEAM_MEMBERS.map((member) => [member.id, member]),
);

export const PUBLIC_TEAM: TeamMember[] = TEAM_MEMBERS.filter((member) => member.showInTeam);
