import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const today = () => new Date().toDateString()

const defaultProgress = () => ({
  grade: null,
  xp: 0,
  totalStars: 0,
  badges: [],
  streak: 0,
  lastSessionDate: null,
  topicData: {},
  explainerCount: 0,
  wordProblemCount: 0,
  tierThreeCorrect: 0,
})

export const useStore = create(
  persist(
    (set, get) => ({
      ...defaultProgress(),
      session: null,

      setGrade: (grade) => set({ grade }),

      startSession: (topicId, grade) => {
        const { topicData } = get()
        const td = topicData[topicId] || { tier: 1, accuracy: [], sessions: 0 }
        set({
          session: {
            topicId, grade,
            tier: td.tier,
            problems: [],
            current: 0,
            total: 10,
            correct: 0,
            attempts: 0,
            startTime: Date.now(),
            paused: false,
            complete: false,
            retryUsed: false,
            hintsUsed: 0,
          },
        })
      },

      recordAnswer: (correct, assisted) => {
        const s = get().session
        if (!s) return
        const problems = [...s.problems, { correct, assisted, time: Date.now() - s.startTime }]
        const nextCorrect = s.correct + (correct ? 1 : 0)
        const nextAttempts = s.attempts + 1
        const complete = nextAttempts >= s.total
        set({ session: { ...s, problems, correct: nextCorrect, attempts: nextAttempts, retryUsed: false, complete } })
        if (complete) get()._finalizeSession()
      },

      useRetry: () => set(st => ({ session: { ...st.session, retryUsed: true } })),

      useHint: () => set(st => ({ session: { ...st.session, hintsUsed: (st.session.hintsUsed || 0) + 1 } })),

      recordExplainer: () => set(st => ({ explainerCount: st.explainerCount + 1 })),

      pauseSession: () => set(st => ({ session: { ...st.session, paused: !st.session.paused } })),

      _finalizeSession: () => {
        const { session, topicData, xp, totalStars, streak, lastSessionDate,
                badges, wordProblemCount, explainerCount, tierThreeCorrect } = get()
        if (!session) return

        const accuracy = session.correct / session.total
        const noHints = (session.hintsUsed || 0) === 0
        const sessionXp = session.problems.reduce((sum, p) =>
          sum + (p.correct ? (p.assisted ? 8 : 15) : 0), 0)
        const sessionStars = accuracy >= 0.9 ? 3 : accuracy >= 0.75 ? 2 : accuracy >= 0.6 ? 1 : 0

        const todayStr = today()
        const yesterday = new Date(Date.now() - 86400000).toDateString()
        const newStreak = lastSessionDate === todayStr ? streak
          : lastSessionDate === yesterday ? streak + 1 : 1

        const td = topicData[session.topicId] || { tier: 1, accuracy: [], sessions: 0 }
        const accHistory = [...(td.accuracy || []), accuracy].slice(-5)
        const avgAcc = accHistory.reduce((s, v) => s + v, 0) / accHistory.length

        let newTier = td.tier
        if (avgAcc >= 0.8 && td.tier < 4) newTier = td.tier + 1
        else if (avgAcc < 0.6 && td.tier > 1) newTier = td.tier - 1

        const newTopicData = {
          ...topicData,
          [session.topicId]: {
            tier: newTier,
            accuracy: accHistory,
            sessions: (td.sessions || 0) + 1,
            weakSkill: avgAcc < 0.65,
            mastered: avgAcc >= 0.85 && accHistory.length >= 3,
          },
        }

        const newBadges = [...badges]
        const add = (id) => { if (!newBadges.includes(id)) newBadges.push(id) }

        if (accuracy === 1 && ['onestep6','twostep7','lineq8'].includes(session.topicId)) add('equation_hero')
        if (noHints && accuracy >= 0.8) add('hint_free')
        if (newStreak >= 7) add('streak_7')

        const newExplainer = explainerCount
        if (newExplainer >= 20) add('explainer_fan')

        const wpTopics = ['wordprob7']
        const newWp = wordProblemCount + (wpTopics.includes(session.topicId) ? session.correct : 0)
        if (newWp >= 50) add('problem_solver')

        const newT3 = tierThreeCorrect + (session.tier >= 3 ? session.correct : 0)
        if (newT3 >= 10) add('speed_demon')

        set({
          xp: xp + sessionXp,
          totalStars: totalStars + sessionStars,
          streak: newStreak,
          lastSessionDate: todayStr,
          topicData: newTopicData,
          badges: newBadges,
          wordProblemCount: newWp,
          tierThreeCorrect: newT3,
          session: {
            ...session,
            complete: true,
            sessionXp,
            sessionStars,
            accuracy,
            newBadges: newBadges.filter(b => !badges.includes(b)),
            weakSkills: Object.entries(newTopicData)
              .filter(([, v]) => v.weakSkill).map(([k]) => k).slice(0, 2),
          },
        })
      },

      endSession: () => set({ session: null }),
      resetProgress: () => set(defaultProgress()),
    }),
    {
      name: 'algebraquest-progress',
      partialize: ({ session, ...rest }) => rest,
    }
  )
)
