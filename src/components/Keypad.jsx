export default function Keypad({ value, onChange, onSubmit }) {
  const press = (k) => {
    if (k === '⌫') { onChange(value.slice(0, -1)); return }
    if (k === '✓') { onSubmit(); return }
    if (value.length < 8) onChange(value + k)
  }
  const keys = ['7','8','9','4','5','6','1','2','3','⌫','0','✓']
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-slate-800 border-2 border-indigo-400 rounded-xl px-6 py-3 text-2xl font-mono font-bold text-indigo-200 min-w-[140px] text-center min-h-[52px]">
        {value || <span className="text-slate-500">?</span>}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {keys.map(k => (
          <button key={k} onClick={() => press(k)} aria-label={k}
            className={`w-14 h-14 rounded-xl text-lg font-bold transition-transform active:scale-90
              ${k==='✓' ? 'bg-emerald-500 text-white hover:bg-emerald-400'
               : k==='⌫' ? 'bg-red-900 text-red-300 hover:bg-red-800'
               : 'bg-slate-700 text-slate-100 hover:bg-slate-600'}`}>
            {k}
          </button>
        ))}
      </div>
    </div>
  )
}
