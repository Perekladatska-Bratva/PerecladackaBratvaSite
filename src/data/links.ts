export interface FooterLink {
  id: string;
  label: string;
  url: string;
}

export const FOOTER_LINKS: FooterLink[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    url: 'https://t.me/PerekladatskaBratva',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Perekladatska-Bratva',
  },
  {
    id: 'donatello',
    label: 'Donatello',
    url: 'https://donatello.to/PerecladatskaBratva',
  },
  {
    id: 'monobank',
    label: 'Monobank',
    url: 'https://send.monobank.ua/jar/2rCLkBr5gM',
  },
  {
    id: 'lbk-launcher',
    label: 'LBK Launcher',
    url: 'https://lbklauncher.com/games?authors=%D0%9F%D0%B5%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%B4%D0%B0%D1%86%D1%8C%D0%BA%D0%B0+%D0%91%D1%80%D0%B0%D1%82%D0%B2%D0%B0',
  },
];
