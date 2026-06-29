import { useState } from 'react'
import { useStore } from '../store/useStore'

export default function StepExplainer({ steps = [], onClose }) {
  const [idx, setIdx] = useState(0)
  const { recordExplainer } = useStore()
  const step = steps[idx]

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-indigo-500 rounded-2xl shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-700">
          <span className="text-indigo-300 font-bold text-sm uppercase tracking-wide">
            📋 Step-by-Step Explainer
          </span>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl" aria-label="Close">✕</button>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 pt-4 px-5">
          {steps.map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all ${i === idx ? 'bg-indigo-400 scale-125' : i < idx ? 'bg-emerald-500' : 'bg-slate-600'}`}/>
          ))}
        </div>

        {/* Step content */}
        <div className="px-6 py-5 min-h-[140px]">
          <div className="text-xs text-indigo-400 font-semibold mb-2 uppercase">
            Step {idx + 1} of {steps.length}
          </div>
          {step && (
            <>
              <p className="text-slate-200 text-base leading-relaxed mb-3">{step.explain}</p>
              {step.math && (
                <div className="bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 font-mono text-emerald-300 text-lg text-center">
                  {step.math}
                </div>
              )}
            </>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 px-6 pb-5">
          <button
            onClick={() => setIdx(i => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="flex-1 py-3 rounded-xl bg-slate-700 text-slate-200 font-semibold disabled:opacity-30 hover:bg-slate-600 transition-all"
          >
            ← Previous
          </button>
          {idx < steps.length - 1 ? (
            <button
              onClick={() => { setIdx(i => i + 1); recordExplainer() }}
              className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-all"
            >
              Next Step →
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-all"
            >
              Got it! ✓
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
