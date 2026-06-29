export const GRADES = [
  { id: 6, label: 'Grade 6', emoji: '🟠', color: 'from-orange-500 to-amber-500', ages: 'Ages 11–12' },
  { id: 7, label: 'Grade 7', emoji: '🟢', color: 'from-emerald-500 to-teal-500', ages: 'Ages 12–13' },
  { id: 8, label: 'Grade 8', emoji: '🔵', color: 'from-blue-500 to-indigo-500', ages: 'Ages 13–14' },
]

export const TOPICS = {
  6: [
    { id: 'ratio6',    label: 'Ratios & Unit Rates',        emoji: '⚖️',  ccss: '6.RP.A.1–3',  preAlgebra: false },
    { id: 'percent6',  label: 'Percent',                    emoji: '%',   ccss: '6.RP.A.3c',   preAlgebra: false },
    { id: 'fracs6',    label: 'Dividing Fractions',         emoji: '➗',  ccss: '6.NS.A.1',    preAlgebra: false },
    { id: 'negnum6',   label: 'Negative Numbers',           emoji: '−',   ccss: '6.NS.C.5–7',  preAlgebra: false },
    { id: 'gcflcm6',   label: 'GCF & LCM',                 emoji: '🔢',  ccss: '6.NS.B.4',    preAlgebra: false },
    { id: 'expr6',     label: 'Algebraic Expressions ⭐',   emoji: '🔤',  ccss: '6.EE.A.1–2',  preAlgebra: true  },
    { id: 'exp6',      label: 'Exponents & PEMDAS ⭐',      emoji: '²',   ccss: '6.EE.A.1',    preAlgebra: true  },
    { id: 'onestep6',  label: 'One-Step Equations ⭐',      emoji: '=',   ccss: '6.EE.B.5–7',  preAlgebra: true  },
    { id: 'ineq6',     label: 'Inequalities ⭐',            emoji: '≤',   ccss: '6.EE.B.5–8',  preAlgebra: true  },
    { id: 'area6',     label: 'Area & Geometry',            emoji: '📐',  ccss: '6.G.A.1',     preAlgebra: false },
    { id: 'stats6',    label: 'Mean, Median & Mode',        emoji: '📊',  ccss: '6.SP.A.2–3',  preAlgebra: false },
  ],
  7: [
    { id: 'prop7',     label: 'Proportional Relationships ⭐', emoji: '📏', ccss: '7.RP.A.1–2', preAlgebra: true  },
    { id: 'percent7',  label: 'Percent Change & Interest',  emoji: '%',   ccss: '7.RP.A.3',    preAlgebra: false },
    { id: 'rational7', label: 'Rational Number Operations', emoji: '±',   ccss: '7.NS.A.1–3',  preAlgebra: false },
    { id: 'linexpr7',  label: 'Linear Expressions ⭐',      emoji: '🔤',  ccss: '7.EE.A.1–2',  preAlgebra: true  },
    { id: 'twostep7',  label: 'Two-Step Equations ⭐',      emoji: '=',   ccss: '7.EE.B.4a',   preAlgebra: true  },
    { id: 'twostepineq7', label: 'Two-Step Inequalities ⭐',emoji: '≤',   ccss: '7.EE.B.4b',   preAlgebra: true  },
    { id: 'wordprob7', label: 'Word Problems ⭐',           emoji: '📖',  ccss: '7.EE.B.3–4',  preAlgebra: true  },
    { id: 'circles7',  label: 'Circles',                    emoji: '⭕',  ccss: '7.G.B.4',     preAlgebra: false },
    { id: 'angles7',   label: 'Angle Relationships',        emoji: '📐',  ccss: '7.G.B.5',     preAlgebra: false },
    { id: 'prob7',     label: 'Probability',                emoji: '🎲',  ccss: '7.SP.C.5–7',  preAlgebra: false },
  ],
  8: [
    { id: 'explaw8',   label: 'Exponent Laws ⭐',           emoji: '²',   ccss: '8.EE.A.1',    preAlgebra: true  },
    { id: 'scin8',     label: 'Scientific Notation',        emoji: '🔬',  ccss: '8.EE.A.3–4',  preAlgebra: false },
    { id: 'sqrtcbrt8', label: 'Square & Cube Roots',        emoji: '√',   ccss: '8.EE.A.2',    preAlgebra: false },
    { id: 'slope8',    label: 'Slope & y = mx + b ⭐',      emoji: '📈',  ccss: '8.EE.B.5–6',  preAlgebra: true  },
    { id: 'lineq8',    label: 'Multi-Step Linear Equations ⭐', emoji: '=', ccss: '8.EE.C.7', preAlgebra: true  },
    { id: 'systems8',  label: 'Systems of Equations ⭐',    emoji: '⚖️',  ccss: '8.EE.C.8',    preAlgebra: true  },
    { id: 'func8',     label: 'Functions ⭐',               emoji: '𝑓',   ccss: '8.F.A.1–3',   preAlgebra: true  },
    { id: 'pyth8',     label: 'Pythagorean Theorem',        emoji: '📐',  ccss: '8.G.B.6–7',   preAlgebra: false },
    { id: 'scatter8',  label: 'Scatter Plots & Trends',     emoji: '📉',  ccss: '8.SP.A.1–3',  preAlgebra: false },
    { id: 'irrational8', label: 'Rational vs Irrational',  emoji: '∞',   ccss: '8.NS.A.1–2',  preAlgebra: false },
  ],
}

export const BADGES = [
  { id: 'equation_hero',   label: 'Equation Hero',      emoji: '🏆', desc: '100% on any equations session' },
  { id: 'algebra_ace',     label: 'Algebra Ace',         emoji: '🎯', desc: 'Master all pre-algebra topics' },
  { id: 'streak_7',        label: '7-Day Streak',        emoji: '🔥', desc: '7 consecutive days practiced' },
  { id: 'hint_free',       label: 'No-Hints Hero',       emoji: '💡', desc: 'Complete a session with no hints' },
  { id: 'explainer_fan',   label: 'Deep Thinker',        emoji: '🧠', desc: 'Used the Step-by-Step explainer 20 times' },
  { id: 'problem_solver',  label: 'Problem Solver',      emoji: '🧩', desc: 'Solved 50 word problems' },
  { id: 'speed_demon',     label: 'Speed Demon',         emoji: '⚡', desc: 'Complete 10 Tier 3+ problems correctly' },
  { id: 'graduate',        label: 'Grade Graduate',       emoji: '🎓', desc: 'All topics in a grade reach mastery' },
]
