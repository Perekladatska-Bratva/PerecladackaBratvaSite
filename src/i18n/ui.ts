export type Lang = 'uk' | 'en';

export function getLangPrefix(lang: Lang): string {
  return lang === 'en' ? '/en' : '';
}

export function withLang(base: string, lang: Lang, path: string): string {
  const cleanBase = base.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${getLangPrefix(lang)}${cleanPath}`;
}

export function getAlternateLangUrl(pathname: string, base: string, currentLang: Lang): string {
  const cleanBase = base.replace(/\/$/, '');
  let rel = pathname;
  if (cleanBase && rel.startsWith(cleanBase)) {
    rel = rel.slice(cleanBase.length);
  }
  if (!rel.startsWith('/')) rel = `/${rel}`;
  if (!rel.endsWith('/')) rel = `${rel}/`;

  if (currentLang === 'en') {
    const stripped = rel.replace(/^\/en(\/|$)/, '/');
    return `${cleanBase}${stripped}`;
  }
  return `${cleanBase}/en${rel}`;
}

export const UI = {
  uk: {
    brandFirst: 'Перекладацька',
    brandSecond: 'Братва',
    brandFull: 'Перекладацька Братва',
    skipLink: 'Перейти до основного вмісту',
    nav: {
      home: 'Головна',
      projects: 'Проєкти',
      report: 'Помилки',
      reportFull: 'Повідомити про помилку',
      team: 'Команда',
      support: 'Підтримати',
      cta: 'Обрати гру',
      ariaMain: 'Основна навігація',
      ariaMobile: 'Мобільна навігація',
      openMenu: 'Відкрити меню навігації',
      closeMenu: 'Закрити меню навігації',
      switchToOtherLang: 'Switch to English',
      otherLangCode: 'EN',
      themeLight: 'Увімкнути світлу тему',
      themeDark: 'Увімкнути темну тему',
    },
    meta: {
      defaultDesc:
        'Незалежне обʼєднання ентузіастів «Перекладацька Братва»: українські локалізації відеоігор.',
      homeTitle: 'Перекладацька Братва | Українські Локалізації Відеоігор',
      projectsTitle: 'Проєкти | Перекладацька Братва',
      projectsDesc:
        'Портфоліо завершених, активних та майбутніх українських локалізацій спілки «Перекладацька Братва».',
      teamTitle: 'Склад команди | Перекладацька Братва',
      teamDesc:
        'Учасники перекладацької спілки «Перекладацька Братва», їхні ролі, портфоліо та анкета для вступу до команди.',
      supportTitle: 'Підтримка | Перекладацька Братва',
      supportDesc:
        'Як підтримати українську перекладацьку спілку «Перекладацька Братва» фінансово або участю в проєктах.',
      reportTitle: 'Повідомити про помилку | Перекладацька Братва',
      reportDesc:
        'Форма зворотного звʼязку для повідомлень про одруки, текстури, технічні баги та пропозиції щодо перекладів.',
    },
    footer: {
      about:
        'Незалежна спілка ентузіастів, які у вільний час перекладають відеоігри українською мовою.',
      colSections: 'Розділи',
      colGames: 'Ігри',
      colCommunity: 'Спільнота',
    },
    status: {
      completed: 'Завершено',
      'in-progress': 'У розробці',
      upcoming: 'У планах',
    },
    home: {
      kicker: 'Незалежна перекладацька спілка',
      h1: 'Українські локалізації відеоігор',
      lead: 'Перекладаємо улюблені ігри у вільний час. Вже вийшла повна локалізація Cassette Beasts, а Persona 3 Reload і Catherine Classic перебувають у роботі.',
      ctaPrimary: 'Обрати гру',
      ctaSecondary: 'Підтримати спілку',
      statCompleted: 'Завершений реліз',
      statActive: 'Ігор у розробці',
      statUpcoming: 'Проєктів у планах',
      projectsTitle: 'Наші локалізації',
      projectsSubtitle:
        'Готові українізатори для завантаження та ігри, над якими команда працює просто зараз.',
      allProjects: 'Усі проєкти',
      readinessLabel: 'Готовність перекладу',
      progressLabel: 'Прогрес перекладу',
      downloadCta: 'Завантажити українізатор',
      openProjectCta: 'Відкрити сторінку проєкту',
      newsTitle: 'Останні оновлення',
      newsSubtitle: 'Ключова інформація з нашого Telegram-каналу.',
      newsMore: 'Уся стрічка в Telegram',
      faqTitle: 'Часті питання',
      faqSubtitle:
        'Відповіді щодо запуску українізаторів у Steam, Epic Games, на Linux та Steam Deck.',
      faqReportLink: 'Повідомити про помилку',
      supportTitle: 'Усі наші переклади безкоштовні',
      supportDesc:
        'Ви можете підтримати спілку донатом або долучитися до команди як перекладач, редактор, художник або програміст.',
      supportCta: 'Підтримати спілку',
      joinCta: 'Долучитися до команди',
      thanksTitle: 'Подяки спільноті',
      thanksSubtitle:
        'Люди та проєкти, які підтримали нас фінансово або допомогли з розробкою. Наведіть курсор, щоб зупинити прокрутку.',
      thanksFinancial: 'Фінансова підтримка',
      thanksContribution: 'Внесок та допомога проєктам',
    },
    projects: {
      title: 'Проєкти',
      subtitle:
        'Оберіть гру, щоб переглянути скриншоти локалізації, поступ перекладу, інструкцію встановлення та команду проєкту.',
      filterAll: 'Усі',
      filterCompleted: 'Завершені',
      filterActive: 'У розробці',
      filterUpcoming: 'У планах',
      openCard: 'Відкрити проєкт',
      followTg: 'Слідкувати в Telegram',
    },
    detail: {
      back: 'Усі проєкти',
      titleSuffix: 'українською',
      developer: 'Розробник',
      publisher: 'Видавець',
      releaseYear: 'Рік виходу гри',
      translationType: 'Тип перекладу',
      translationTypeFan: 'Фанатський',
      translationTypeOfficial: 'Офіційний',
      translationBadgeFan: 'Фанатський переклад',
      translationBadgeOfficial: 'Офіційний переклад',
      startDate: 'Старт локалізації',
      releaseDate: 'Дата релізу локалізації',
      genre: 'Жанр',
      platforms: 'Платформи',
      progressMeta: 'Прогрес перекладу',
      downloadBtn: 'Завантажити українізатор',
      reportBtn: 'Повідомити про помилку',
      tgNewsBtn: 'Новини в Telegram',
      watchVideo: 'Дивитися відео',
      expandBtn: 'Розгорнути ↗',
      closeBtn: 'Закрити',
      progressTitle: 'Прогрес перекладу',
      updated: 'Оновлено',
      sourceCrowdin: 'Crowdin API',
      sourceManual: 'ручні дані',
      barTranslation: 'Переклад тексту',
      barApproval: 'Затвердження та редактура',
      barFonts: 'Шрифти',
      barTextures: 'Текстури',
      installTitle: 'Встановлення українізатора',
      installSubtitle:
        'Оберіть вашу платформу та ігровий майданчик, щоб переглянути покрокову інструкцію.',
      teamTitle: 'Команда проєкту',
      teamSubtitlePrefix: 'Ролі учасників у межах локалізації',
    },
    team: {
      title: 'Склад команди',
      subtitle:
        'Ентузіасти, які у вільний час перекладають ігри українською. Натисніть на учасника, щоб переглянути детальний профіль, проєкти та посилання.',
      projectsCount: 'Проєктів',
      profileLink: 'Профіль →',
      joinTitle: 'Хочеш перекладати ігри разом із нами?',
      joinDesc:
        'Шукаємо перекладачів, редакторів, художників текстур та тестувальників. Заповни загальну анкету для вступу в команду та обери свій напрям.',
      joinBtn: 'Заповнити анкету',
      back: 'Уся команда',
      allRolesPrefix: 'Напрями в проєктах',
      aboutHeading: 'Про себе',
      skillsHeading: 'Спеціалізація та інструменти',
      linksHeading: 'Посилання та портфоліо',
      projectsHeading: 'Участь у проєктах',
      projectsSubPrefix: 'Ігри спілки, над локалізацією яких працює',
      rolesLabel: 'Ролі',
    },
    support: {
      title: 'Підтримати спілку',
      subtitle:
        'Усі локалізації «Перекладацької Братви» створюються ентузіастами у вільний час та поширюються безкоштовно. Нижче зібрано способи підтримати нашу роботу.',
      plannedBadge: 'Невдовзі',
      helpTitle: 'Допомога без донату',
      helpDesc: 'Не менш важливою є активна участь спільноти в розвитку українських перекладів:',
      helpItems: [
        'Повідомляйте про одруківки та технічні помилки через форму на сайті.',
        'Поширюйте наші релізи серед друзів та в ігрових спільнотах.',
        'Приєднуйтеся до команди перекладачів, редакторів, художників, програмістів чи тестувальників.',
      ],
      fillForm: 'Заповнити анкету',
      reportBug: 'Повідомити про помилку',
    },
    report: {
      title: 'Повідомити про помилку',
      subtitle:
        'Знайшли одрук, неперекладений рядок, помилку на текстурі чи маєте кращий варіант перекладу? Надішліть звіт напряму команді.',
      sentBanner:
        'Звіт успішно надіслано на пошту команди. Дякуємо за допомогу з покращенням перекладу!',
      labelGame: 'Гра *',
      chooseGame: 'Оберіть гру...',
      otherGame: 'Інша гра / сайт',
      labelVersion: 'Версія перекладу *',
      phVersion: 'Напр.: Steam Workshop, LBK або v1.0.2',
      labelType: 'Тип помилки *',
      chooseType: 'Оберіть категорію...',
      labelCustomType: 'Вкажіть ваш тип помилки *',
      phCustomType: 'Наприклад: озвучка, досягнення Steam, форматування...',
      labelDesc: 'Опис помилки або пропозиція *',
      phDesc:
        'Опишіть, де саме трапилася помилка (локація, діалог, кнопка меню) та як її краще виправити на вашу думку.',
      labelFile: 'Скриншот помилки (до 5 МБ)',
      hintFile: 'Формати: PNG, JPG, WebP або GIF.',
      labelContact: 'Ваш контакт (необовʼязково)',
      phContact: 'Email або @telegram, якщо потрібна відповідь',
      hintContact: 'Використовуємо лише для уточнення деталей.',
      submitBtn: 'Надіслати звіт',
      submittingBtn: 'Надсилаємо...',
      submittingStatus: 'Надсилаємо звіт на пошту команди...',
      asideTitle: 'Як швидше допомогти команді',
      asideItems: [
        'Додайте скриншот місця з помилкою, щоб редактор одразу знайшов точний рядок у файлах гри.',
        'Вкажіть майданчик встановлення (Steam Workshop, LBK Launcher, GitHub, тощо).',
        'Якщо це пропозиція на заміну, напишіть поточний варіант і ваш запропонований.',
      ],
      asideEmailLabel: 'Пошта для звітів',
      errGame: 'Оберіть гру зі списку.',
      errVersion: 'Вкажіть версію перекладу або майданчик.',
      errType: 'Оберіть тип помилки.',
      errCustomType: 'Уточніть ваш тип помилки.',
      errDesc: 'Опишіть помилку детальніше (мінімум 8 символів).',
      errFile: 'Файл завеликий: максимальний розмір 5 МБ.',
      errSummary: 'Перевірте заповнення полів',
    },
  },
  en: {
    brandFirst: 'Perekladatska',
    brandSecond: 'Bratva',
    brandFull: 'Perekladatska Bratva',
    skipLink: 'Skip to main content',
    nav: {
      home: 'Home',
      projects: 'Projects',
      report: 'Report',
      reportFull: 'Report an issue',
      team: 'Team',
      support: 'Support',
      cta: 'Browse games',
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToOtherLang: 'Перемкнути на українську',
      otherLangCode: 'UA',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
    },
    meta: {
      defaultDesc:
        'Perekladatska Bratva: independent Ukrainian video game localization collective. Full text, Cyrillic fonts, UI textures and custom tools.',
      homeTitle: 'Perekladatska Bratva | Ukrainian Video Game Localizations',
      projectsTitle: 'Projects | Perekladatska Bratva',
      projectsDesc:
        'Portfolio of completed, active and upcoming Ukrainian video game localizations by Perekladatska Bratva.',
      teamTitle: 'Team | Perekladatska Bratva',
      teamDesc:
        'Meet the translators, editors, artists, programmers and testers of Perekladatska Bratva.',
      supportTitle: 'Support | Perekladatska Bratva',
      supportDesc:
        'Support Perekladatska Bratva financially or join our Ukrainian game localization collective.',
      reportTitle: 'Report an Issue | Perekladatska Bratva',
      reportDesc:
        'Send typo reports, texture issues, technical bugs or localization suggestions directly to our team.',
    },
    footer: {
      about:
        'An independent collective of enthusiasts crafting Ukrainian localizations for video games in our free time.',
      colSections: 'Sections',
      colGames: 'Games',
      colCommunity: 'Community',
    },
    status: {
      completed: 'Completed',
      'in-progress': 'In progress',
      upcoming: 'Planned',
    },
    home: {
      kicker: 'Independent localization collective',
      h1: 'Ukrainian video game localizations',
      lead: 'Bringing your games to Ukrainian players with care and precision: narrative translation, Cyrillic typography, UI textures, and seamless technical integration.',
      ctaPrimary: 'Browse games',
      ctaSecondary: 'Partner with us',
      statCompleted: 'Completed release',
      statActive: 'In development',
      statUpcoming: 'Upcoming titles',
      projectsTitle: 'Our localizations',
      projectsSubtitle:
        'Completed Ukrainian releases ready to play and projects currently in active production.',
      allProjects: 'All projects',
      readinessLabel: 'Translation completion',
      progressLabel: 'Translation progress',
      downloadCta: 'Download localization',
      openProjectCta: 'Open project page',
      newsTitle: '',
      newsSubtitle: '',
      newsMore: '',
      partnerTitle: 'Looking for Ukrainian localization for your game?',
      partnerDesc:
        'We are open to partnering with indie developers and publishers to bring official Ukrainian localizations to Steam and other platforms: full text translation, editorial QA, Cyrillic typography, texture redrawing and technical integration.',
      partnerEmailCta: 'Contact us by email',
      partnerProjectsCta: 'View our portfolio',
      faqTitle: 'Frequently asked questions',
      faqSubtitle:
        'Key answers about our Ukrainian localizations, platform compatibility and feedback.',
      faqReportLink: 'Report an issue',
      supportTitle: 'All our localizations are free',
      supportDesc:
        'You can support the collective with a donation or join our team as a translator, editor, artist or programmer.',
      supportCta: 'Support the collective',
      joinCta: 'Join the team',
      thanksTitle: 'Community acknowledgments',
      thanksSubtitle:
        'People and projects who supported us financially or contributed to our work. Hover to pause.',
      thanksFinancial: 'Financial supporters',
      thanksContribution: 'Contributors & helpers',
    },
    projects: {
      title: 'Projects',
      subtitle:
        'Select a game to inspect localization screenshots, translation progress, installation guides and project credits.',
      filterAll: 'All',
      filterCompleted: 'Completed',
      filterActive: 'In progress',
      filterUpcoming: 'Planned',
      openCard: 'Open project',
      followTg: 'Follow on Telegram',
    },
    detail: {
      back: 'All projects',
      titleSuffix: 'in Ukrainian',
      developer: 'Developer',
      publisher: 'Publisher',
      releaseYear: 'Game release year',
      translationType: 'Localization type',
      translationTypeFan: 'Fan-made',
      translationTypeOfficial: 'Official',
      translationBadgeFan: 'Fan-made localization',
      translationBadgeOfficial: 'Official localization',
      startDate: 'Localization started',
      releaseDate: 'Localization released',
      genre: 'Genre',
      platforms: 'Platforms',
      progressMeta: 'Translation progress',
      downloadBtn: 'Download localization',
      reportBtn: 'Report an issue',
      tgNewsBtn: 'Updates on Telegram',
      watchVideo: 'Watch video',
      expandBtn: 'Expand ↗',
      closeBtn: 'Close',
      progressTitle: 'Localization progress',
      updated: 'Updated',
      sourceCrowdin: 'Crowdin API',
      sourceManual: 'manual data',
      barTranslation: 'Text translation',
      barApproval: 'Editing & approval',
      barFonts: 'Cyrillic fonts',
      barTextures: 'UI textures',
      installTitle: 'Installation guides',
      installSubtitle:
        'Select your platform and storefront to view step-by-step installation instructions.',
      teamTitle: 'Project team',
      teamSubtitlePrefix: 'Contributor roles for',
    },
    team: {
      title: 'Our team',
      subtitle:
        'Enthusiasts translating video games into Ukrainian in their free time. Click any member to view their profile, projects and links.',
      projectsCount: 'Projects',
      profileLink: 'Profile →',
      joinTitle: 'Want to localize games with us?',
      joinDesc:
        'We welcome translators, editors, texture artists, programmers and testers. Fill out our application form and pick your role.',
      joinBtn: 'Apply to join',
      back: 'Full team',
      allRolesPrefix: 'Roles across projects',
      aboutHeading: 'About',
      skillsHeading: 'Focus & tools',
      linksHeading: 'Links & portfolio',
      projectsHeading: 'Projects contributed to',
      projectsSubPrefix: 'Localizations featuring',
      rolesLabel: 'Roles',
    },
    support: {
      title: 'Support the collective',
      subtitle:
        'All localizations by Perekladatska Bratva are crafted by enthusiasts and distributed for free. Here is how you can support our work.',
      plannedBadge: 'Coming soon',
      helpTitle: 'Non-financial support',
      helpDesc: 'Community involvement helps us just as much:',
      helpItems: [
        'Report typos and technical bugs through our on-site report form.',
        'Share our releases with friends and gaming communities.',
        'Join our team as a translator, editor, artist, programmer or tester.',
      ],
      fillForm: 'Apply to join',
      reportBug: 'Report an issue',
    },
    report: {
      title: 'Report an issue',
      subtitle:
        'Found a typo, untranslated line, texture glitch or have a better wording suggestion? Send a report directly to our team.',
      sentBanner:
        'Your report has been sent to the team. Thank you for helping us improve the localization!',
      labelGame: 'Game *',
      chooseGame: 'Select a game...',
      otherGame: 'Other game / website',
      labelVersion: 'Localization version *',
      phVersion: 'e.g. Steam Workshop, LBK or v1.0.2',
      labelType: 'Issue type *',
      chooseType: 'Select a category...',
      labelCustomType: 'Specify your issue type *',
      phCustomType: 'e.g. voice lines, Steam achievements, formatting...',
      labelDesc: 'Description or suggestion *',
      phDesc:
        'Describe where the issue occurred (location, dialogue, menu button) and how you think it should be fixed.',
      labelFile: 'Screenshot (up to 5 MB)',
      hintFile: 'Formats: PNG, JPG, WebP or GIF.',
      labelContact: 'Your contact (optional)',
      phContact: 'Email or @telegram if you want a reply',
      hintContact: 'Used only if we need clarification.',
      submitBtn: 'Send report',
      submittingBtn: 'Sending...',
      submittingStatus: 'Sending your report to the team...',
      asideTitle: 'How to help us fix it faster',
      asideItems: [
        'Attach a screenshot so our editors can locate the exact string right away.',
        'Mention your platform (Steam Workshop, LBK Launcher, GitHub, etc.).',
        'For wording suggestions, include both the current text and your proposed version.',
      ],
      asideEmailLabel: 'Direct email',
      errGame: 'Please select a game.',
      errVersion: 'Please enter the localization version or storefront.',
      errType: 'Please select an issue type.',
      errCustomType: 'Please specify your custom issue type.',
      errDesc: 'Please describe the issue in more detail (at least 8 characters).',
      errFile: 'File is too large: maximum size is 5 MB.',
      errSummary: 'Please check the highlighted fields',
    },
  },
} as const;
