const tintColorLight = '#2f95dc';
const tintColorDark = '#fff';
export const primary = '#7F56D9'; // Checkmark & main tint color
const gradientStart = '#A855F7'; 
const gradientEnd = '#EC4899';

export default {
  light: {
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    gradient: [gradientStart, gradientEnd] as const,
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
  },
};
