import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Shield, Eye, EyeOff, ArrowLeft } from 'lucide-react'

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    const result = await login(form.username, form.password)
    if (result.ok) navigate('/admin/dashboard')
    else setError(result.message || 'ভুল ইউজারনেম বা পাসওয়ার্ড!')
    setLoading(false)
  }

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500/50 transition-colors"

  return (
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center px-4 relative overflow-hidden">
      {/* bg orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-green-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="rounded-2xl border border-white/10 p-8" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)' }}>
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-4 shadow-lg shadow-green-500/10">
              <Shield size={30} className="text-green-400" />
            </div>
            <h1 className="text-2xl font-black text-white">Admin Login</h1>
            <p className="text-gray-500 text-sm mt-1">শুধুমাত্র অনুমোদিত ব্যক্তির জন্য</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">ইউজারনেম</label>
              <input type="text" className={inputClass} placeholder="admin"
                value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">পাসওয়ার্ড</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} className={`${inputClass} pr-12`}
                  placeholder="••••••••" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-xl transition-all mt-2 flex items-center justify-center gap-2 disabled:opacity-50">
              {loading
                ? <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> লগইন হচ্ছে...</>
                : 'লগইন করুন'
              }
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <p className="text-xs text-gray-600">Default: admin / admin1234</p>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link to="/" className="text-xs text-gray-500 hover:text-gray-300 flex items-center justify-center gap-1 transition-colors">
            <ArrowLeft size={12} /> হোমে ফিরুন
          </Link>
        </div>
      </div>
    </div>
  )
}
