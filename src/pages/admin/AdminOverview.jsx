import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForces } from '../../context/ForcesContext'
import { Shield, Users, Award, ArrowRight, Eye } from 'lucide-react'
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

const accentBorder = {
  army: 'border-green-500/40', navy: 'border-blue-500/40', airforce: 'border-sky-500/40',
  bgb: 'border-emerald-500/40', police: 'border-indigo-500/40', rab: 'border-red-500/40', coastguard: 'border-cyan-500/40',
}

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }
const stagger = { show: { transition: { staggerChildren: 0.08 } } }

export default function AdminOverview() {
  const { forces } = useForces()
  const totalPersonnel = forces.reduce((s, f) => s + (f.stats?.personnel || 0), 0)
  const totalRanks = forces.reduce((s, f) => s + (f.ranks?.length || 0), 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">ড্যাশবোর্ড</h1>
        <p className="text-gray-500 text-sm mt-1">BD Defence Info — Admin Overview</p>
      </div>

      {/* Stat cards */}
      <motion.div variants={stagger} initial="hidden" animate="show"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { label: 'মোট বাহিনী', value: forces.length, icon: <Shield size={22} />, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
          { label: 'মোট সদস্য', value: totalPersonnel.toLocaleString(), icon: <Users size={22} />, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
          { label: 'মোট র‍্যাংক', value: totalRanks, icon: <Award size={22} />, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
        ].map((s) => (
          <motion.div key={s.label} variants={fadeUp}
            className={`rounded-2xl border p-6 ${s.bg}`}
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className={`${s.color} mb-3`}>{s.icon}</div>
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-gray-500 text-sm mt-1">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Forces grid */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">বাহিনী সম্পাদনা করুন</h2>
        <Link to="/admin/forces" className="text-xs text-green-400 hover:text-green-300 flex items-center gap-1">
          সব দেখুন <ArrowRight size={12} />
        </Link>
      </div>

      <motion.div variants={stagger} initial="hidden" animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {forces.map((f) => (
          <motion.div key={f.slug} variants={fadeUp}>
            <Link to={`/admin/forces/${f.slug}`}>
              <motion.div whileHover={{ scale: 1.02, y: -2 }} transition={{ type: 'spring', stiffness: 300 }}
                className={`flex items-center gap-3 p-4 rounded-2xl border ${accentBorder[f.slug] || 'border-white/10'} hover:border-white/20 transition-colors group`}
                style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                  {logos[f.slug]
                    ? <img src={logos[f.slug]} alt={f.name} className="w-full h-full object-contain p-1.5" />
                    : <Shield size={18} className="text-gray-500" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{f.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{f.ranks?.length} র‍্যাংক · {f.stats?.personnel?.toLocaleString()} সদস্য</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link to={`/forces/${f.slug}`} target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                    <Eye size={13} />
                  </Link>
                  <ArrowRight size={14} className="text-gray-600 group-hover:text-green-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
