import { useState, useEffect, useRef } from 'react'
import { useHomeSettings } from '../../context/HomeSettingsContext'
import { Save, Plus, Trash2, Upload, X, ChevronDown, ChevronUp,
  Video, BarChart2, Shield, Globe, Newspaper, Award, Clock, CheckCircle } from 'lucide-react'

const sectionMeta = [
  { id: 'hero',     title: 'Hero Section',              icon: <Video size={15} /> },
  { id: 'stats',    title: 'Quick Stats',               icon: <BarChart2 size={15} /> },
  { id: 'wings',    title: 'Wings / Force Cards',       icon: <Shield size={15} /> },
  { id: 'missions', title: 'UN Peacekeeping Missions',  icon: <Globe size={15} /> },
  { id: 'news',     title: 'Latest News',               icon: <Newspaper size={15} /> },
  { id: 'bir',      title: 'Bir Sreshtho',              icon: <Award size={15} /> },
  { id: 'timeline', title: 'History Timeline',          icon: <Clock size={15} /> },
]

export default function AdminHomeSettings() {
  const { settings, saveSettings } = useHomeSettings()
  const [data, setData] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState({ hero: true, stats: false, wings: false, missions: false, news: false, bir: false, timeline: false })
  const logoRefs = useRef({})

  useEffect(() => {
    if (settings && settings.heroHeadline !== undefined) {
      setData(JSON.parse(JSON.stringify(settings)))
    }
  }, [settings])

  if (!data) return (
    <div className="flex justify-center items-center min-h-40">
      <div className="w-8 h-8 rounded-full border-2 border-green-500/30 border-t-green-500 animate-spin" />
    </div>
  )

  const toggle = (key) => setOpen((p) => ({ ...p, [key]: !p[key] }))

  const save = async () => {
    setSaving(true); setError('')
    try {
      const res = await saveSettings(data)
      if (res?.heroHeadline) { setSaved(true); setTimeout(() => setSaved(false), 3000) }
      else setError(res?.message || 'Save failed')
    } catch { setError('Server error') }
    setSaving(false)
  }

  const setField = (field, val) => setData((p) => ({ ...p, [field]: val }))
  const setItem = (arr, i, field, val) => {
    const copy = [...(data[arr] || [])]
    copy[i] = { ...copy[i], [field]: val }
    setData((p) => ({ ...p, [arr]: copy }))
  }
  const addItem = (arr, template) => setData((p) => ({ ...p, [arr]: [...(p[arr] || []), template] }))
  const removeItem = (arr, i) => setData((p) => ({ ...p, [arr]: (p[arr] || []).filter((_, idx) => idx !== i) }))

  const handleLogoUpload = (i, file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => setItem('wings', i, 'logoImg', e.target.result)
    reader.readAsDataURL(file)
  }

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500/50 transition-colors"
  const lbl = "block text-xs text-gray-500 mb-1"

  const Section = ({ id, children }) => {
    const meta = sectionMeta.find(m => m.id === id)
    return (
      <div className="rounded-2xl border border-white/10 mb-3 overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <button onClick={() => toggle(id)}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors">
          <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
            <span className="text-green-400">{meta?.icon}</span> {meta?.title}
          </span>
          {open[id] ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
        </button>
        {open[id] && <div className="px-5 pb-5 border-t border-white/10 pt-4">{children}</div>}
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-white">Home Page Settings</h1>
          <p className="text-xs text-gray-500 mt-1">Edit and save to update the home page</p>
        </div>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 text-sm font-semibold text-white bg-green-500 hover:bg-green-400 px-4 py-2 rounded-xl transition-all disabled:opacity-50">
          {saving ? <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <Save size={14} />}
          Save to MongoDB
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl px-4 py-3 mb-5 text-sm">
          <CheckCircle size={16} /> Saved successfully!
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
          ❌ {error}
        </div>
      )}

      {/* HERO */}
      <Section id="hero">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className={lbl}>Headline</label>
            <input className={inp} value={data.heroHeadline || ''} placeholder="Guardians of the Nation"
              onChange={(e) => setField('heroHeadline', e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className={lbl}>Subtitle</label>
            <textarea className={`${inp} h-20 resize-none`} value={data.heroSubtitle || ''}
              onChange={(e) => setField('heroSubtitle', e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setField('heroVideoEnabled', !data.heroVideoEnabled)}
              className={`w-11 h-6 rounded-full transition-colors relative ${data.heroVideoEnabled ? 'bg-green-500' : 'bg-white/20'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${data.heroVideoEnabled ? 'left-5' : 'left-0.5'}`} />
            </button>
            <span className="text-sm text-gray-300">Video Background {data.heroVideoEnabled ? 'ON' : 'OFF'}</span>
          </div>
        </div>
      </Section>

      {/* QUICK STATS */}
      <Section id="stats">
        <div className="flex flex-col gap-2">
          {(data.quickStats || []).map((s, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-2 items-end border border-white/10 rounded-xl p-3">
              {[['Label', 'label', 'Active Personnel'], ['Value', 'value', '470000'], ['Suffix', 'suffix', '+'], ['Icon', 'icon', '👥']].map(([lbl2, field, ph]) => (
                <div key={field}>
                  <label className={lbl}>{lbl2}</label>
                  <input className={inp} value={s[field] ?? ''} placeholder={ph}
                    type={field === 'value' ? 'number' : 'text'}
                    onChange={(e) => setItem('quickStats', i, field, field === 'value' ? Number(e.target.value) : e.target.value)} />
                </div>
              ))}
              <button onClick={() => removeItem('quickStats', i)}
                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button onClick={() => addItem('quickStats', { label: '', value: 0, suffix: '+', icon: '📌' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add Stat
          </button>
        </div>
      </Section>

      {/* WINGS */}
      <Section id="wings">
        <div className="flex flex-col gap-4">
          {(data.wings || []).map((w, i) => (
            <div key={i} className="border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-lg">#{i + 1}</span>
                <button onClick={() => removeItem('wings', i)}
                  className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center">
                  <Trash2 size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
                {[['Slug', 'slug', 'army'], ['Name', 'name', 'Bangladesh Army'], ['Badge', 'badge', '🪖'], ['Personnel', 'personnel', '160,000+']].map(([lbl2, field, ph]) => (
                  <div key={field}>
                    <label className={lbl}>{lbl2}</label>
                    <input className={inp} value={w[field] || ''} placeholder={ph}
                      onChange={(e) => setItem('wings', i, field, e.target.value)} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className={lbl}>Intro</label>
                  <input className={inp} value={w.intro || ''} onChange={(e) => setItem('wings', i, 'intro', e.target.value)} />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-600">Logo:</span>
                {w.logoImg ? (
                  <>
                    <img src={w.logoImg} className="w-12 h-12 object-contain rounded-lg border border-white/10 bg-white/5 p-1" alt="logo" />
                    <button onClick={() => setItem('wings', i, 'logoImg', '')}
                      className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors">
                      <X size={11} /> Remove
                    </button>
                  </>
                ) : (
                  <label className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-dashed border-white/10 hover:border-green-500/40 px-3 py-1.5 rounded-lg cursor-pointer transition-all">
                    <Upload size={11} /> Upload Logo
                    <input type="file" accept="image/*" className="hidden"
                      ref={(el) => (logoRefs.current[i] = el)}
                      onChange={(e) => handleLogoUpload(i, e.target.files[0])} />
                  </label>
                )}
              </div>
            </div>
          ))}
          <button onClick={() => addItem('wings', { slug: '', name: '', badge: '🛡️', intro: '', personnel: '', logoImg: '' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add Wing
          </button>
        </div>
      </Section>

      {/* UN MISSIONS */}
      <Section id="missions">
        <div className="flex flex-col gap-2">
          {(data.unMissions || []).map((m, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-2 items-end border border-white/10 rounded-xl p-3">
              {[['Mission', 'mission'], ['Country', 'country'], ['Year', 'year'], ['Troops', 'troops']].map(([lbl2, field]) => (
                <div key={field}>
                  <label className={lbl}>{lbl2}</label>
                  <input className={inp} value={m[field] || ''} onChange={(e) => setItem('unMissions', i, field, e.target.value)} />
                </div>
              ))}
              <button onClick={() => removeItem('unMissions', i)}
                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button onClick={() => addItem('unMissions', { mission: '', country: '', year: '', troops: '' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add Mission
          </button>
        </div>
      </Section>

      {/* LATEST NEWS */}
      <Section id="news">
        <div className="flex flex-col gap-2">
          {(data.latestNews || []).map((n, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-2 items-end border border-white/10 rounded-xl p-3">
              {[['Title', 'title'], ['Date', 'date'], ['Tag', 'tag'], ['Slug', 'slug']].map(([lbl2, field]) => (
                <div key={field}>
                  <label className={lbl}>{lbl2}</label>
                  <input className={inp} value={n[field] || ''} onChange={(e) => setItem('latestNews', i, field, e.target.value)} />
                </div>
              ))}
              <button onClick={() => removeItem('latestNews', i)}
                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button onClick={() => addItem('latestNews', { title: '', date: '', tag: '', slug: '' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add News
          </button>
        </div>
      </Section>

      {/* BIR SRESHTHO */}
      <Section id="bir">
        <div className="flex flex-col gap-2">
          {(data.birShreshtho || []).map((b, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-2 items-end border border-white/10 rounded-xl p-3">
              {[['Name', 'name'], ['Rank', 'rank'], ['Branch', 'branch'], ['Action', 'action']].map(([lbl2, field]) => (
                <div key={field}>
                  <label className={lbl}>{lbl2}</label>
                  <input className={inp} value={b[field] || ''} onChange={(e) => setItem('birShreshtho', i, field, e.target.value)} />
                </div>
              ))}
              <button onClick={() => removeItem('birShreshtho', i)}
                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button onClick={() => addItem('birShreshtho', { name: '', rank: '', branch: '', action: '' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add Person
          </button>
        </div>
      </Section>

      {/* TIMELINE */}
      <Section id="timeline">
        <div className="flex flex-col gap-2">
          {(data.timeline || []).map((t, i) => (
            <div key={i} className="grid grid-cols-3 gap-2 items-end border border-white/10 rounded-xl p-3">
              <div>
                <label className={lbl}>Year</label>
                <input className={inp} value={t.year || ''} placeholder="1971"
                  onChange={(e) => setItem('timeline', i, 'year', e.target.value)} />
              </div>
              <div>
                <label className={lbl}>Event</label>
                <input className={inp} value={t.event || ''} onChange={(e) => setItem('timeline', i, 'event', e.target.value)} />
              </div>
              <button onClick={() => removeItem('timeline', i)}
                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button onClick={() => addItem('timeline', { year: '', event: '' })}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 px-3 py-1.5 rounded-xl w-fit transition-all">
            <Plus size={13} /> Add Event
          </button>
        </div>
      </Section>
    </div>
  )
}
