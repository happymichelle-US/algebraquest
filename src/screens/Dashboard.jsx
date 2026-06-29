import { useStore } from '../store/useStore'
import { TOPICS, BADGES } from '../data/curriculum'

export default function Dashboard({ onClose }) {
  const { xp, totalStars, streak, badges, topicData, resetProgress } = useStore()
  const allTopics = Object.values(TOPICS).flat()

  const getColor = (id) => {
    const td = topicData[id]
    if (!td?.accuracy?.length) return 'bg-slate-700 text-slate-400'
    const avg = td.accuracy.reduce((s,v)=>s+v,0)/td.accuracy.length
    if (td.mastered||avg>=0.85) return 'bg-emerald-900 text-emerald-300 border border-emerald-600'
    if (avg>=0.65) return 'bg-yellow-900 text-yellow-300 border border-yellow-600'
    return 'bg-red-900 text-red-300 border border-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-indigo-950 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl transition-colors" aria-label="Close">←</button>
          <h2 className="text-3xl font-black text-white">📊 My Progress</h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[['⭐',totalStars,'Stars'],['✨',xp,'XP'],['🔥',streak,'Day Streak']].map(([e,v,l])=>(
            <div key={l} className="bg-slate-800 border border-slate-700 rounded-2xl p-4 text-center">
              <div className="text-3xl font-black text-white">{v}</div>
              <div className="text-xs text-slate-400 mt-1">{e} {l}</div>
            </div>
          ))}
        </div>

        {/* Topic accuracy */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 mb-5">
          <h3 className="font-black text-white text-lg mb-3">Topic Accuracy</h3>
          <div className="grid grid-cols-2 gap-2">
            {allTopics.map(t => (
              <div key={t.id} className={`rounded-xl px-3 py-2 text-sm font-semibold flex items-center gap-2 ${getColor(t.id)}`}>
                <span className="text-base">{t.emoji}</span>
                <span className="truncate">{t.label.replace(' ⭐','')}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-700 inline-block"/> ≥85% mastered</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-800 inline-block"/> 65–84%</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-900 inline-block"/> &lt;65%</span>
          </div>
        </div>

        {/* Badges */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 mb-5">
          <h3 className="font-black text-white text-lg mb-3">Badges</h3>
          <div className="grid grid-cols-4 gap-3">
            {BADGES.map(b => (
              <div key={b.id} title={b.desc} aria-label={`${b.label}: ${badges.includes(b.id)?'earned':'locked'}`}
                className={`rounded-2xl p-3 text-center transition-all ${badges.includes(b.id)?'bg-indigo-900 border border-indigo-500':'bg-slate-700 opacity-30'}`}>
                <div className="text-3xl">{b.emoji}</div>
                <div className="text-xs font-bold text-slate-300 mt-1 leading-tight">{b.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={()=>{ if(confirm('Reset all progress? This cannot be undone.')) resetProgress() }}
            className="text-red-500 text-sm underline hover:text-red-400">
            Reset all progress
          </button>
        </div>
      </div>
    </div>
  )
}
