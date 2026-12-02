export interface SupportMethod {
  id: string;
  name: string;
  description: string;
  url?: string;
  actionLabel: string;
  qrImage?: string;
  qrAlt?: string;
  status: 'active' | 'planned';
}

export const SUPPORT_METHODS: SupportMethod[] = [
  {
    id: 'donatello',
    name: 'Donatello',
    description:
      'Разова або регулярна підтримка команди. За бажанням ми додаємо ваше імʼя або нікнейм у блок подяк на головній сторінці.',
    url: 'https://donatello.to/PerecladatskaBratva',
    actionLabel: 'Підтримати на Donatello',
    status: 'active',
  },
  {
    id: 'monobank',
    name: 'Monobank (Банка)',
    description:
      'Прямий переказ на спільну банку спілки для купівлі ігор на тестування та технічних витрат. Можна перейти за посиланням або відсканувати QR-код.',
    url: 'https://send.monobank.ua/jar/2rCLkBr5gM',
    actionLabel: 'Поповнити Банку Monobank',
    qrImage: '/images/monobank-qr.png',
    qrAlt: 'QR-код для поповнення Банки Monobank спілки «Перекладацька Братва»',
    status: 'active',
  },
];

export const RECRUITMENT_FORM_URL =
  'https://docs.google.com/forms/d/1dRrCOLymqxliwr-zyjFdiChxqBTBs1NFSwCbKR0-grU/edit?pli=1';
