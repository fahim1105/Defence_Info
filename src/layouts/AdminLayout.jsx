import { useState } from 'react'
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useForces } from '../context/ForcesContext'
import { Shield, LayoutDashboard, List, LogOut, ChevronRight, Home, Menu, X } from 'lucide-react'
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

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
    isActive
      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
      : 'text-gray-400 hover:text-white hover:bg-white/5'
  }`

export default function AdminLayout() {
  const { logout } = useAuth()
  const { forces } = useForces()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/') }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center justify-center">
            <Shield size={16} className="text-green-400" />
          </div>
          <div>
            <p className="font-black text-sm text-white">BD Defence</p>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-5">
        <div>
          <p className="text-xs font-bold uppercase text-gray-600 mb-2 px-2 tracking-wider">মেনু</p>
          <ul className="flex flex-col gap-1">
            <li>
              <NavLink to="/admin/dashboard" end className={navLinkClass} onClick={() => setSidebarOpen(false)}>
                <LayoutDashboard size={15} /> ড্যাশবোর্ড
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/forces" end className={navLinkClass} onClick={() => setSidebarOpen(false)}>
                <List size={15} /> সব বাহিনী
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/home-settings" end className={navLinkClass} onClick={() => setSidebarOpen(false)}>
                <Home size={15} /> Home Settings
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase text-gray-600 mb-2 px-2 tracking-wider">বাহিনী</p>
          <ul className="flex flex-col gap-1">
            {forces.map((f) => (
              <li key={f.slug}>
                <NavLink to={`/admin/forces/${f.slug}`} className={navLinkClass} onClick={() => setSidebarOpen(false)}>
                  <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center overflow-hidden shrink-0">
                    {logos[f.slug]
                      ? <img src={logos[f.slug]} alt={f.name} className="w-full h-full object-contain p-0.5" />
                      : <Shield size={11} className="text-gray-500" />
                    }
                  </div>
                  <span className="flex-1 truncate">{f.shortName}</span>
                  <ChevronRight size={11} className="opacity-30" />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <button onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all">
          <LogOut size={15} /> লগআউট
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#060f1e] text-white flex">

      {/* Desktop Sidebar */}
      <aside className="w-56 bg-[#0a1628] border-r border-white/10 hidden lg:flex flex-col shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-56 bg-[#0a1628] border-r border-white/10 flex flex-col z-10">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-[#0a1628]/80 backdrop-blur-md border-b border-white/10 px-4 md:px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white">
              <Menu size={16} />
            </button>
            <div className="hidden lg:flex items-center gap-2">
              <Shield size={18} className="text-green-400" />
              <span className="font-bold text-sm text-white">Admin Panel</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" target="_blank"
              className="text-xs text-gray-400 hover:text-green-400 transition-colors hidden sm:block">
              ← Public Site
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
