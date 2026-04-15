import { useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useForces } from '../context/ForcesContext'
import { ArrowLeft, MapPin, Calendar, Users, Shield, Award, ChevronRight } from 'lucide-react'
import { forceCategoryConfig } from '../data/rankCategories.js'
import armyLogo from '../assets/army_logo.png'
import navyLogo from '../assets/navy_logo.png'
import airForceLogo from '../assets/air_force.png'
import bgbLogo from '../assets/bgb_logo.png'
import policeLogo from '../assets/police_logo.png'
import rabLogo from '../assets/RAB_logo.png'
import coastGuardLogo from '../assets/cost_guard_logo.png'

const logos = {
  army: armyLogo, navy: navyLogo, airforce: airForceLogo,
  bgb: bgbLogo, police: policeLogo, rab: rabLogo, coastguard: coastGuardLogo,
}

const accents = {
  army:       { from: '#14532d', to: '#166534', ring: 'ring-green-500/30',   stat: 'text-green-400',  badge: 'bg-green-500/20 text-green-300 border-green-500/30' },
  navy:       { from: '#1e3a5f', to: '#1e40af', ring: 'ring-blue-500/30',    stat: 'text-blue-400',   badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  airforce:   { from: '#0c4a6e', to: '#0369a1', ring: 'ring-sky-500/30',     stat: 'text-sky-400',    badge: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
  bgb:        { from: '#064e3b', to: '#065f46', ring: 'ring-emerald-500/30', stat: 'text-emerald-400',badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  police:     { from: '#1e1b4b', to: '#3730a3', ring: 'ring-indigo-500/30',  stat: 'text-indigo-400', badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
  rab:        { from: '#450a0a', to: '#991b1b', ring: 'ring-red-500/30',     stat: 'text-red-400',    badge: 'bg-red-500/20 text-red-300 border-red-500/30' },
  coastguard: { from: '#083344', to: '#0e7490', ring: 'ring-cyan-500/30',    stat: 'text-cyan-400',   badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
}

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { show: { transition: { staggerChildren: 0.07 } } }

function RankRow({ rank, i, accent }) {
  return (
    <motion.tr variants={fadeUp} className="border-b border-white/5 hover:bg-white/5 transition-colors">
      <td className={`px-6 py-3 font-black text-sm ${accent.stat}`}>{i + 1}</td>
      <td className="px-6 py-3">
        {rank.insigniaImg ? (
          <div className="rounded-lg overflow-hidden border border-white/10 bg-white/5" style={{ width: 80, aspectRatio: '16/9' }}>
            <img src={rank.insigniaImg} alt={rank.en} className="w-full h-full object-cover" />
          </div>
        ) : (
          <span className="text-xs text-gray-600 italic">—</span>
        )}
      </td>
      <td className="px-3 md:px-6 py-3 font-semibold text-white text-sm">{rank.title}</td>
      <td className="px-3 md:px-6 py-3 text-gray-400 text-sm hidden md:table-cell">{rank.en}</td>
      <td className="px-3 md:px-6 py-3 hidden sm:table-cell">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${accent.badge}`}>{rank.grade}</span>
      </td>
    </motion.tr>
  )
}

function FadeIn({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={className}>
      {children}
    </motion.div>
  )
}

export default function ForceDetail() {
  const { slug } = useParams()
  const { getForce, forces } = useForces()
  const force = getForce(slug)
  const accent = accents[slug] || accents.army
  const logo = logos[slug]

  // other forces for quick nav
  const others = forces.filter((f) => f.slug !== slug).slice(0, 4)

  if (!force) return (
    <div className="min-h-screen bg-[#0a1628] flex flex-col items-center justify-center gap-4 text-white">
      <span className="text-6xl">🔍</span>
      <p className="text-2xl font-bold">বাহিনী পাওয়া যায়নি</p>
      <Link to="/forces" className="btn bg-green-500 hover:bg-green-400 border-none text-white gap-2">
        <ArrowLeft size={16} /> বাহিনী তালিকায় ফিরুন
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0a1628] text-white">

      {/* ══ HERO HEADER ══ */}
      <section className="relative overflow-hidden">
        {/* Gradient bg based on force color */}
        <div className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${accent.from} 0%, #0a1628 60%)` }} />
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a1628] to-transparent" />

        <div className="relative container mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-12 md:pb-20">
          {/* Back */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
            <Link to="/forces" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-6 md:mb-8">
              <ArrowLeft size={16} /> বাহিনী তালিকা
            </Link>
          </motion.div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
            {/* Logo */}
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', duration: 0.7 }}
              className={`w-20 h-20 md:w-28 md:h-28 rounded-2xl bg-white/10 border border-white/20 ${accent.ring} ring-2 flex items-center justify-center overflow-hidden shrink-0 shadow-2xl`}>
              {logo
                ? <img src={logo} alt={force.name} className="w-full h-full object-contain p-2 md:p-3" />
                : <span className="text-4xl md:text-6xl">{force.badge}</span>
              }
            </motion.div>

            {/* Info */}
            <div className="flex-1">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border ${accent.badge} mb-3 inline-block`}>
                  {force.shortName}
                </span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="text-2xl sm:text-3xl md:text-5xl font-black mb-2 md:mb-3 leading-tight">
                {force.name}
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
                className="text-gray-300 italic text-sm md:text-lg mb-3 md:mb-4">
                "{force.motto}"
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-3 md:gap-5 text-xs md:text-sm text-gray-400">
                <span className="flex items-center gap-1.5"><Calendar size={13} className="opacity-60" /> প্রতিষ্ঠা: {force.founded}</span>
                <span className="flex items-center gap-1.5"><MapPin size={13} className="opacity-60" /> {force.headquarters}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section className="container mx-auto px-4 md:px-8 -mt-4 md:-mt-6 mb-8 md:mb-10">
        <FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            {[
              { label: 'মোট সদস্য', value: force.stats?.personnel?.toLocaleString(), icon: <Users size={16} /> },
              { label: 'ইউনিট', value: force.stats?.units, icon: <Shield size={16} /> },
              { label: 'বিভাগ', value: force.stats?.divisions, icon: <Award size={16} /> },
              { label: 'র‍্যাংক', value: force.ranks?.length, icon: <Award size={16} /> },
            ].map((s) => (
              <div key={s.label}
                className="rounded-2xl border border-white/10 p-3 md:p-5 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)' }}>
                <div className={`flex justify-center mb-1 md:mb-2 ${accent.stat}`}>{s.icon}</div>
                <p className={`text-xl md:text-2xl font-black ${accent.stat}`}>{s.value}</p>
                <p className="text-gray-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ══ DESCRIPTION ══ */}
      <section className="container mx-auto px-4 md:px-8 mb-8 md:mb-10 max-w-4xl">
        <FadeIn>
          <div className="rounded-2xl border border-white/10 p-4 md:p-7"
            style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
            <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 flex items-center gap-2">
              <span className={accent.stat}><Shield size={18} /></span> পরিচিতি
            </h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">{force.description}</p>
          </div>
        </FadeIn>
      </section>

      {/* ══ RANKS TABLE ══ */}
      <section className="container mx-auto px-4 md:px-8 mb-12 md:mb-16 max-w-4xl">
        <FadeIn>
          <div className="rounded-2xl border border-white/10 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-xl font-bold">র‍্যাংক কাঠামো</h2>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${accent.badge}`}>
                {force.ranks?.length}টি র‍্যাংক
              </span>
            </div>

            {/* Grouped by category */}
            {(() => {
              const catConfig = forceCategoryConfig[slug] || forceCategoryConfig.army
              const allCatValues = catConfig.map(c => c.value)
              // ranks with unknown/missing category go to last group
              const grouped = catConfig.map((c, ci) => ({
                ...c,
                ranks: (force.ranks || []).filter(r =>
                  r.category === c.value ||
                  (ci === catConfig.length - 1 && !allCatValues.includes(r.category))
                )
              })).filter(g => g.ranks.length > 0)

              // If no category data, show flat table
              if (grouped.length === 0) {
                return (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10 text-xs text-gray-500 uppercase tracking-wider">
                          <th className="px-3 md:px-6 py-2 md:py-3 text-left w-8 md:w-10">#</th>
                          <th className="px-3 md:px-6 py-2 md:py-3 text-left">ইনসিগনিয়া</th>
                          <th className="px-3 md:px-6 py-2 md:py-3 text-left">র‍্যাংক (বাংলা)</th>
                          <th className="px-3 md:px-6 py-2 md:py-3 text-left hidden md:table-cell">Rank (English)</th>
                          <th className="px-3 md:px-6 py-2 md:py-3 text-left hidden sm:table-cell">গ্রেড</th>
                        </tr>
                      </thead>
                      <motion.tbody variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
                        {force.ranks?.map((rank, i) => (
                          <RankRow key={i} rank={rank} i={i} accent={accent} />
                        ))}
                      </motion.tbody>
                    </table>
                  </div>
                )
              }

              return grouped.map((group, gi) => (
                <div key={group.value}>
                  <div className={`flex items-center gap-3 px-6 py-3 border-b border-white/5 ${group.bg} border-l-2`}>
                    <span className={`text-xs font-black uppercase tracking-wider ${group.color}`}>{group.label}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${group.badge}`}>{group.ranks.length}টি</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5 text-xs text-gray-600 uppercase tracking-wider">
                          <th className="px-6 py-2 text-left w-10">#</th>
                          <th className="px-6 py-2 text-left">ইনসিগনিয়া</th>
                          <th className="px-6 py-2 text-left">র‍্যাংক (বাংলা)</th>
                          <th className="px-6 py-2 text-left hidden md:table-cell">Rank (English)</th>
                          <th className="px-6 py-2 text-left hidden sm:table-cell">গ্রেড</th>
                        </tr>
                      </thead>
                      <motion.tbody variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
                        {group.ranks.map((rank, i) => (
                          <RankRow key={i} rank={rank} i={i} accent={accent} />
                        ))}
                      </motion.tbody>
                    </table>
                  </div>
                </div>
              ))
            })()}
          </div>
        </FadeIn>
      </section>

      {/* ══ OTHER FORCES ══ */}
      {others.length > 0 && (
        <section className="container mx-auto px-4 md:px-8 pb-20 max-w-4xl">
          <FadeIn>
            <h2 className="text-lg font-bold text-gray-400 mb-4">অন্যান্য বাহিনী</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {others.map((f) => (
                <Link key={f.slug} to={`/forces/${f.slug}`}>
                  <motion.div whileHover={{ scale: 1.04, y: -3 }} transition={{ type: 'spring', stiffness: 300 }}
                    className="rounded-xl border border-white/10 p-4 flex items-center gap-3 hover:border-white/20 transition-colors group"
                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden shrink-0">
                      {logos[f.slug]
                        ? <img src={logos[f.slug]} alt={f.name} className="w-full h-full object-contain p-1" />
                        : <span className="text-xl">{f.badge}</span>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-semibold truncate">{f.shortName}</p>
                    </div>
                    <ChevronRight size={14} className="text-gray-600 group-hover:text-white transition-colors shrink-0" />
                  </motion.div>
                </Link>
              ))}
            </div>
          </FadeIn>
        </section>
      )}

    </div>
  )
}
