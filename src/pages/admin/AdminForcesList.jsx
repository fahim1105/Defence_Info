import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForces } from '../../context/ForcesContext'
import { Edit3, Eye, Shield, Users, Award } from 'lucide-react'
import armyLogo from '../../assets/army_logo.png'
import navyLogo from '../../assets/navy_logo.png'
import airForceLogo from '../../assets/air_force.png'
import bgbLogo from '../../assets/bgb_logo.png'
import policeLogo from '../../assets/police_logo.png'
import rabLogo from '../../assets/RAB_logo.png'
import coastGuardLogo from '../../assets/cost_guard_logo.png'

const logos = {
  army: armyLogo, navy: navyLogo, airforce: airForceLogo,
  bgb: bgbLogo, police: policeLogo, rab: rabLogo, coastguard: coastGuardLogo,
}

const accentTag = {
  army: 'bg-green-500/20 text-green-300 border-green-500/30',
  navy: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  airforce: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  bgb: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  police: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  rab: 'bg-red-500/20 text-red-300 border-red-500/30',
  coastguard: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
}

const stagger = { show: { transition: { staggerChildren: 0.06 } } }
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

export default function AdminForcesList() {
  const { forces } = useForces()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">সব বাহিনী</h1>
        <p className="text-gray-500 text-sm mt-1">{forces.length}টি বাহিনী নিবন্ধিত</p>
      </div>

      <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-3">
        {forces.map((f) => (
          <motion.div key={f.slug} variants={fadeUp}>
            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all group"
              style={{ background: 'rgba(255,255,255,0.03)' }}>

              {/* Logo */}
              <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                {logos[f.slug]
                  ? <img src={logos[f.slug]} alt={f.name} className="w-full h-full object-contain p-1.5" />
                  : <Shield size={20} className="text-gray-500" />
                }
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-white">{f.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${accentTag[f.slug] || 'bg-white/10 text-gray-300 border-white/10'}`}>
                    {f.shortName}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Award size={11} /> প্রতিষ্ঠা {f.founded}</span>
                  <span className="flex items-center gap-1"><Users size={11} /> {f.stats?.personnel?.toLocaleString()}</span>
                  <span>{f.ranks?.length} র‍্যাংক</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <Link to={`/forces/${f.slug}`} target="_blank"
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all">
                  <Eye size={12} /> দেখুন
                </Link>
                <Link to={`/admin/forces/${f.slug}`}
                  className="flex items-center gap-1.5 text-xs text-green-400 hover:text-white bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-lg transition-all">
                  <Edit3 size={12} /> সম্পাদনা
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
