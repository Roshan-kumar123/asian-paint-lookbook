import { createContext, useContext, useState, useCallback } from 'react'
import { COPY } from '../lib/i18n'

const LangCtx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('ap-lb-lang') || 'en' } catch { return 'en' }
  })

  const setLang = useCallback((l) => {
    setLangState(l)
    try { localStorage.setItem('ap-lb-lang', l) } catch {}
  }, [])

  const t = COPY[lang] || COPY.en

  return (
    <LangCtx.Provider value={{ lang, setLang, t }}>
      {children}
    </LangCtx.Provider>
  )
}

export function useLang() {
  return useContext(LangCtx)
}
