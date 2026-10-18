
import { create } from 'zustand';
import themes from '../utils/colors';
import sfConstraints from '../utils/spacing';
import { setItem } from '../utils/storage';

export const useTheme = create((set, get) => ({
  themeMode: 'light',
  colors: themes.light,
  fSize: sfConstraints.fontSize,
  spacing: sfConstraints.spacing,

 setTheme: async (selectedTheme) => {
  await setItem('themeMode', selectedTheme);

  set({
    themeMode: selectedTheme,
    colors: themes[selectedTheme],
  });
},

  toggleTheme: async () => {
    const currentTheme = get().themeMode;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    await setItem('themeMode', newTheme);

    set({
      themeMode: newTheme,
      colors: themes[newTheme],
    });
  },
}));

export default useTheme;
