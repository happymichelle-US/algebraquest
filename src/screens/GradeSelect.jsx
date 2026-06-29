import { useStore } from '../store/useStore'
import { GRADES } from '../data/curriculum'

export default function GradeSelect({ onSelect }) {
  const { xp, totalStars, streak, grade: savedGrade } = useStore()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <div className="text-6xl mb-3">📐</div>
        <h1 className="text-5xl font-black text-white tracking-tight">AlgebraQuest</h1>
        <p className="text-indigo-300 text-lg mt-2">Middle School Math · Grades 6–8</p>
      </div>
      {xp > 0 && (
        <div className="flex gap-6 mb-8 bg-white/10 backdrop-blur rounded-2xl px-8 py-3 text-base font-bold text-white">
          <span>⭐ {totalStars} stars</span>
          <span>✨ {xp} XP</span>
          <span>🔥 {streak}-day streak</span>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-2xl">
        {GRADES.map(g => (
          <button key={g.id} onClick={() => onSelect(g.id)} aria-label={`Select ${g.label}`}
            className={`relative flex flex-col items-center p-8 rounded-3xl font-extrabold text-white text-xl
              bg-gradient-to-br ${g.color} shadow-xl transition-transform hover:scale-105 active:scale-95
              ${savedGrade === g.id ? 'ring-4 ring-white ring-offset-2 ring-offset-transparent' : ''}`}>
            <span className="text-5xl mb-3">{g.emoji}</span>
            <span>{g.label}</span>
            <span className="text-sm font-semibold opacity-80 mt-1">{g.ages}</span>
            {savedGrade === g.id && (
              <span className="absolute top-2 right-3 text-xs bg-white/25 rounded-full px-2 py-0.5">My Grade</span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-8 text-slate-400 text-sm">Choose your grade level to start practicing!</p>
    </div>
  )
}
