/**
 * Paleta de cores predefinidas para rotinas e eventos
 */
export const predefinedColors = [
  '#FF6B6B', // Vermelho
  '#4ECDC4', // Turquesa
  '#45B7D1', // Azul Claro
  '#FFA07A', // Salmão
  '#98D8C8', // Verde Menta
  '#F7DC6F', // Amarelo
  '#BB8FCE', // Roxo Claro
  '#85C1E2', // Azul Bebê
  '#F8B88B', // Laranja Claro
  '#C9A0DC', // Lavanda
  '#7DCEA0', // Verde Claro
  '#F1948A', // Rosa Coral
];

/**
 * Retorna uma cor aleatória da paleta
 */
export function getRandomColor(): string {
  const randomIndex = Math.floor(Math.random() * predefinedColors.length);
  return predefinedColors[randomIndex];
}

/**
 * Retorna uma cor com base em um índice (útil para sequências)
 */
export function getColorByIndex(index: number): string {
  return predefinedColors[index % predefinedColors.length];
}

/**
 * Converte cor hex para RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Converte RGB para hex
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/**
 * Retorna uma versão mais clara da cor (útil para backgrounds)
 */
export function lightenColor(hex: string, percent: number = 20): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  const increase = (value: number) => {
    const newValue = Math.round(value + (255 - value) * (percent / 100));
    return Math.min(255, newValue);
  };

  return rgbToHex(increase(rgb.r), increase(rgb.g), increase(rgb.b));
}

/**
 * Retorna uma versão mais escura da cor
 */
export function darkenColor(hex: string, percent: number = 20): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  const decrease = (value: number) => {
    const newValue = Math.round(value * (1 - percent / 100));
    return Math.max(0, newValue);
  };

  return rgbToHex(decrease(rgb.r), decrease(rgb.g), decrease(rgb.b));
}

/**
 * Retorna cor de texto (branco ou preto) com base no contraste da cor de fundo
 */
export function getContrastTextColor(backgroundColor: string): '#FFFFFF' | '#000000' {
  const rgb = hexToRgb(backgroundColor);
  if (!rgb) return '#000000';

  // Calcula luminância relativa (fórmula WCAG)
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;

  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

/**
 * Retorna cor com opacidade
 */
export function addOpacity(hex: string, opacity: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
}
