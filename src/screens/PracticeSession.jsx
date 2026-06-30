import { useState, useEffect, useCallback } from 'react'
import { useStore } from '../store/useStore'
import { generateProblem } from '../engine/generators'
import Keypad from '../components/Keypad'
import StepExplainer from '../components/StepExplainer'

const CORRECT = ['Excellent! 🎯','Correct! ⭐','Well done! 🚀','Nailed it! 💪','Great work! ✨','Spot on! 🎉']
const RETRY   = ['Not quite — check your work and try again.','Almost! Look carefully at the steps.','Good try! One more chance.']
const REVEALS = ['Here\'s the solution — let\'s learn from it.','No worries — let\'s see how it\'s done.']
const pick    = arr => arr[Math.floor(Math.random() * arr.length)]

const TIER_LABELS = ['','Starter','Developing','Proficient','Advanced']

export default function PracticeSession({ topicId, grade, onComplete, onExit }) {
  const { session, startSession, recordAnswer, useRetry, useHint, pauseSession } = useStore()
  const [problem, setProblem]       = useState(null)
  const [fillInput, setFillInput]   = useState('')
  const [feedback, setFeedback]     = useState(null)
  const [showHint, setShowHint]     = useState(0) // 0=none,1,2,3
  const [showExplainer, setShowExplainer] = useState(false)
  const [revealed, setRevealed]     = useState(false)
  const [prevKey, setPrevKey]       = useState(null)
  const [answered, setAnswered]     = useState(0)
  const [localCorrect, setLocalCorrect] = useState(0)

  const tier = session?.tier || 1

  const nextProblem = useCallback(() => {
    let p, key, tries = 0
    do {
      p = generateProblem(topicId, tier)
      key = p ? `${p.question}${p.answer}` : null
      tries++
    } while (key === prevKey && tries < 10)
    setProblem(p)
    setPrevKey(key)
    setFillInput('')
    setFeedback(null)
    setShowHint(0)
    setRevealed(false)
    setShowExplainer(false)
  }, [topicId, tier, prevKey])

  useEffect(() => { startSession(topicId, grade) }, [topicId, grade])
  useEffect(() => { if (session && !session.complete && !problem) nextProblem() }, [session])
  useEffect(() => { if (session?.complete) onComplete() }, [session?.complete])

  if (!session || !problem) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-2xl text-indigo-300 animate-pulse">Loading... 📐</div>
    </div>
  )

  const submitAnswer = (selected) => {
    const correct = String(selected).trim().toLowerCase() === String(problem.answer).trim().toLowerCase()
    const isRetry = feedback === 'retry'

    if (correct) {
      setFeedback('correct')
      setAnswered(n => n + 1)
      setLocalCorrect(n => n + 1)
      setTimeout(() => { recordAnswer(true, showHint > 0); nextProblem() }, 1300)
    } else if (!isRetry) {
      setFeedback('retry')
      useRetry()
    } else {
      setFeedback('reveal')
      setRevealed(true)
      setAnswered(n => n + 1)
      setTimeout(() => { recordAnswer(false, showHint > 0); nextProblem() }, 3000)
    }
  }

  const handleHint = () => {
    const next = showHint + 1
    setShowHint(next)
    useHint()
  }

  const progress = (answered / session.total) * 100

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-900 to-indigo-950">
      {showExplainer && <StepExplainer steps={problem.steps || []} onClose={() => setShowExplainer(false)}/>}

      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 pt-4 pb-2">
        <button onClick={onExit} aria-label="Exit" className="text-slate-500 hover:text-red-400 text-xl px-1 transition-colors">✕</button>
        <div className="flex-1 mx-2">
          <div className="bg-slate-700 rounded-full h-3 overflow-hidden">
            <div className="bg-indigo-500 h-3 rounded-full transition-all duration-500" style={{width:`${progress}%`}}/>
          </div>
          <div className="text-xs text-center text-slate-500 mt-0.5">{answered} / {session.total} problems</div>
        </div>
        <button onClick={pauseSession} aria-label={session.paused?'Resume':'Pause'}
          className="text-slate-400 hover:text-indigo-300 text-lg px-1 transition-colors">
          {session.paused ? '▶' : '⏸'}
        </button>
      </div>

      {/* Pause overlay */}
      {session.paused && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40">
          <div className="bg-slate-800 border border-indigo-500 rounded-3xl p-10 text-center shadow-2xl">
            <div className="text-5xl mb-4">⏸</div>
            <div className="text-2xl font-bold text-white mb-5">Paused</div>
            <button onClick={pauseSession}
              className="bg-indigo-600 text-white px-10 py-3 rounded-2xl text-xl font-bold hover:bg-indigo-500 transition-all">
              Continue ▶
            </button>
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4 py-4">
        {/* Tier */}
        <div className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
          {TIER_LABELS[tier]} · ✅ {localCorrect} correct
        </div>

        {/* Problem card */}
        <div className="bg-slate-800 border border-slate-700 rounded-3xl shadow-xl p-6 w-full max-w-lg">
          {/* Feedback banner */}
          {feedback === 'correct' && (
            <div className="bg-emerald-900/60 border border-emerald-500 rounded-2xl px-4 py-2 text-emerald-300 font-bold text-center mb-4 text-lg">
              {pick(CORRECT)}
            </div>
          )}
          {feedback === 'retry' && (
            <div className="bg-yellow-900/50 border border-yellow-600 rounded-2xl px-4 py-2 text-yellow-300 font-semibold text-center mb-4">
              {pick(RETRY)}
            </div>
          )}
          {feedback === 'reveal' && (
            <div className="bg-blue-900/50 border border-blue-500 rounded-2xl px-4 py-2 text-blue-300 font-semibold text-center mb-4">
              {pick(REVEALS)}
            </div>
          )}

          {/* Question */}
          <div className="text-slate-100 text-xl font-bold leading-snug mb-5 whitespace-pre-line text-center">
            {problem.display || problem.question}
          </div>

          {/* Revealed answer */}
          {revealed && (
            <div className="bg-slate-900 border-2 border-indigo-500 rounded-2xl p-4 mb-4 text-center">
              <div className="text-xs text-indigo-400 font-semibold mb-1">Correct Answer</div>
              <div className="text-2xl font-bold text-indigo-200 font-mono">{problem.answer}</div>
              {problem.errorNote && (
                <div className="text-xs text-amber-400 mt-2">⚠️ {problem.errorNote}</div>
              )}
            </div>
          )}

          {/* Hint area */}
          {showHint >= 1 && (
            <div className="bg-amber-950/40 border border-amber-700 rounded-2xl p-3 mb-4 text-amber-200 text-sm">
              💡 <span className="font-semibold">Hint 1:</span> {problem.hint1}
            </div>
          )}
          {showHint >= 2 && problem.hint2 && (
            <div className="bg-amber-950/40 border border-amber-600 rounded-2xl p-3 mb-4 text-amber-100 text-sm">
              💡 <span className="font-semibold">Hint 2:</span> {problem.hint2}
            </div>
          )}

          {/* Answer inputs */}
          {(!feedback || feedback === 'retry') && !revealed && (
            <div>
              {problem.type === 'mc' && (
                <div className="grid grid-cols-2 gap-3">
                  {(problem.choices || []).map((c, i) => (
                    <button key={i} onClick={() => submitAnswer(c)} aria-label={`Answer: ${c}`}
                      className="bg-slate-700 hover:bg-indigo-700 active:scale-95 text-slate-100 font-bold text-lg py-4 rounded-2xl transition-all min-h-[56px] border border-slate-600 hover:border-indigo-500">
                      {c}
                    </button>
                  ))}
                </div>
              )}
              {problem.type === 'fill' && (
                <div className="flex flex-col items-center gap-3">
                  <Keypad value={fillInput} onChange={setFillInput} onSubmit={() => submitAnswer(fillInput)}/>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom actions */}
        <div className="flex gap-3 w-full max-w-lg">
          {showHint < 2 && !revealed && tier < 4 && (
            <button onClick={handleHint} aria-label="Get a hint"
              className="flex-1 py-2.5 rounded-xl border border-amber-600 text-amber-400 text-sm font-semibold hover:bg-amber-900/30 transition-all">
              💡 Hint {showHint + 1}
            </button>
          )}
          {(feedback || revealed) && problem.steps?.length > 0 && (
            <button onClick={() => setShowExplainer(true)} aria-label="Show step-by-step solution"
              className="flex-1 py-2.5 rounded-xl border border-indigo-500 text-indigo-300 text-sm font-semibold hover:bg-indigo-900/30 transition-all">
              📋 Step-by-Step
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
