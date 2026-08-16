import type { Theme } from "@/providers/ThemeProvider";

export default class ThemeService {
  setTheme(theme: Theme) {
    localStorage.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }

  getThemeFromLocalStorage(): Theme {
    return localStorage.theme === "light" ? "light" : "dark";
  }
}
