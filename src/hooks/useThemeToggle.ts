import { useEffect } from "react";
import { useMantineColorScheme } from "@mantine/core";

export function useThemeToggle() {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("jobhook-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const toggleTheme = () => {
    setColorScheme(isDark ? "light" : "dark");
  };

  return { isDark, colorScheme, toggleTheme, setColorScheme };
}
