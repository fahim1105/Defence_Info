import { createContext, useContext, useState, useEffect } from 'react'
import { fetchForces, updateForceAPI } from '../api/api'
import { forces as initialForces } from '../data/forces'

const ForcesContext = createContext(null)

export function ForcesProvider({ children }) {
  const [forces, setForces] = useState(initialForces)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchForces()
      .then((backendData) => {
        if (Array.isArray(backendData) && backendData.length > 0) {
          // Patch ranks category from static data if missing/wrong
          const patched = backendData.map((bf) => {
            const staticForce = initialForces.find((f) => f.slug === bf.slug)
            if (!staticForce) return bf
            const patchedRanks = (bf.ranks || []).map((rank) => {
              if (rank.category) return rank // already has category, keep it
              // match by English name or title
              const staticRank = staticForce.ranks.find(
                (sr) => sr.en === rank.en || sr.title === rank.title
              )
              if (staticRank?.category) return { ...rank, category: staticRank.category }
              return rank
            })
            return { ...bf, ranks: patchedRanks }
          })
          const backendSlugs = patched.map((f) => f.slug)
          const missingFromBackend = initialForces.filter((f) => !backendSlugs.includes(f.slug))
          setForces([...patched, ...missingFromBackend])
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const updateForce = async (slug, updatedData) => {
    try {
      const updated = await updateForceAPI(slug, updatedData)
      if (updated._id || updated.slug) {
        setForces((prev) => prev.map((f) => (f.slug === slug ? updated : f)))
        return updated
      }
    } catch {
      // fallback local update
    }
    setForces((prev) => prev.map((f) => (f.slug === slug ? { ...f, ...updatedData } : f)))
    return updatedData
  }

  const getForce = (slug) => forces.find((f) => f.slug === slug)

  return (
    <ForcesContext.Provider value={{ forces, loading, error, updateForce, getForce }}>
      {children}
    </ForcesContext.Provider>
  )
}

export const useForces = () => useContext(ForcesContext)
