import { useEffect, useState } from "react";

export default function useTheme() {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const [isDark, setIsDark] = useState(media.matches);

  useEffect(() => {
    const handler = (e) => setIsDark(e.matches);

    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  return isDark ? "dark" : "light";
}