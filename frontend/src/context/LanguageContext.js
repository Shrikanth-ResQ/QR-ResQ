import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  const t = translations[lang];

  const toggleLang = () => setLang((prev) => (prev === "en" ? "kn" : "en"));

  useEffect(() => {
    if (lang === "kn") {
      document.documentElement.classList.add("lang-kn");
    } else {
      document.documentElement.classList.remove("lang-kn");
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
