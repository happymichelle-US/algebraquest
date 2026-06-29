import { useStore } from '../store/useStore'
import { TOPICS, GRADES } from '../data/curriculum'

export default function TopicSelect({ grade, onSelect, onBack }) {
  const { topicData } = useStore()
  const topics = TOPICS[grade] || []
  const gradeInfo = GRADES.find(g => g.id === grade)

  const getStatus = (id) => {
    const td = topicData[id]
    if (!td?.accuracy?.length) return 'new'
    const avg = td.accuracy.reduce((s, v) => s + v, 0) / td.accuracy.length
    if (td.mastered) return 'mastered'
    if (avg >= 0.85) return 'green'
    if (avg >= 0.65) return 'yellow'
    return 'red'
  }

  const badge = { mastered:'🌟 Mastered', green:'✅ Strong', yellow:'📈 Developing', red:'💪 Needs Work', new:'✨ Not started' }
  const ring = { mastered:'border-emerald-400 bg-emerald-900/30', green:'border-emerald-500 bg-emerald-900/20', yellow:'border-yellow-500 bg-yellow-900/20', red:'border-red-500 bg-red-900/20', new:'border-slate-600 bg-slate-800/40' }

  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <div className="flex items-center w-full max-w-2xl mb-6 gap-3">
        <button onClick={onBack} aria-label="Back" className="text-slate-300 hover:text-white text-2xl px-2 transition-colors">←</button>
        <div>
          <h2 className="text-3xl font-black text-white">{gradeInfo?.emoji} {gradeInfo?.label} Topics</h2>
          <p className="text-slate-400 text-sm">⭐ = Pre-Algebra focus topic</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {topics.map(t => {
          const s = getStatus(t.id)
          const td = topicData[t.id]
          return (
            <button key={t.id} onClick={() => onSelect(t.id)} aria-label={`Practice ${t.label}`}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-transform hover:scale-[1.02] active:scale-100 ${ring[s]}`}>
              <span className="text-3xl w-10 text-center flex-shrink-0">{t.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className={`font-bold text-base truncate ${t.preAlgebra ? 'text-indigo-200' : 'text-slate-100'}`}>{t.label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{t.ccss}</div>
                <div className="text-xs font-semibold mt-1 text-slate-300">{badge[s]}</div>
                {td && <div className="text-xs text-slate-500 mt-0.5">Tier {td.tier} · {td.sessions} session{td.sessions!==1?'s':''}</div>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
