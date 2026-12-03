export interface FooterLink {
  id: string;
  label: string;
  url: string;
}

export const SITE_LINKS = {
  telegram: 'https://t.me/PerekladatskaBratva',
  youtube: 'https://www.youtube.com/@%D0%9F%D0%B5%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%B4%D0%B0%D1%86%D1%8C%D0%BA%D0%B0%D0%91%D1%80%D0%B0%D1%82%D0%B2%D0%B0',
  github: 'https://github.com/Perekladatska-Bratva',
  donatello: 'https://donatello.to/PerecladatskaBratva',
  monobank: 'https://send.monobank.ua/jar/2rCLkBr5gM',
  lbkLauncher:
    'https://lbklauncher.com/games?authors=%D0%9F%D0%B5%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%B4%D0%B0%D1%86%D1%8C%D0%BA%D0%B0+%D0%91%D1%80%D0%B0%D1%82%D0%B2%D0%B0',
  email: 'perekladatskabratva@gmail.com',
} as const;

export const FOOTER_LINKS: FooterLink[] = [
  { id: 'telegram', label: 'Telegram', url: SITE_LINKS.telegram },
  { id: 'youtube', label: 'YouTube', url: SITE_LINKS.youtube },
  { id: 'github', label: 'GitHub', url: SITE_LINKS.github },
  { id: 'donatello', label: 'Donatello', url: SITE_LINKS.donatello },
  { id: 'monobank', label: 'Monobank', url: SITE_LINKS.monobank },
  { id: 'lbk-launcher', label: 'LBK Launcher', url: SITE_LINKS.lbkLauncher },
];
