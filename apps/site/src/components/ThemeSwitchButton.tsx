"use client";
import { ButtonHTMLAttributes, useCallback, useEffect } from "react";
import ThemeService from "@/services/ThemeService";
import { useThemeContext } from "@/providers/ThemeProvider";
import { MoonIcon, SunIcon } from "lucide-react";
const themeService = new ThemeService();

export default function ThemeSwitchButton(
  props: ButtonHTMLAttributes<HTMLButtonElement>,
) {
  const { theme, setTheme } = useThemeContext();
  const onThemeToggleClick = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    changeTheme(nextTheme);
  };

  const changeTheme = useCallback(
    (newTheme: "light" | "dark") => {
      setTheme(newTheme);
      themeService.setTheme(newTheme);
    },
    [setTheme],
  );

  useEffect(() => {
    const localStorageTheme = themeService.getThemeFromLocalStorage();
    changeTheme(localStorageTheme);
  }, [changeTheme]);

  return (
    <button
      {...props}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="group grid size-10 place-items-center rounded-md border border-forest/10 text-navy transition duration-200 hover:bg-forest/5 active:translate-y-px dark:border-cream/20 dark:text-sage dark:hover:bg-cream/[0.12]"
      onClick={onThemeToggleClick}
      type="button"
    >
      {theme === "light" ? (
        <MoonIcon
          className="size-4 transition-transform group-hover:-rotate-6"
          strokeWidth={1.75}
        />
      ) : (
        <SunIcon
          className="size-4 transition-transform group-hover:rotate-12"
          strokeWidth={1.75}
        />
      )}
    </button>
  );
}
