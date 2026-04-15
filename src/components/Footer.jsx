import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Mail, ArrowRight } from 'lucide-react'
import { FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa'
import armyLogo from '../assets/army_logo.png'
import navyLogo from '../assets/navy_logo.png'
import airForceLogo from '../assets/air_force.png'
import bgbLogo from '../assets/bgb_logo.png'
import policeLogo from '../assets/police_logo.png'
import rabLogo from '../assets/RAB_logo.png'
import coastGuardLogo from '../assets/cost_guard_logo.png'

const forces = [
  { slug: 'army',       name: 'Bangladesh Army',         logo: armyLogo },
  { slug: 'navy',       name: 'Bangladesh Navy',         logo: navyLogo },
  { slug: 'airforce',   name: 'Bangladesh Air Force',    logo: airForceLogo },
  { slug: 'bgb',        name: 'Border Guard Bangladesh', logo: bgbLogo },
  { slug: 'police',     name: 'Bangladesh Police',       logo: policeLogo },
  { slug: 'rab',        name: 'Rapid Action Battalion',  logo: rabLogo },
  { slug: 'coastguard', name: 'Bangladesh Coast Guard',  logo: coastGuardLogo },
]

const navLinks = [
  { to: '/', label: 'হোম', end: true },
  { to: '/forces', label: 'বাহিনীসমূহ' },
  { to: '/about', label: 'আমাদের সম্পর্কে' },
]

export default function Footer() {
  return (
    <footer className="bg-[#060f1e] border-t border-white/10 text-white">

      {/* Main footer grid */}
      <div className="container mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-9 h-9 rounded-lg bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                <Shield size={18} className="text-green-400" />
              </div>
              <span className="font-black text-lg tracking-tight">
                BD <span className="text-green-400">Defence</span> Info
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর র‍্যাংক, ইতিহাস ও বিস্তারিত তথ্যের ডিজিটাল তথ্যকেন্দ্র।
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaFacebook size={16} />, href: '#', hover: 'hover:bg-blue-600' },
                { icon: <FaTwitter size={16} />, href: '#', hover: 'hover:bg-sky-500' },
                { icon: <FaYoutube size={16} />, href: '#', hover: 'hover:bg-red-600' },
              ].map((s, i) => (
                <a key={i} href={s.href}
                  className={`w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white ${s.hover} hover:border-transparent transition-all`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink to={to} end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-sm transition-colors ${isActive ? 'text-green-400' : 'text-gray-400 hover:text-white'}`
                    }>
                    <ArrowRight size={13} className="opacity-50" /> {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Forces */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">বাহিনীসমূহ</h3>
            <ul className="flex flex-col gap-2">
              {forces.map((f) => (
                <li key={f.slug}>
                  <Link to={`/forces/${f.slug}`}
                    className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group">
                    <img src={f.logo} alt={f.name} className="w-5 h-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity" />
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} BD Defence Info. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs flex items-center gap-1">
            <span className="text-green-500">🇧🇩</span> Made with pride for Bangladesh
          </p>
        </div>
      </div>
    </footer>
  )
}
