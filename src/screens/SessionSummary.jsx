import { useStore } from '../store/useStore'
import { TOPICS } from '../data/curriculum'

export default function SessionSummary({ onHome, onPlayAgain }) {
  const { session, endSession } = useStore()
  if (!session?.complete) return null

  const { sessionStars, sessionXp, correct, total, weakSkills, newBadges, accuracy } = session
  const stars = sessionStars || 0
  const pct = Math.round((accuracy || 0) * 100)
  const allTopics = Object.values(TOPICS).flat()
  const weakLabels = (weakSkills || []).map(id => allTopics.find(t => t.id === id)?.label).filter(Boolean)

  const handleHome = () => { endSession(); onHome() }
  const handleAgain = () => { endSession(); onPlayAgain() }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 to-indigo-950">
      <div className="bg-slate-800 border border-slate-700 rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="text-5xl mb-2">📐</div>
        <h2 className="text-3xl font-black text-white mb-1">Session Complete!</h2>

        {/* Stars */}
        <div className="flex justify-center gap-2 text-4xl my-5">
          {[1,2,3].map(i => (
            <span key={i} className={`transition-all ${i<=stars?'text-yellow-400':'text-slate-700'} ${i<=stars?'scale-110':''}`}>⭐</span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-slate-700 rounded-2xl p-3">
            <div className="text-2xl font-black text-emerald-400">{correct}/{total}</div>
            <div className="text-xs text-slate-400 mt-0.5">Correct</div>
          </div>
          <div className="bg-slate-700 rounded-2xl p-3">
            <div className="text-2xl font-black text-indigo-300">{pct}%</div>
            <div className="text-xs text-slate-400 mt-0.5">Accuracy</div>
          </div>
          <div className="bg-slate-700 rounded-2xl p-3">
            <div className="text-2xl font-black text-yellow-400">+{sessionXp}</div>
            <div className="text-xs text-slate-400 mt-0.5">XP earned</div>
          </div>
        </div>

        {/* New badges */}
        {newBadges?.length > 0 && (
          <div className="bg-purple-900/40 border border-purple-500 rounded-2xl p-4 mb-4 text-left">
            <div className="font-bold text-purple-300 mb-1">🎖️ Badge{newBadges.length>1?'s':''} Unlocked!</div>
            {newBadges.map(b => <div key={b} className="text-purple-200 text-sm">• {b.replace(/_/g,' ')}</div>)}
          </div>
        )}

        {/* Weak skills */}
        {weakLabels.length > 0 && (
          <div className="bg-orange-900/30 border border-orange-600 rounded-2xl p-4 mb-4 text-left">
            <div className="font-bold text-orange-300 mb-1">💪 Areas to review:</div>
            {weakLabels.map(l => <div key={l} className="text-orange-200 text-sm">• {l}</div>)}
          </div>
        )}

        {/* Message */}
        <p className="text-slate-400 text-sm mb-6">
          {stars===3?'Outstanding! You\'re dominating this topic! 🏆'
          :stars===2?'Great work! Keep going to hit 3 stars! 💪'
          :stars===1?'Good effort! Every practice builds your skills. 📈'
          :'Keep practicing — every attempt makes you stronger! 🌱'}
        </p>

        <div className="flex gap-3">
          <button onClick={handleAgain}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl text-base transition-all active:scale-95">
            Play Again 🔄
          </button>
          <button onClick={handleHome}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-4 rounded-2xl text-base transition-all active:scale-95">
            Home 🏠
          </button>
        </div>
      </div>
    </div>
  )
}
