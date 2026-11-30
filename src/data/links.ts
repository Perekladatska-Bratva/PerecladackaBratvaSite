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
    id: 'steam-workshop',
    label: 'Steam Workshop',
    url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3750947342',
  },
  {
    id: 'lbk-launcher',
    label: 'LBK Launcher',
    url: 'https://lbklauncher.com/open/cassette_beasts/perekladatska-bratva',
  },
  {
    id: 'crowdin',
    label: 'Crowdin',
    url: 'https://uk.crowdin.com/project/cassete-beasts-ua',
  },
  /*
  === ДОДАТКОВІ ПОСИЛАННЯ (розкоментуйте, коли будуть готові) ===
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://youtube.com/@...',
  },
  {
    id: 'discord',
    label: 'Discord',
    url: 'https://discord.gg/...',
  },
  */
];
