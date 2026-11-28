type ThemeMode = 'light' | 'dark' | 'system';
type ThemeClass = Record<Exclude<ThemeMode, 'system'>, string>;

const applyTheme = (theme: ThemeMode, themeClass: ThemeClass) => {
  const htmlElement = document.documentElement;

  htmlElement.classList.remove(themeClass.dark, themeClass.light);

  switch (theme) {
    case 'light': {
      htmlElement.classList.add(themeClass.light);

      break;
    }
    case 'dark': {
      htmlElement.classList.add(themeClass.dark);

      break;
    }
    case 'system': {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      htmlElement.classList.add(systemDark ? themeClass.dark : themeClass.light);

      break;
    }
    default: {
      const _exhaustive: never = theme;
      throw new Error(`Unknown theme: ${_exhaustive}`);
    }
  }
};

export { applyTheme };
export type { ThemeClass, ThemeMode };
