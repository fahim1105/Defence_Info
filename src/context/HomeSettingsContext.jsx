import { createContext, useContext, useState, useEffect } from 'react'
import { fetchHomeSettings, updateHomeSettings } from '../api/api'
import { quickStats, threeWings, unMissions, latestNews, birShreshtho, timeline } from '../data/homeData'

const HomeSettingsContext = createContext(null)

// fallback defaults (when backend not available)
const DEFAULTS = {
  heroHeadline: 'Guardians of the Nation',
  heroSubtitle: 'বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর র‍্যাংক, ইতিহাস ও বিস্তারিত তথ্য',
  heroVideoEnabled: true,
  quickStats,
  wings: threeWings,
  unMissions,
  latestNews,
  birShreshtho,
  timeline,
}

export function HomeSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHomeSettings()
      .then((data) => { if (data && data.heroHeadline) setSettings(data) })
      .catch(() => {}) // use defaults on error
      .finally(() => setLoading(false))
  }, [])

  const saveSettings = async (updated) => {
    const res = await updateHomeSettings(updated)
    if (res && res.heroHeadline) setSettings(res)
    return res
  }

  return (
    <HomeSettingsContext.Provider value={{ settings, loading, saveSettings }}>
      {children}
    </HomeSettingsContext.Provider>
  )
}

export const useHomeSettings = () => useContext(HomeSettingsContext)
