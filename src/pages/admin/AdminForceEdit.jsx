import { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useForces } from '../../context/ForcesContext'
import { Save, Plus, Trash2, Upload, X, ImageIcon, ArrowLeft, Eye, Shield, Info, BarChart2, Award, CheckCircle } from 'lucide-react'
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

import { forceCategoryConfig } from '../../data/rankCategories.js'

const tabs = [
  { key: 'info', label: 'সাধারণ তথ্য', icon: <Info size={14} /> },
  { key: 'stats', label: 'পরিসংখ্যান', icon: <BarChart2 size={14} /> },
  { key: 'ranks', label: 'র‍্যাংক', icon: <Award size={14} /> },
]

export default function AdminForceEdit() {
  const { slug } = useParams()
  const { getForce, updateForce, forces } = useForces()
  const [editData, setEditData] = useState(null)
  const [activeTab, setActiveTab] = useState('info')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [filterCat, setFilterCat] = useState('all')
  const [initialized, setInitialized] = useState(false)
  const fileRefs = useRef({})

  useEffect(() => {
    if (!initialized) {
      const f = getForce(slug)
      if (f) { setEditData(JSON.parse(JSON.stringify(f))); setInitialized(true) }
    }
  }, [slug, forces, initialized])

  // Reset when slug changes
  useEffect(() => {
    setInitialized(false)
    setEditData(null)
    setActiveTab('info')
    setSaved(false)
    setError('')
  }, [slug])

  if (!editData) return (
    <div className="flex justify-center items-center min-h-40">
      <div className="w-8 h-8 rounded-full border-2 border-green-500/30 border-t-green-500 animate-spin" />
    </div>
  )

  const save = async () => {
    setSaving(true); setError('')
    try {
      const result = await updateForce(slug, editData)
      if (result._id || result.slug) { setSaved(true); setTimeout(() => setSaved(false), 4000) }
      else setError(result.message || 'সংরক্ষণ ব্যর্থ')
    } catch { setError('Server error') }
    setSaving(false)
  }

  const set = (field, value) => setEditData((p) => ({ ...p, [field]: value }))
  const setStat = (field, value) => setEditData((p) => ({ ...p, stats: { ...p.stats, [field]: Number(value) } }))
  const setRank = (i, field, value) => {
    const ranks = [...editData.ranks]
    ranks[i] = { ...ranks[i], [field]: value }
    setEditData((p) => ({ ...p, ranks }))
  }
  const removeRank = (i) => setEditData((p) => ({ ...p, ranks: p.ranks.filter((_, idx) => idx !== i) }))
  const moveRank = (i, dir) => {
    const ranks = [...editData.ranks]
    const t = i + dir
    if (t < 0 || t >= ranks.length) return
    ;[ranks[i], ranks[t]] = [ranks[t], ranks[i]]
    setEditData((p) => ({ ...p, ranks }))
  }

  const handleInsigniaImg = (i, file) => {
    if (!file) return
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const targetRatio = 16 / 9
      let srcX = 0, srcY = 0, srcW = img.width, srcH = img.height
      const imgRatio = img.width / img.height
      if (imgRatio > targetRatio) { srcW = img.height * targetRatio; srcX = (img.width - srcW) / 2 }
      else { srcH = img.width / targetRatio; srcY = (img.height - srcH) / 2 }
      const canvas = document.createElement('canvas')
      canvas.width = 320; canvas.height = 180
      canvas.getContext('2d').drawImage(img, srcX, srcY, srcW, srcH, 0, 0, 320, 180)
      URL.revokeObjectURL(url)
      setRank(i, 'insigniaImg', canvas.toDataURL('image/webp', 0.85))
    }
    img.src = url
  }

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500/50 transition-colors"
  const labelClass = "block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider"

  const catConfig = forceCategoryConfig[slug] || forceCategoryConfig.army
  const grouped = catConfig.map(cat => ({
    ...cat,
    ranks: editData.ranks.map((r, i) => ({ ...r, _idx: i })).filter(r => r.category === cat.value)
  })).filter(g => g.ranks.length > 0)

  const filteredRanks = editData.ranks.map((r, i) => ({ ...r, _idx: i }))
    .filter(r => filterCat === 'all' || r.category === filterCat)

  // catStyle and catBadge from config
  const catStyleMap = Object.fromEntries(catConfig.map(c => [c.value, c.bg.replace('border-', 'border ').replace(' bg-', ' bg-')]))
  const catBadgeMap = Object.fromEntries(catConfig.map(c => [c.value, c.badge]))

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link to="/admin/forces"
            className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <ArrowLeft size={15} />
          </Link>
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
            {logos[slug] ? <img src={logos[slug]} alt={editData.name} className="w-full h-full object-contain p-1.5" /> : <Shield size={20} className="text-gray-500" />}
          </div>
          <div>
            <h1 className="text-xl font-black text-white">{editData.name}</h1>
            <p className="text-xs text-gray-500">পরিবর্তন করে সংরক্ষণ করুন</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to={`/forces/${slug}`} target="_blank"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-xl transition-all">
            <Eye size={13} /> প্রিভিউ
          </Link>
          <button onClick={save} disabled={saving}
            className="flex items-center gap-1.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-400 px-4 py-2 rounded-xl transition-all disabled:opacity-50">
            {saving ? <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <Save size={14} />}
            সংরক্ষণ
          </button>
        </div>
      </div>

      {/* Save success toast */}
      {saved && (
        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl px-4 py-3 mb-5">
          <CheckCircle size={18} className="shrink-0" />
          <p className="font-semibold text-sm">Saved successfully!</p>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
          ❌ {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-2xl p-1 w-fit mb-6">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === t.key ? 'bg-green-500 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}>
            {t.icon} {t.label}
            {t.key === 'ranks' && <span className="ml-1 text-xs opacity-70">({editData.ranks.length})</span>}
          </button>
        ))}
      </div>

      {/* INFO */}
      {activeTab === 'info' && (
        <div className="rounded-2xl border border-white/10 p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[['বাহিনীর নাম', 'name'], ['সংক্ষিপ্ত নাম', 'shortName'], ['প্রতিষ্ঠা সাল', 'founded'], ['মটো / Motto', 'motto'], ['সদর দপ্তর', 'headquarters']].map(([label, field]) => (
              <div key={field}>
                <label className={labelClass}>{label}</label>
                <input className={inputClass} value={editData[field] || ''} onChange={(e) => set(field, e.target.value)} />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className={labelClass}>বিবরণ</label>
              <textarea className={`${inputClass} h-28 resize-none`} value={editData.description || ''} onChange={(e) => set('description', e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {/* STATS */}
      {activeTab === 'stats' && (
        <div className="rounded-2xl border border-white/10 p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[['মোট সদস্য', 'personnel'], ['ইউনিট সংখ্যা', 'units'], ['বিভাগ সংখ্যা', 'divisions']].map(([label, field]) => (
              <div key={field}>
                <label className={labelClass}>{label}</label>
                <input type="number" className={inputClass} value={editData.stats?.[field] || 0} onChange={(e) => setStat(field, e.target.value)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RANKS */}
      {activeTab === 'ranks' && (
        <div>
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2 flex-wrap">              <button onClick={() => setFilterCat('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${filterCat === 'all' ? 'bg-green-500 text-white' : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'}`}>
                সব ({editData.ranks.length})
              </button>
              {catConfig.map(c => {
                const count = editData.ranks.filter(r => r.category === c.value).length
                if (!count) return null
                return (
                  <button key={c.value} onClick={() => setFilterCat(c.value)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${filterCat === c.value ? c.badge : 'bg-white/5 text-gray-400 hover:text-white border-white/10'}`}>
                    {c.label} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* Grouped view when showing all */}
          {filterCat === 'all' ? (
            <div className="flex flex-col gap-6">
              {grouped.length > 0 ? grouped.map(group => (
                <div key={group.value}>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border w-fit ${group.badge}`}>
                      <span className={`text-xs font-black uppercase tracking-wider ${group.color}`}>{group.label}</span>
                      <span className="text-xs opacity-60">({group.ranks.length})</span>
                    </div>
                    <button
                      onClick={() => {
                        setEditData((p) => ({
                          ...p,
                          ranks: [{ title: '', en: '', grade: '', category: group.value, insigniaImg: null }, ...p.ranks]
                        }))
                      }}
                      className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${group.badge} hover:opacity-80`}>
                      <Plus size={12} /> Add {group.label}
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {group.ranks.map((rank, groupIdx) => (
                      <RankCard key={rank._idx} rank={rank} i={rank._idx} displayNum={groupIdx + 1} total={editData.ranks.length}
                        setRank={setRank} moveRank={moveRank} removeRank={removeRank}
                        handleInsigniaImg={handleInsigniaImg} fileRefs={fileRefs}
                        inputClass={inputClass} catBadge={catBadgeMap} catStyle={catStyleMap}
                        categories={catConfig} />
                    ))}
                  </div>
                </div>
              )) : (
                <div className="flex flex-col gap-2">
                  {editData.ranks.map((rank, i) => (
                    <RankCard key={i} rank={{ ...rank, _idx: i }} i={i} displayNum={i + 1} total={editData.ranks.length}
                      setRank={setRank} moveRank={moveRank} removeRank={removeRank}
                      handleInsigniaImg={handleInsigniaImg} fileRefs={fileRefs}
                      inputClass={inputClass} catBadge={catBadgeMap} catStyle={catStyleMap}
                      categories={catConfig} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {filteredRanks.map((rank, groupIdx) => (
                <RankCard key={rank._idx} rank={rank} i={rank._idx} displayNum={groupIdx + 1} total={editData.ranks.length}
                  setRank={setRank} moveRank={moveRank} removeRank={removeRank}
                  handleInsigniaImg={handleInsigniaImg} fileRefs={fileRefs}
                  inputClass={inputClass} catBadge={catBadgeMap} catStyle={catStyleMap}
                  categories={catConfig} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function RankCard({ rank, i, displayNum, total, setRank, moveRank, removeRank, handleInsigniaImg, fileRefs, inputClass, catBadge, catStyle, categories }) {
  return (
    <div className={`border rounded-xl p-4 transition-colors ${catStyle[rank.category] || 'border-white/10 bg-white/2'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-lg">#{displayNum}</span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${catBadge[rank.category] || 'bg-white/10 text-gray-400 border-white/10'}`}>
            {categories.find(c => c.value === rank.category)?.label || rank.category}
          </span>
          {rank.title && <span className="text-sm text-gray-300 font-medium">{rank.title}</span>}
        </div>
        <div className="flex gap-1">
          <button onClick={() => moveRank(i, -1)} disabled={i === 0}
            className="w-7 h-7 rounded-lg bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 flex items-center justify-center text-xs disabled:opacity-30 transition-all">↑</button>
          <button onClick={() => moveRank(i, 1)} disabled={i === total - 1}
            className="w-7 h-7 rounded-lg bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 flex items-center justify-center text-xs disabled:opacity-30 transition-all">↓</button>
          <button onClick={() => removeRank(i)}
            className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all">
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
        <div>
          <label className="block text-xs text-gray-600 mb-1">বাংলা নাম</label>
          <input className={inputClass} value={rank.title || ''} placeholder="জেনারেল" onChange={(e) => setRank(i, 'title', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-1">English Name</label>
          <input className={inputClass} value={rank.en || ''} placeholder="General" onChange={(e) => setRank(i, 'en', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-1">গ্রেড</label>
          <input className={inputClass} value={rank.grade || ''} placeholder="OF-9" onChange={(e) => setRank(i, 'grade', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-1">Category</label>
          <select className={`${inputClass} cursor-pointer`} value={rank.category || 'officer'} onChange={(e) => setRank(i, 'category', e.target.value)}>
            {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
      </div>

      {/* Compact insignia upload */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-600 flex items-center gap-1 shrink-0"><ImageIcon size={11} /> ইনসিগনিয়া:</span>
        {rank.insigniaImg ? (
          <div className="flex items-center gap-2">
            <div className="rounded-lg overflow-hidden border border-white/10" style={{ width: 64, aspectRatio: '16/9' }}>
              <img src={rank.insigniaImg} className="w-full h-full object-cover" />
            </div>
            <button onClick={() => setRank(i, 'insigniaImg', null)}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 bg-red-500/10 px-2 py-1 rounded-lg transition-all">
              <X size={10} /> সরান
            </button>
          </div>
        ) : (
          <label className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 border border-dashed border-white/10 hover:border-green-500/40 px-3 py-1.5 rounded-lg cursor-pointer transition-all">
            <Upload size={11} /> ছবি আপলোড (16:9)
            <input type="file" accept="image/*" className="hidden"
              ref={(el) => (fileRefs.current[i] = el)}
              onChange={(e) => handleInsigniaImg(i, e.target.files[0])} />
          </label>
        )}
      </div>
    </div>
  )
}
