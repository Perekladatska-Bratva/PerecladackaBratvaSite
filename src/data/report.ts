export const REPORT_CONFIG = {
  email: 'perekladatskabratva@gmail.com',
  /**
   * За замовчуванням використано FormSubmit (підтримує завантаження фото на пошту
   * після одноразового підтвердження адреси в першому листі).
   * За бажанням замініть на ваш Formspree endpoint (https://formspree.io/f/XXXXXXXX)
   * або Web3Forms (https://api.web3forms.com/submit).
   */
  endpoint: 'https://formsubmit.co/perekladatskabratva@gmail.com',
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
