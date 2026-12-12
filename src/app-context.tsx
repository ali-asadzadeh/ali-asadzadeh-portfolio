import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dicts, type Dict, type Lang } from "./i18n";

type Theme = "light" | "dark";

interface AppState {
  lang: Lang;
  t: Dict;
  isFa: boolean;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const Ctx = createContext<AppState | null>(null);

const getInitialTheme = (): Theme => {
  try {
    const saved = localStorage.getItem("aa-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* noop */
  }
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches)
    return "dark";
  return "light";
};

const getInitialLang = (): Lang => {
  try {
    const saved = localStorage.getItem("aa-lang");
    if (saved === "fa" || saved === "en") return saved;
  } catch {
    /* noop */
  }
  return "fa";
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const t = dicts[lang];
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
    document.title = t.lang === "fa" ? "علی اسدزاده — طراحی و توسعه تجربه‌های دیجیتال" : "Ali Asadzadeh — Digital Experience Design & Development";
    try {
      localStorage.setItem("aa-lang", lang);
    } catch {
      /* noop */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("aa-theme", theme);
    } catch {
      /* noop */
    }
  }, [theme]);

  const toggleLang = useCallback(() => setLang((l) => (l === "fa" ? "en" : "fa")), []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "light" ? "dark" : "light")), []);

  const value = useMemo<AppState>(
    () => ({ lang, t: dicts[lang], isFa: lang === "fa", toggleLang, theme, toggleTheme }),
    [lang, theme, toggleLang, toggleTheme],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
