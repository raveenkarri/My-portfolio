const HEX_COLOR_PATTERN = /^#[0-9A-Fa-f]{6}$/;
const LIGHT_TEXT = "#f8fafc";
const DARK_TEXT = "#020617";
const MIN_CONTRAST_RATIO = 4.5;

function parseHexColor(hex) {
  if (!HEX_COLOR_PATTERN.test(hex)) {
    return null;
  }

  return {
    r: Number.parseInt(hex.slice(1, 3), 16),
    g: Number.parseInt(hex.slice(3, 5), 16),
    b: Number.parseInt(hex.slice(5, 7), 16),
  };
}

function srgbToLinear(channel) {
  const normalized = channel / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function getLuminance(hex) {
  const rgb = parseHexColor(hex);

  if (!rgb) {
    return 0;
  }

  const r = srgbToLinear(rgb.r);
  const g = srgbToLinear(rgb.g);
  const b = srgbToLinear(rgb.b);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function isValidHexColor(hex) {
  return HEX_COLOR_PATTERN.test(String(hex || ""));
}

export function getContrastRatio(backgroundColor, textColor) {
  if (!isValidHexColor(backgroundColor) || !isValidHexColor(textColor)) {
    return 0;
  }

  const background = getLuminance(backgroundColor);
  const text = getLuminance(textColor);
  const lighter = Math.max(background, text);
  const darker = Math.min(background, text);

  return (lighter + 0.05) / (darker + 0.05);
}

export function getContrastColor(backgroundColor) {
  if (!isValidHexColor(backgroundColor)) {
    return LIGHT_TEXT;
  }

  const lightRatio = getContrastRatio(backgroundColor, LIGHT_TEXT);
  const darkRatio = getContrastRatio(backgroundColor, DARK_TEXT);
  return lightRatio >= darkRatio ? LIGHT_TEXT : DARK_TEXT;
}

export function normalizeTheme(theme = {}) {
  const backgroundColor = isValidHexColor(theme.backgroundColor)
    ? theme.backgroundColor
    : "#0f172a";
  const accentColor = isValidHexColor(theme.accentColor) ? theme.accentColor : "#22d3ee";
  const requestedTextColor = isValidHexColor(theme.textColor) ? theme.textColor : LIGHT_TEXT;
  const safeTextColor =
    getContrastRatio(backgroundColor, requestedTextColor) >= MIN_CONTRAST_RATIO
      ? requestedTextColor
      : getContrastColor(backgroundColor);

  return {
    backgroundColor,
    textColor: safeTextColor,
    accentColor,
    fontFamily: String(theme.fontFamily || "Space Grotesk"),
  };
}
