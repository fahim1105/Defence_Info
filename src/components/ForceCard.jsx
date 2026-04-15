import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Users, Award } from 'lucide-react'
import armyLogo from '../assets/army_logo.png'
import navyLogo from '../assets/navy_logo.png'
import airForceLogo from '../assets/air_force.png'
import bgbLogo from '../assets/bgb_logo.png'
import policeLogo from '../assets/police_logo.png'
import rabLogo from '../assets/RAB_logo.png'
import coastGuardLogo from '../assets/cost_guard_logo.png'

const logos = {
  army: armyLogo,
  navy: navyLogo,
  airforce: airForceLogo,
  bgb: bgbLogo,
  police: policeLogo,
  rab: rabLogo,
  coastguard: coastGuardLogo,
}

const accentColors = {
  army:       { border: 'border-green-500/30',   glow: 'shadow-green-500/10',   tag: 'bg-green-500/20 text-green-300',    bar: 'from-green-600 to-green-400' },
  navy:       { border: 'border-blue-500/30',    glow: 'shadow-blue-500/10',    tag: 'bg-blue-500/20 text-blue-300',      bar: 'from-blue-700 to-blue-500' },
  airforce:   { border: 'border-sky-500/30',     glow: 'shadow-sky-500/10',     tag: 'bg-sky-500/20 text-sky-300',        bar: 'from-sky-600 to-sky-400' },
  bgb:        { border: 'border-emerald-500/30', glow: 'shadow-emerald-500/10', tag: 'bg-emerald-500/20 text-emerald-300', bar: 'from-emerald-700 to-emerald-500' },
  police:     { border: 'border-indigo-500/30',  glow: 'shadow-indigo-500/10',  tag: 'bg-indigo-500/20 text-indigo-300',  bar: 'from-indigo-700 to-indigo-500' },
  rab:        { border: 'border-red-500/30',     glow: 'shadow-red-500/10',     tag: 'bg-red-500/20 text-red-300',        bar: 'from-red-700 to-red-500' },
  coastguard: { border: 'border-cyan-500/30',    glow: 'shadow-cyan-500/10',    tag: 'bg-cyan-500/20 text-cyan-300',      bar: 'from-cyan-700 to-cyan-500' },
}

export default function ForceCard({ force, index = 0 }) {
  const accent = accentColors[force.slug] || accentColors.army
  const logo = logos[force.slug]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="h-full"
    >
      <Link to={`/forces/${force.slug}`} className="h-full block">
        <motion.div
          whileHover={{ scale: 1.02, y: -4 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className={`relative rounded-2xl border ${accent.border} overflow-hidden group cursor-pointer shadow-xl ${accent.glow} h-full flex flex-col`}
          style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}
        >
          {/* Top gradient bar */}
          <div className={`h-1 w-full bg-gradient-to-r ${accent.bar}`} />

          {/* Shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="p-6 flex flex-col flex-1">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                {logo ? (
                  <img src={logo} alt={force.name} className="w-full h-full object-contain p-1.5" />
                ) : (
                  <span className="text-3xl">{force.badge}</span>
                )}
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${accent.tag}`}>
                {force.shortName}
              </span>
            </div>

            {/* Name */}
            <h2 className="text-white font-bold text-xl mb-2 leading-tight">{force.name}</h2>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-5 min-h-[2.5rem]">
              {force.description}
            </p>

            {/* Meta row */}
            <div className="flex items-center gap-4 mb-5 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Award size={12} className="opacity-60" /> প্রতিষ্ঠা {force.founded}
              </span>
              <span className="flex items-center gap-1">
                <Users size={12} className="opacity-60" /> {force.stats?.personnel?.toLocaleString()}+
              </span>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
              <span className="text-xs text-gray-500">{force.ranks?.length} র‍্যাংক</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-green-400 group-hover:gap-2 transition-all">
                বিস্তারিত <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
