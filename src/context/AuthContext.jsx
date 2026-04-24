import { createContext, useContext, useState } from 'react'

const MOBILE_KEY = 'ap-lb-mobile'
const AGENCY_KEY = 'ap-lb-agency'
const AuthCtx = createContext(null)

function lsGet(key) {
  try { return localStorage.getItem(key) || '' } catch { return '' }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, val) } catch { /* incognito / storage full */ }
}
function lsRemove(key) {
  try { localStorage.removeItem(key) } catch { /* ignore */ }
}

export function AuthProvider({ children }) {
  const [mobile, setMobileState]     = useState(() => lsGet(MOBILE_KEY))
  const [agencyName, setAgencyState] = useState(() => lsGet(AGENCY_KEY))

  const saveProfile = (num, agency) => {
    if (num) lsSet(MOBILE_KEY, num)
    if (agency !== undefined) lsSet(AGENCY_KEY, agency)
    if (num) setMobileState(num)
    if (agency !== undefined) setAgencyState(agency)
  }

  const logout = () => {
    lsRemove(MOBILE_KEY)
    lsRemove(AGENCY_KEY)
    setMobileState('')
    setAgencyState('')
  }

  return (
    <AuthCtx.Provider value={{ mobile, agencyName, saveProfile, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)
