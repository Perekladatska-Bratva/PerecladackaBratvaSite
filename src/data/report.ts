import { SITE_LINKS } from './links';

export const REPORT_CONFIG = {
  email: SITE_LINKS.email,
  endpoint: `https://formsubmit.co/${SITE_LINKS.email}`,
  maxFileSizeMb: 5,
};

export interface IssueTypeOption {
  value: string;
  label: string;
}

export const ISSUE_TYPES: IssueTypeOption[] = [
  { value: 'Одрук або граматична помилка', label: 'Одрук / граматична помилка' },
  { value: 'Текстура або графіка', label: 'Текстура / графіка інтерфейсу' },
  { value: 'Пропозиція на заміну', label: 'Пропозиція кращого варіанту перекладу' },
  { value: 'Технічний баг або шрифт', label: 'Технічний баг / шрифт / виліт' },
  { value: 'Неперекладений текст', label: 'Неперекладений фрагмент тексту' },
  { value: 'Своє', label: 'Своє (вказати нижче)' },
];
