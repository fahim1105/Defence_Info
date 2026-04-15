import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useForces } from '../context/ForcesContext'
import { Shield, Star, Users, Globe, Target, Eye, BookOpen, ArrowRight, CheckCircle } from 'lucide-react'
import armyLogo from '../assets/army_logo.png'
import navyLogo from '../assets/navy_logo.png'
import airForceLogo from '../assets/air_force.png'
import bgbLogo from '../assets/bgb_logo.png'
import policeLogo from '../assets/police_logo.png'
import rabLogo from '../assets/RAB_logo.png'
import coastGuardLogo from '../assets/cost_guard_logo.png'

const logos = { army: armyLogo, navy: navyLogo, airforce: airForceLogo, bgb: bgbLogo, police: policeLogo, rab: rabLogo, coastguard: coastGuardLogo }

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

function FadeSection({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

export default function About() {
  const { forces } = useForces()

  const features = [
    { icon: <Star size={22} className="text-yellow-400" />, title: 'সঠিক ও নির্ভরযোগ্য তথ্য', desc: 'প্রতিটি বাহিনীর র‍্যাংক, পদবী ও তথ্য যাচাই করে প্রকাশ করা হয়' },
    { icon: <Users size={22} className="text-blue-400" />, title: 'সব বাহিনী একসাথে', desc: 'সেনা, নৌ, বিমান, বিজিবি, পুলিশ, র‍্যাব ও কোস্ট গার্ড — সব তথ্য এক প্ল্যাটফর্মে' },
    { icon: <Globe size={22} className="text-green-400" />, title: 'সহজ অ্যাক্সেস', desc: 'মোবাইল, ট্যাবলেট বা কম্পিউটার — যেকোনো ডিভাইস থেকে ব্যবহার করুন' },
    { icon: <BookOpen size={22} className="text-purple-400" />, title: 'ইতিহাস ও ঐতিহ্য', desc: '১৯৭১ থেকে আজ পর্যন্ত বাংলাদেশ সশস্ত্র বাহিনীর গৌরবময় ইতিহাস' },
    { icon: <Target size={22} className="text-red-400" />, title: 'Admin নিয়ন্ত্রিত', desc: 'অনুমোদিত admin যেকোনো তথ্য আপডেট করতে পারেন সরাসরি' },
    { icon: <Eye size={22} className="text-cyan-400" />, title: 'স্বচ্ছতা', desc: 'সাধারণ মানুষের কাছে প্রতিরক্ষা বাহিনীর তথ্য উন্মুক্ত রাখা আমাদের লক্ষ্য' },
  ]

  return (
    <div className="bg-[#0a1628] min-h-screen text-white overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section className="relative py-16 md:py-28 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.8 }}
            className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl">
              <Shield size={40} className="text-green-400" />
            </div>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-green-400 font-semibold tracking-[0.3em] text-sm uppercase mb-3">
            About Us
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight mb-4">
            আমাদের{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              সম্পর্কে
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="text-gray-300 text-lg leading-relaxed">
            BD Defence Info — বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর সবচেয়ে বিস্তারিত ডিজিটাল তথ্যকেন্দ্র
          </motion.p>
        </div>
      </section>

      {/* ══ MISSION & VISION ══ */}
      <section className="py-20 container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <FadeSection>
            <div className="h-full rounded-2xl border border-green-500/20 p-8"
              style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-4 md:mb-5">
                <Target size={24} className="text-green-400" />
              </div>
              <h2 className="text-2xl font-black mb-4">আমাদের লক্ষ্য</h2>
              <p className="text-gray-300 leading-relaxed">
                বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর তথ্য সংরক্ষণ ও প্রচারের একটি নির্ভরযোগ্য ডিজিটাল প্ল্যাটফর্ম তৈরি করা।
                সাধারণ মানুষ থেকে শুরু করে গবেষক — সবার কাছে সঠিক তথ্য পৌঁছে দেওয়াই আমাদের মূল উদ্দেশ্য।
              </p>
              <ul className="mt-5 flex flex-col gap-2">
                {['সঠিক ও আপডেট তথ্য প্রদান', 'র‍্যাংক কাঠামো সহজে বোধগম্য করা', 'ইতিহাস ও ঐতিহ্য সংরক্ষণ'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle size={15} className="text-green-400 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeSection>

          <FadeSection>
            <div className="h-full rounded-2xl border border-blue-500/20 p-8"
              style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-5">
                <Eye size={24} className="text-blue-400" />
              </div>
              <h2 className="text-2xl font-black mb-4">আমাদের দৃষ্টিভঙ্গি</h2>
              <p className="text-gray-300 leading-relaxed">
                বাংলাদেশের প্রতিরক্ষা বাহিনী সম্পর্কে সচেতনতা বৃদ্ধি করা এবং দেশের বীর সেনানীদের আত্মত্যাগ ও গৌরবময় ইতিহাসকে
                ডিজিটাল মাধ্যমে সংরক্ষণ করা।
              </p>
              <ul className="mt-5 flex flex-col gap-2">
                {['জাতীয় গর্ব ও সচেতনতা বৃদ্ধি', 'ডিজিটাল আর্কাইভ তৈরি', 'তরুণ প্রজন্মকে অনুপ্রাণিত করা'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle size={15} className="text-blue-400 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section className="py-20 bg-[#060f1e]">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeSection className="text-center mb-12">
            <p className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-2">Features</p>
            <h2 className="text-3xl md:text-4xl font-black mb-3">কেন BD Defence Info?</h2>
            <p className="text-gray-400 max-w-xl mx-auto">আমাদের প্ল্যাটফর্ম যা যা অফার করে</p>
          </FadeSection>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <motion.div key={i} variants={fadeUp}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="rounded-2xl border border-white/10 p-6 group hover:border-white/20 transition-colors"
                style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-t-2xl" />
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ FORCES COVERED ══ */}
      <section className="py-20 container mx-auto px-4 max-w-5xl">
        <FadeSection className="text-center mb-12">
          <p className="text-yellow-400 text-sm font-semibold tracking-widest uppercase mb-2">Coverage</p>
          <h2 className="text-3xl md:text-4xl font-black mb-3">অন্তর্ভুক্ত বাহিনীসমূহ</h2>
          <p className="text-gray-400">এই প্ল্যাটফর্মে যে বাহিনীগুলোর তথ্য পাওয়া যায়</p>
        </FadeSection>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {forces.map((f) => (
            <motion.div key={f.slug} variants={fadeUp}>
              <Link to={`/forces/${f.slug}`}>
                <motion.div whileHover={{ scale: 1.03, x: 4 }} transition={{ type: 'spring', stiffness: 300 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 p-5 hover:border-green-500/30 transition-colors group cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)' }}>
                  {/* Logo or emoji */}
                  <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                    {logos[f.slug] ? (
                      <img src={logos[f.slug]} alt={f.name} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-3xl">{f.badge}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white">{f.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{f.ranks?.length} র‍্যাংক · {f.stats?.personnel?.toLocaleString()} সদস্য</p>
                  </div>
                  <ArrowRight size={16} className="text-gray-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══ BOTTOM CTA ══ */}
      <section className="py-16 bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-t border-white/10 text-center">
        <FadeSection>
          <h2 className="text-2xl md:text-3xl font-black mb-4">বাহিনীর তথ্য জানতে শুরু করুন</h2>
          <p className="text-gray-400 mb-6">প্রতিটি বাহিনীর র‍্যাংক, ইতিহাস ও বিস্তারিত তথ্য</p>
          <Link to="/forces" className="btn bg-green-500 hover:bg-green-400 border-none text-white gap-2 shadow-lg">
            সব বাহিনী দেখুন <ArrowRight size={16} />
          </Link>
        </FadeSection>
      </section>

    </div>
  )
}
