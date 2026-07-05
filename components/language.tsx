"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { UI, tr, type Lang, type Localized, type UIKey } from "@/lib/i18n";

type LangContextValue = { lang: Lang; setLang: (l: Lang) => void };

const LangContext = createContext<LangContextValue>({
  lang: "es",
  setLang: () => {},
});

export function LanguageProvider({
  children,
  initial = "es",
}: {
  children: ReactNode;
  initial?: Lang;
}) {
  const [lang, setLang] = useState<Lang>(initial);

  useEffect(() => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem("rv-lang") : null;
    if (stored === "es" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("rv-lang", lang);
      document.documentElement.lang = lang;
    } catch {
      // localStorage no disponible: sin persistencia, no es crítico.
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

// Devuelve el idioma, el setter, las cadenas de UI ya traducidas (`t`) y un
// traductor `tr` para contenido dinámico.
export function useT() {
  const { lang, setLang } = useContext(LangContext);
  const t = Object.fromEntries(
    Object.keys(UI).map((k) => [k, tr(UI[k as UIKey], lang)]),
  ) as Record<UIKey, string>;
  return {
    lang,
    setLang,
    t,
    tr: (v: Localized | string | null | undefined) => tr(v, lang),
  };
}
