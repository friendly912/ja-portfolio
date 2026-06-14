import { createContext, useContext, useState } from 'react';

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('ja');
  const toggle = () => setLang(l => l === 'ja' ? 'en' : 'ja');
  return (
    <LangContext.Provider value={{ lang, toggle, isEn: lang === 'en' }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
