import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useForces } from '../context/ForcesContext'
import { useHomeSettings } from '../context/HomeSettingsContext'
import { Search, ArrowRight, ChevronRight } from 'lucide-react'
import { FaFlag } from 'react-icons/fa'
import heroVideo from '../assets/copy_C6C399D5-B51B-4212-9AF7-99E001F70C88.MOV'
import armyLogo from '../assets/army_logo.png'
import navyLogo from '../assets/navy_logo.png'
import airForceLogo from '../assets/air_force.png'
import bgbLogo from '../assets/bgb_logo.png'
import coastGuardLogo from '../assets/cost_guard_logo.png'
import policeLogo from '../assets/police_logo.png'
import rabLogo from '../assets/RAB_logo.png'
import unLogo from '../assets/UN_logo.png'

const defaultLogos = {
  army: armyLogo, navy: navyLogo, airforce: airForceLogo,
  bgb: bgbLogo, coastguard: coastGuardLogo, police: policeLogo, rab: rabLogo, un: unLogo,
}

function useCountUp(end, duration = 2000, started) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setCount(Math.floor(p * end))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, end, duration])
  return count
}

function AnimatedStat({ value, suffix, label, icon }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useCountUp(value, 2000, inView)
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-1 p-3 md:p-4"
    >
      <span className="text-2xl md:text-3xl mb-1">{icon}</span>
      <span className="text-2xl md:text-4xl font-black text-white">{count.toLocaleString()}{suffix}</span>
      <span className="text-xs text-green-200 text-center">{label}</span>
    </motion.div>
  )
}

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

