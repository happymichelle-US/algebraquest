import { useState } from 'react'
import { useStore } from './store/useStore'
import GradeSelect from './screens/GradeSelect'
import TopicSelect from './screens/TopicSelect'
import PracticeSession from './screens/PracticeSession'
import SessionSummary from './screens/SessionSummary'
import Dashboard from './screens/Dashboard'

export default function App() {
  const { grade: savedGrade, setGrade } = useStore()
  const [screen, setScreen]           = useState('grade')
  const [selectedGrade, setSelectedGrade] = useState(savedGrade)
  const [selectedTopic, setSelectedTopic] = useState(null)

  const handleGradeSelect = (g) => { setSelectedGrade(g); setGrade(g); setScreen('topics') }
  const handleTopicSelect = (id) => { setSelectedTopic(id); setScreen('session') }
  const handleHome        = () => { setSelectedTopic(null); setScreen('grade') }
  const handlePlayAgain   = () => setScreen('session')

  return (
    <div>
      {screen !== 'session' && (
        <button
          onClick={() => setScreen(s => s === 'dashboard' ? 'grade' : 'dashboard')}
          aria-label="Toggle dashboard"
          className="fixed top-4 right-4 z-50 bg-slate-700 hover:bg-slate-600 border border-slate-500 shadow-lg rounded-full w-12 h-12 flex items-center justify-center text-xl transition-all hover:scale-110">
          📊
        </button>
      )}

      {screen === 'grade'     && <GradeSelect onSelect={handleGradeSelect}/>}
      {screen === 'topics'    && selectedGrade && <TopicSelect grade={selectedGrade} onSelect={handleTopicSelect} onBack={() => setScreen('grade')}/>}
      {screen === 'session'   && selectedTopic && selectedGrade && (
        <PracticeSession key={`${selectedTopic}-${Date.now()}`} topicId={selectedTopic} grade={selectedGrade} onComplete={() => setScreen('summary')} onExit={handleHome}/>
      )}
      {screen === 'summary'   && <SessionSummary onHome={handleHome} onPlayAgain={handlePlayAgain}/>}
      {screen === 'dashboard' && <Dashboard onClose={() => setScreen('grade')}/>}
    </div>
  )
}
