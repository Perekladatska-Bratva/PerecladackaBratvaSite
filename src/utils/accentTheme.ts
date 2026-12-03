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
  const toByte = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, '0');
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
    const n = channel / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function ensureContrast(
  hex: string,
  background: string,
  minRatio: number,
  mixTarget: string,
): string {
  for (let step = 0; step <= 100; step++) {
    const candidate = mixHex(hex, mixTarget, step / 100);
    if (contrastRatio(candidate, background) >= minRatio) {
      return candidate;
    }
  }
  return mixTarget;
}

export function buildScopedThemeCss(accentColor?: string): string | null {
  if (!accentColor) return null;
  const normalized = accentColor.trim();
  if (!HEX_COLOR_RE.test(normalized)) return null;

  const base = normalized.toLowerCase();

  // Light palette
  const lCanvas = mixHex(base, '#ffffff', 0.94);
  const lAlt = mixHex(base, '#ffffff', 0.87);
  const lInk = mixHex(base, '#0b0a0d', 0.82);
  const lInkElev = mixHex(base, '#16141a', 0.74);
  const lBorderSub = mixHex(base, '#ffffff', 0.78);
  const lBorderStrong = mixHex(base, '#ffffff', 0.58);
  const lAccent = ensureContrast(base, lCanvas, 3.1, '#0b0a0d');
  const lAccentHover = mixHex(lAccent, '#000000', 0.14);
  const lAccentInk = ensureContrast(lAccent, lAlt, 4.8, '#000000');
  const lAccentTint = mixHex(base, '#ffffff', 0.89);
  const lAccentBorder = mixHex(base, '#ffffff', 0.65);
  const lBtnText = contrastRatio('#ffffff', lAccent) >= 4.5 ? '#ffffff' : lInk;
  const lTextSec = ensureContrast(mixHex(base, '#3f3a44', 0.75), lCanvas, 5.5, '#000000');
  const lTextMuted = ensureContrast(mixHex(base, '#5e5866', 0.78), lCanvas, 4.5, '#000000');

  // Dark palette
  const dCanvas = mixHex(base, '#0d0c10', 0.91);
  const dSurface = mixHex(base, '#16141b', 0.87);
  const dAlt = mixHex(base, '#121016', 0.89);
  const dInk = mixHex(base, '#ffffff', 0.93);
  const dInkElev = mixHex(base, '#ffffff', 0.84);
  const dBorderSub = mixHex(base, '#26232e', 0.76);
  const dBorderStrong = mixHex(base, '#3d384a', 0.65);
  const dAccent = ensureContrast(base, dSurface, 4.2, '#ffffff');
  const dAccentHover = mixHex(dAccent, '#ffffff', 0.14);
  const dAccentInk = ensureContrast(dAccent, dSurface, 5.5, '#ffffff');
  const dAccentTint = mixHex(base, '#121016', 0.82);
  const dAccentBorder = mixHex(base, '#26232e', 0.55);
  const dBtnText = contrastRatio(dCanvas, dAccent) >= 4.5 ? dCanvas : '#ffffff';
  const dTextSec = ensureContrast(mixHex(base, '#c8c2d0', 0.8), dCanvas, 6.5, '#ffffff');
  const dTextMuted = ensureContrast(mixHex(base, '#9a92a4', 0.82), dCanvas, 4.6, '#ffffff');

  return `
html[data-accent-scope] {
  --bg-canvas: ${lCanvas};
  --bg-surface: #ffffff;
  --bg-alt: ${lAlt};
  --bg-ink: ${lInk};
  --bg-ink-elevated: ${lInkElev};
  --border-subtle: ${lBorderSub};
  --border-strong: ${lBorderStrong};
  --accent: ${lAccent};
  --accent-hover: ${lAccentHover};
  --accent-ink: ${lAccentInk};
  --accent-tint: ${lAccentTint};
  --accent-border: ${lAccentBorder};
  --btn-primary-text: ${lBtnText};
  --text-primary: ${lInk};
  --text-secondary: ${lTextSec};
  --text-muted: ${lTextMuted};
  --text-on-ink: ${lCanvas};
  --status-progress: ${lAccentInk};
  --status-progress-bg: ${lAccentTint};
  --status-progress-border: ${lAccentBorder};
}
html[data-theme='dark'][data-accent-scope] {
  --bg-canvas: ${dCanvas};
  --bg-surface: ${dSurface};
  --bg-alt: ${dAlt};
  --bg-ink: ${dInk};
  --bg-ink-elevated: ${dInkElev};
  --border-subtle: ${dBorderSub};
  --border-strong: ${dBorderStrong};
  --accent: ${dAccent};
  --accent-hover: ${dAccentHover};
  --accent-ink: ${dAccentInk};
  --accent-tint: ${dAccentTint};
  --accent-border: ${dAccentBorder};
  --btn-primary-text: ${dBtnText};
  --text-primary: ${dInk};
  --text-secondary: ${dTextSec};
  --text-muted: ${dTextMuted};
  --text-on-ink: ${dCanvas};
  --status-progress: ${dAccentInk};
  --status-progress-bg: ${dAccentTint};
  --status-progress-border: ${dAccentBorder};
}
`.trim();
}