export default function Home() {
  const { forces } = useForces()
  const { settings } = useHomeSettings()
  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (!search.trim() || search.length < 2) { setSearchResults([]); return }
    const q = search.toLowerCase()
    const results = []
    forces.forEach((f) => {
      if (f.name?.toLowerCase().includes(q) || f.shortName?.toLowerCase().includes(q))
        results.push({ type: 'force', label: f.name, sub: f.shortName, slug: f.slug, badge: f.badge })
      f.ranks?.forEach((r) => {
        if (r.title?.toLowerCase().includes(q) || r.en?.toLowerCase().includes(q))
          results.push({ type: 'rank', label: r.title, sub: `${r.en} · ${f.shortName}`, slug: f.slug, badge: f.badge })
      })
    })
    setSearchResults(results.slice(0, 6))
  }, [search, forces])

  const { heroHeadline, heroSubtitle, heroVideoEnabled, quickStats, wings, unMissions, latestNews, birShreshtho, timeline } = settings

  return (
    <div className="overflow-x-hidden">

      {/* ══ 1. HERO ══ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {heroVideoEnabled ? (
          <>
            <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src={heroVideo} />
            <div className="absolute inset-0 bg-black/60" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#0a2e1a]" />
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-green-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 rounded-full blur-3xl" />
          </>
        )}

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1 }} className="flex justify-center mb-5 md:mb-6">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-4xl md:text-5xl shadow-2xl">
              🇧🇩
            </div>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-green-400 font-semibold tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm uppercase mb-3">
            Bangladesh Armed Forces
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4">
            {heroHeadline?.split(' ').slice(0, -2).join(' ')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              {heroHeadline?.split(' ').slice(-2).join(' ')}
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="text-gray-300 text-sm md:text-lg mb-6 md:mb-8 max-w-xl mx-auto px-2">
            {heroSubtitle}
          </motion.p>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="relative max-w-lg mx-auto mb-6 md:mb-8 px-2 md:px-0">
            <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 md:px-4 py-2.5 md:py-3 gap-2 md:gap-3 shadow-2xl">
              <Search size={16} className="text-gray-400 shrink-0" />
              <input type="text" placeholder="র‍্যাংক বা বাহিনী খুঁজুন..."
                className="bg-transparent text-white placeholder-gray-400 flex-1 outline-none text-sm min-w-0"
                value={search} onChange={(e) => setSearch(e.target.value)} />
              {search && <button onClick={() => setSearch('')} className="text-gray-400 hover:text-white text-xs shrink-0">✕</button>}
            </div>
            {searchResults.length > 0 && (
              <div className="absolute top-full mt-2 left-2 right-2 md:left-0 md:right-0 bg-[#0d2137]/95 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50">
                {searchResults.map((r, i) => (
                  <button key={i} onClick={() => { navigate(`/forces/${r.slug}`); setSearch('') }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left">
                    <span className="text-xl">{r.badge}</span>
                    <div className="min-w-0">
                      <p className="text-white text-sm font-medium truncate">{r.label}</p>
                      <p className="text-gray-400 text-xs truncate">{r.sub}</p>
                    </div>
                    <span className="ml-auto text-xs text-gray-500 capitalize shrink-0">{r.type}</span>
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            className="flex gap-3 md:gap-4 justify-center flex-wrap px-4">
            <Link to="/forces" className="btn btn-sm md:btn-lg bg-green-500 hover:bg-green-400 border-none text-white gap-2 shadow-lg shadow-green-500/30">
              Explore Forces <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn btn-sm md:btn-lg btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/50">
              আমাদের সম্পর্কে
            </Link>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs flex flex-col items-center gap-1">
          <span>scroll</span>
          <div className="w-px h-6 md:h-8 bg-white/20" />
        </motion.div>
      </section>

      {/* ══ 2. QUICK STATS ══ */}
      <section className="bg-gradient-to-r from-green-900 via-green-800 to-emerald-900 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {quickStats?.map((s) => (
              <AnimatedStat key={s.label} value={s.value} suffix={s.suffix} label={s.label} icon={s.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. WINGS ══ */}
      <section className="py-12 md:py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <p className="text-green-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-2">বাহিনীসমূহ</p>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">The Wings of Defence</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">বাংলাদেশের সামরিক ও আধাসামরিক বাহিনীর সংক্ষিপ্ত পরিচিতি</p>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {wings?.map((wing) => (
              <motion.div key={wing.slug} variants={fadeUp}>
                <Link to={`/forces/${wing.slug}`}>
                  <motion.div whileHover={{ scale: 1.02, y: -3 }} transition={{ type: 'spring', stiffness: 300 }}
                    className="relative rounded-2xl border border-white/10 p-4 md:p-6 h-full cursor-pointer overflow-hidden group"
                    style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <div className="mb-3 md:mb-4 flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-xl bg-white/10 border border-white/10 overflow-hidden">
                      {wing.logoImg ? (
                        <img src={wing.logoImg} alt={wing.name} className="w-full h-full object-contain p-1" />
                      ) : defaultLogos[wing.slug] ? (
                        <img src={defaultLogos[wing.slug]} alt={wing.name} className="w-full h-full object-contain p-1" />
                      ) : (
                        <span className="text-3xl">{wing.badge}</span>
                      )}
                    </div>
                    <h3 className="text-white font-bold text-base md:text-lg mb-2">{wing.name}</h3>
                    <p className="text-gray-300 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">{wing.intro}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 text-xs font-semibold">{wing.personnel}</span>
                      <ChevronRight size={14} className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-6 md:mt-8">
            <Link to="/forces" className="btn btn-sm md:btn-md btn-outline border-green-500/50 text-green-400 hover:bg-green-500/10 gap-2">
              সব বাহিনী দেখুন <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 4. UN PEACEKEEPING ══ */}
      <section className="py-12 md:py-20 bg-[#060f1e]">
        <div className="container mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-2">Global Presence</p>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">UN Peacekeeping Missions</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">বাংলাদেশ বিশ্বের শীর্ষ UN শান্তিরক্ষা অবদানকারী দেশ</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex justify-center mb-6 md:mb-10">
            <div className="flex items-center gap-3 md:gap-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl px-5 md:px-8 py-3 md:py-4 backdrop-blur-sm">
              <span className="text-3xl md:text-5xl">🌍</span>
              <div>
                <p className="text-white font-black text-xl md:text-2xl">#1 Contributor</p>
                <p className="text-blue-300 text-xs md:text-sm">UN Peacekeeping Forces Worldwide</p>
              </div>
            </div>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {unMissions?.map((m) => (
              <motion.div key={m.mission} variants={fadeUp}
                className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-5 hover:border-blue-500/30 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <span className="font-bold text-white text-base md:text-lg">{m.mission}</span>
                  <span className="badge badge-sm bg-blue-500/20 text-blue-300 border-blue-500/30 shrink-0 ml-2">{m.troops}</span>
                </div>
                <p className="text-gray-400 text-sm">{m.country}</p>
                <p className="text-gray-500 text-xs mt-1">{m.year}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 5. LATEST NEWS ══ */}
      <section className="py-12 md:py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <p className="text-yellow-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-2">সর্বশেষ</p>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">Latest Updates</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-3xl mx-auto">
            {latestNews?.map((n, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ x: 4 }}
                className="flex items-center gap-3 md:gap-4 bg-white/5 border border-white/10 rounded-xl p-3 md:p-4 hover:border-yellow-500/30 transition-all">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                  {n.slug && defaultLogos[n.slug] ? (
                    <img src={defaultLogos[n.slug]} alt={n.tag} className="w-full h-full object-contain p-1" />
                  ) : (
                    <span className="text-lg">🌍</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug">{n.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="badge badge-xs bg-yellow-500/20 text-yellow-300 border-yellow-500/30 shrink-0">{n.tag}</span>
                    <span className="text-gray-500 text-xs">{n.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 6. BIR SRESHTHO ══ */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-[#060f1e] to-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <p className="text-red-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-2">সর্বোচ্চ বীরত্ব পুরস্কার</p>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">বীর শ্রেষ্ঠ</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">১৯৭১ সালের মুক্তিযুদ্ধে সর্বোচ্চ আত্মত্যাগকারী বীর সেনানী</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {birShreshtho?.map((b, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.03 }}
                className="relative bg-gradient-to-br from-red-900/20 to-red-800/10 border border-red-500/20 rounded-2xl p-3 md:p-5 text-center overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xl md:text-2xl mx-auto mb-2 md:mb-3">🎖️</div>
                <h3 className="text-white font-bold text-xs md:text-sm mb-1">{b.name}</h3>
                <p className="text-red-300 text-xs mb-1">{b.rank}</p>
                <p className="text-gray-400 text-xs">{b.branch}</p>
                <p className="text-gray-500 text-xs mt-1 md:mt-2 italic">{b.action}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 7. TIMELINE ══ */}
      <section className="py-12 md:py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <p className="text-emerald-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-2">ইতিহাস</p>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">Defence Timeline</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-emerald-500/20 to-transparent md:-translate-x-1/2" />
            <div className="flex flex-col gap-6 md:gap-8">
              {timeline?.map((t, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 md:items-center pl-10 md:pl-0 md:gap-4 md:flex-row">
                  {/* Mobile: left-aligned, Desktop: alternating */}
                  <div className="hidden md:block flex-1 text-right">
                    {i % 2 === 0 && (
                      <div className="inline-block bg-white/5 border border-white/10 rounded-xl px-4 py-3 hover:border-emerald-500/30 transition-colors">
                        <p className="text-emerald-400 font-black text-lg">{t.year}</p>
                        <p className="text-gray-300 text-sm">{t.event}</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute left-4 md:static w-4 h-4 rounded-full bg-emerald-500 border-2 border-emerald-300 shrink-0 shadow-lg shadow-emerald-500/50 z-10 md:translate-x-0" />
                  <div className="flex-1 md:hidden">
                    <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 hover:border-emerald-500/30 transition-colors">
                      <p className="text-emerald-400 font-black">{t.year}</p>
                      <p className="text-gray-300 text-sm">{t.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:block flex-1">
                    {i % 2 !== 0 && (
                      <div className="inline-block bg-white/5 border border-white/10 rounded-xl px-4 py-3 hover:border-emerald-500/30 transition-colors">
                        <p className="text-emerald-400 font-black text-lg">{t.year}</p>
                        <p className="text-gray-300 text-sm">{t.event}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 8. CTA ══ */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-green-900 to-emerald-900 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto px-4">
          <FaFlag className="text-red-400 text-3xl md:text-4xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-4xl font-black text-white mb-4">বাংলাদেশের বীর সেনানীদের জানুন</h2>
          <p className="text-green-200 text-sm md:text-base mb-6 md:mb-8 max-w-xl mx-auto">প্রতিটি বাহিনীর র‍্যাংক কাঠামো, ইতিহাস ও বিস্তারিত তথ্য এক জায়গায়</p>
          <Link to="/forces" className="btn btn-sm md:btn-lg bg-white text-green-900 hover:bg-green-50 font-bold gap-2 shadow-xl">
            সব বাহিনী দেখুন <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
