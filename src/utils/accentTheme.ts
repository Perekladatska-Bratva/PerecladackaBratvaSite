export interface AccentPalette {
  accent: string;
  hover: string;
  ink: string;
  tint: string;
  border: string;
  on: string;
  underline: string;
}

export interface AccentTheme {
  light: AccentPalette;
  dark: AccentPalette;
}

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.slice(1);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toByte = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

function mixHex(baseHex: string, targetHex: string, weight: number): string {
  const [r1, g1, b1] = hexToRgb(baseHex);
  const [r2, g2, b2] = hexToRgb(targetHex);
  return rgbToHex(
    r1 * (1 - weight) + r2 * weight,
    g1 * (1 - weight) + g2 * weight,
    b1 * (1 - weight) + b2 * weight,
  );
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function ensureContrast(hex: string, background: string, minRatio: number, mixTarget: string): string {
  for (let step = 0; step <= 100; step++) {
    const candidate = mixHex(hex, mixTarget, step / 100);
    if (contrastRatio(candidate, background) >= minRatio) {
      return candidate;
    }
  }
  return mixTarget;
}

export function buildAccentTheme(accentColor: string): AccentTheme | null {
  const normalized = accentColor.trim();
  if (!HEX_COLOR_RE.test(normalized)) {
    return null;
  }

  const accent = normalized.toLowerCase();
  const useLightText = relativeLuminance(accent) < 0.25;

  const lightInk = ensureContrast(mixHex(accent, '#000000', 0.12), '#f2eee8', 5.2, '#000000');
  const [lr, lg, lb] = hexToRgb(lightInk);

  const darkInk = ensureContrast(mixHex(accent, '#ffffff', 0.18), '#1b191f', 6.2, '#ffffff');
  const [dr, dg, db] = hexToRgb(darkInk);

  return {
    light: {
      accent,
      hover: mixHex(accent, '#000000', 0.13),
      ink: lightInk,
      tint: mixHex(accent, '#ffffff', 0.9),
      border: mixHex(accent, '#ffffff', 0.62),
      on: useLightText ? '#ffffff' : '#171419',
      underline: `rgba(${lr}, ${lg}, ${lb}, 0.28)`,
    },
    dark: {
      accent,
      hover: useLightText ? mixHex(accent, '#000000', 0.12) : mixHex(accent, '#ffffff', 0.14),
      ink: darkInk,
      tint: mixHex(accent, '#121114', 0.84),
      border: mixHex(accent, '#121114', 0.5),
      on: useLightText ? '#ffffff' : '#121114',
      underline: `rgba(${dr}, ${dg}, ${db}, 0.35)`,
    },
  };
}

function formatPaletteVars(palette: AccentPalette): string {
  return [
    `--accent: ${palette.accent};`,
    `--accent-hover: ${palette.hover};`,
    `--accent-ink: ${palette.ink};`,
    `--accent-tint: ${palette.tint};`,
    `--accent-border: ${palette.border};`,
    `--accent-on: ${palette.on};`,
    `--accent-underline: ${palette.underline};`,
    `--status-completed: ${palette.ink};`,
    `--status-completed-bg: ${palette.tint};`,
    `--status-completed-border: ${palette.border};`,
    `--status-progress: ${palette.ink};`,
    `--status-progress-bg: ${palette.tint};`,
    `--status-progress-border: ${palette.border};`,
  ].join(' ');
}

export function buildProjectThemeCss(accentColor?: string): string | null {
  if (!accentColor) return null;
  const theme = buildAccentTheme(accentColor);
  if (!theme) return null;

  return [
    `html[data-project-theme] { ${formatPaletteVars(theme.light)} }`,
    `html[data-theme='dark'][data-project-theme] { ${formatPaletteVars(theme.dark)} }`,
  ].join('\n');
}

export function buildProjectCardsThemeCss(
  projects: Array<{ slug: string; accentColor?: string }>,
): string | null {
  const rules: string[] = [];

  for (const project of projects) {
    if (!project.accentColor) continue;
    const theme = buildAccentTheme(project.accentColor);
    if (!theme) continue;

    rules.push(`[data-project-card='${project.slug}'] { ${formatPaletteVars(theme.light)} }`);
    rules.push(
      `html[data-theme='dark'] [data-project-card='${project.slug}'] { ${formatPaletteVars(theme.dark)} }`,
    );
  }

  return rules.length > 0 ? rules.join('\n') : null;
}
