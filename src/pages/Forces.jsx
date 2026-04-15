import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForces } from '../context/ForcesContext'
import ForceCard from '../components/ForceCard'
import { Shield, Search, X } from 'lucide-react'

const categories = ['সব', 'সামরিক', 'আধাসামরিক', 'পুলিশ']
const categoryMap = {
  'সামরিক':    ['army', 'navy', 'airforce'],
  'আধাসামরিক': ['bgb', 'rab', 'coastguard'],
  'পুলিশ':     ['police'],
}

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }
const stagger = { show: { transition: { staggerChildren: 0.08 } } }

export default function Forces() {
  const { forces, loading, error } = useForces()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('সব')

  const filtered = forces.filter((f) => {
    const matchSearch = !search.trim() ||
      f.name?.toLowerCase().includes(search.toLowerCase()) ||
      f.shortName?.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'সব' || (categoryMap[activeCategory] || []).includes(f.slug)
    return matchSearch && matchCat
  })

  if (loading) return (
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-green-500/30 border-t-green-500 animate-spin" />
        <p className="text-gray-400 text-sm">লোড হচ্ছে...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center">
      <p className="text-red-400 font-bold">{error}</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">

      {/* Hero Banner */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-1/3 w-56 md:w-72 h-56 md:h-72 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-56 md:w-72 h-56 md:h-72 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative container mx-auto px-4 md:px-8 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.7 }}
            className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4 md:mb-5">
            <Shield size={24} className="text-green-400" />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-green-400 text-xs md:text-sm font-semibold tracking-[0.2em] md:tracking-[0.3em] uppercase mb-3">
            Bangladesh Defence Forces
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 leading-tight">
            বাহিনী{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">সমূহ</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-gray-400 text-sm max-w-xl mx-auto mb-6 md:mb-8 px-2">
            বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর র‍্যাংক কাঠামো, ইতিহাস ও বিস্তারিত তথ্য
          </motion.p>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="relative max-w-md mx-auto px-2 md:px-0">
            <div className="flex items-center bg-white/5 border border-white/15 rounded-2xl px-3 md:px-4 py-2.5 md:py-3 gap-2 md:gap-3 focus-within:border-green-500/50 transition-colors">
              <Search size={15} className="text-gray-500 shrink-0" />
              <input type="text" placeholder="বাহিনী খুঁজুন..."
                className="bg-transparent text-white placeholder-gray-500 flex-1 outline-none text-sm min-w-0"
                value={search} onChange={(e) => setSearch(e.target.value)} />
              {search && (
                <button onClick={() => setSearch('')} className="text-gray-500 hover:text-white transition-colors shrink-0">
                  <X size={14} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="container mx-auto px-4 md:px-8 mb-6 md:mb-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-green-500 text-white shadow-md shadow-green-500/30'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}>
              {cat}
              {cat !== 'সব' && (
                <span className="ml-1 text-xs opacity-60">
                  {(categoryMap[cat] || []).filter(s => forces.find(f => f.slug === s)).length}
                </span>
              )}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-500">{filtered.length}টি বাহিনী</span>
        </motion.div>
      </section>

      {/* Cards Grid */}
      <section className="container mx-auto px-4 md:px-8 pb-16 md:pb-20">
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 md:py-20 gap-3">
            <span className="text-4xl md:text-5xl">🔍</span>
            <p className="text-gray-400">কোনো বাহিনী পাওয়া যায়নি</p>
            <button onClick={() => { setSearch(''); setActiveCategory('সব') }}
              className="btn btn-sm bg-white/10 border-white/10 text-white hover:bg-white/20 mt-2">
              রিসেট করুন
            </button>
          </motion.div>
        ) : (
          <motion.div variants={stagger} initial="hidden" animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 items-stretch">
            {filtered.map((force, i) => (
              <ForceCard key={force.slug} force={force} index={i} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  )
}
