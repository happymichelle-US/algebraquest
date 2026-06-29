// AlgebraQuest problem generators — Grades 6, 7, 8
// Each returns { question, display, answer, choices, type, steps, hint1, hint2, errorNote }

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5)
const pick = arr => arr[rand(0, arr.length - 1)]

function makeChoices(answer, extras) {
  const pool = extras.filter(v => String(v) !== String(answer))
  return shuffle([answer, ...pool.slice(0, 3)])
}

const NAMES = ['Alex','Jordan','Sam','Taylor','Morgan','Riley','Casey','Jamie']
const name = () => pick(NAMES)
const ITEMS = ['books','apples','dollars','miles','points','tickets','cookies','hours','marbles','stickers']
const item = () => pick(ITEMS)

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b) }
function getFactors(n) { return [...Array(n)].map((_,i)=>i+1).filter(i=>n%i===0) }

// ── Grade 6 ──────────────────────────────────────────────────────────────────

function ratio6(tier) {
  const a = rand(2, tier===1?5:10), b = rand(2, tier===1?5:10)
  const mult = rand(2, 4)
  return {
    question: `A recipe uses ${a} cups of flour for every ${b} cups of sugar. How many cups of sugar are needed for ${a*mult} cups of flour?`,
    display: `Flour : Sugar = ${a} : ${b}. For ${a*mult} cups of flour → ? cups of sugar`,
    answer: b*mult, type: tier>=3?'fill':'mc',
    choices: makeChoices(b*mult, [b, b*mult+b, a*mult]),
    hint1: `Set up a proportion: ${a}/${b} = ${a*mult}/x`,
    hint2: `Cross-multiply: ${a}·x = ${b}·${a*mult}, so x = ${b*mult}`,
    errorNote: 'Keep flour on top and sugar on bottom in both fractions of the proportion.',
    steps: [
      {explain:'Write the ratio as a proportion.', math:`${a}/${b} = ${a*mult}/x`},
      {explain:'Cross-multiply.', math:`${a}x = ${b*mult}`},
      {explain:'Divide both sides by ${a}.', math:`x = ${b*mult}/${a} = ${b*mult}`},
    ],
  }
}

function percent6(tier) {
  const whole = rand(2,8)*(tier===1?10:25)
  const pct = pick(tier===1?[10,20,25,50]:[15,30,40,60,75,80])
  const answer = Math.round(whole*pct/100)
  return {
    question:`What is ${pct}% of ${whole}?`, display:`${pct}% of ${whole} = ?`,
    answer, type:tier>=3?'fill':'mc',
    choices:makeChoices(answer,[answer+10,answer-10,whole*pct]),
    hint1:'Convert the percent to a decimal by dividing by 100, then multiply.',
    hint2:`${pct}% = ${pct/100}. Then: ${pct/100} × ${whole} = ?`,
    errorNote:'Remember: percent means per hundred. Divide the percent by 100 first.',
    steps:[
      {explain:'Convert percent to decimal.',math:`${pct}% = ${pct}/100 = ${pct/100}`},
      {explain:'Multiply by the whole.',math:`${pct/100} × ${whole} = ${answer}`},
    ],
  }
}

function fracs6(tier) {
  const n1=rand(1,4), d1=rand(2,6), n2=rand(1,4), d2=rand(2,5)
  const numAns=n1*d2, denAns=d1*n2, g=gcd(numAns,denAns)
  const ansStr = denAns/g===1 ? `${numAns/g}` : `${numAns/g}/${denAns/g}`
  return {
    question:`${n1}/${d1} ÷ ${n2}/${d2} = ?`, display:`${n1}/${d1} ÷ ${n2}/${d2}`,
    answer:ansStr, type:'mc',
    choices:shuffle([ansStr,`${n1*n2}/${d1*d2}`,`${d1}/${n1*d2}`,`${n2*d1}/${n1*d2}`]),
    hint1:'Keep the first fraction. Change ÷ to ×. Flip the second fraction. (KCF)',
    hint2:`${n1}/${d1} × ${d2}/${n2} = ${numAns}/${denAns}`,
    errorNote:'Forget to flip the second fraction? That\'s the most common mistake here.',
    steps:[
      {explain:'Keep the first fraction the same.',math:`${n1}/${d1}`},
      {explain:'Change ÷ to ×.',math:`${n1}/${d1} ×`},
      {explain:'Flip the second fraction.',math:`${n1}/${d1} × ${d2}/${n2}`},
      {explain:'Multiply and simplify.',math:ansStr},
    ],
  }
}

function negnum6(tier) {
  const a=rand(-10,0), b=rand(-10,10)
  const variants=[
    {q:`(${a}) + (${b})`,ans:a+b},
    {q:`(${a}) − (${Math.abs(b)})`,ans:a-Math.abs(b)},
    {q:`What is |${a}|?`,ans:Math.abs(a)},
  ]
  const v=pick(variants)
  return {
    question:`Evaluate: ${v.q}`, display:v.q, answer:v.ans, type:tier>=2?'fill':'mc',
    choices:makeChoices(v.ans,[-v.ans,v.ans+2,Math.abs(v.ans)]),
    hint1:'Use a number line. Positive moves right, negative moves left.',
    hint2:'Subtracting a negative = adding a positive.',
    errorNote:'Watch your signs! Two negatives multiplied or divided = positive.',
    steps:[
      {explain:'Identify the operation.',math:v.q},
      {explain:'Apply the sign rules.',math:`= ${v.ans}`},
    ],
  }
}

function gcflcm6(tier) {
  const a=rand(2,5)*rand(2,4), b=rand(2,5)*rand(2,4)
  const g=gcd(a,b), l=(a*b)/g
  const isGCF=Math.random()>0.5
  const answer=isGCF?g:l
  return {
    question:isGCF?`What is the GCF of ${a} and ${b}?`:`What is the LCM of ${a} and ${b}?`,
    display:isGCF?`GCF(${a}, ${b})`:`LCM(${a}, ${b})`,
    answer, type:'mc',
    choices:makeChoices(answer,[isGCF?l:g,answer+2,answer-2].filter(v=>v>0)),
    hint1:isGCF?'List all factors and find the largest one in common.':'List multiples until you find the first one shared.',
    hint2:isGCF?`Factors of ${a}: ${getFactors(a).join(',')}`:  `LCM = (${a} × ${b}) / GCF = (${a*b}) / ${g}`,
    errorNote:isGCF?'GCF is the LARGEST shared factor.':'LCM is the SMALLEST shared multiple.',
    steps:isGCF?[
      {explain:`List factors of ${a}.`,math:getFactors(a).join(', ')},
      {explain:`List factors of ${b}.`,math:getFactors(b).join(', ')},
      {explain:'Greatest common factor:',math:`GCF = ${g}`},
    ]:[
      {explain:'Use the formula LCM = (a × b) / GCF',math:`(${a} × ${b}) / ${g}`},
      {explain:'Calculate.',math:`= ${a*b} / ${g} = ${l}`},
    ],
  }
}

function expr6(tier) {
  const a=rand(2,6), b=rand(1,10), x=rand(2,6)
  if (tier===1||Math.random()>0.5) {
    const ans=a*x+b
    return {
      question:`Evaluate ${a}x + ${b} when x = ${x}`, display:`${a}x + ${b}, x = ${x}`,
      answer:ans, type:tier>=2?'fill':'mc',
      choices:makeChoices(ans,[a*x, b+x, a+b+x]),
      hint1:'Replace x with the given value, then follow order of operations.',
      hint2:`${a}(${x}) + ${b} = ${a*x} + ${b}`,
      errorNote:'Multiply before you add (PEMDAS).',
      steps:[
        {explain:`Substitute x = ${x}.`,math:`${a}(${x}) + ${b}`},
        {explain:'Multiply.',math:`${a*x} + ${b}`},
        {explain:'Add.',math:`${ans}`},
      ],
    }
  }
  const c=rand(1,5)
  return {
    question:`Which expression is equivalent to ${a}(x + ${c})?`, display:`${a}(x + ${c})`,
    answer:`${a}x + ${a*c}`, type:'mc',
    choices:shuffle([`${a}x + ${a*c}`,`${a}x + ${c}`,`${a+c}x`,`${a}x × ${c}`]),
    hint1:'Use the distributive property: a(b + c) = ab + ac.',
    hint2:`${a}·x + ${a}·${c} = ${a}x + ${a*c}`,
    errorNote:'Multiply the outside number by EACH term inside the parentheses.',
    steps:[
      {explain:'Distribute by multiplying each term.',math:`${a}·x + ${a}·${c}`},
      {explain:'Simplify.',math:`${a}x + ${a*c}`},
    ],
  }
}

function exp6(tier) {
  const base=rand(2,tier===1?4:6), e=rand(2,tier===1?3:4)
  const answer=Math.pow(base,e)
  if (tier<=2) {
    return {
      question:`What is ${base}^${e}?`, display:`${base}^${e} = ?`,
      answer, type:tier===1?'mc':'fill',
      choices:makeChoices(answer,[base*e,base+e,answer+base]),
      hint1:`${base}^${e} means ${base} multiplied by itself ${e} times.`,
      hint2:`${[...Array(e)].map(()=>base).join(' × ')} = ?`,
      errorNote:`Don't confuse ${base}^${e} = ${answer} with ${base}×${e} = ${base*e}.`,
      steps:[
        {explain:'Write the repeated multiplication.',math:[...Array(e)].map(()=>base).join(' × ')},
        {explain:'Multiply step by step.',math:`= ${answer}`},
      ],
    }
  }
  const c=rand(2,8)
  return {
    question:`Evaluate: ${base}^${e} + ${c}`, display:`${base}^${e} + ${c}`,
    answer:answer+c, type:'fill',
    choices:makeChoices(answer+c,[base*e+c,(answer+c)+1,(answer+c)-1]),
    hint1:'PEMDAS: Exponents before Addition.',
    hint2:`First: ${base}^${e} = ${answer}. Then add ${c}.`,
    errorNote:`Don't add first! Exponents come before addition in PEMDAS.`,
    steps:[
      {explain:'Evaluate the exponent first.',math:`${base}^${e} = ${answer}`},
      {explain:'Then add.',math:`${answer} + ${c} = ${answer+c}`},
    ],
  }
}

function onestep6(tier) {
  const x=rand(1,tier===1?10:25), b=rand(1,tier===1?10:20)
  const ops=[
    {q:`x + ${b} = ${x+b}`, ans:x, hint2:`Subtract ${b} from both sides: x = ${x+b} − ${b}`,
     steps:[{explain:`Subtract ${b} from both sides.`,math:`x = ${x+b} − ${b} = ${x}`},{explain:'Check.',math:`${x} + ${b} = ${x+b} ✓`}]},
    {q:`x − ${b} = ${x-b}`, ans:x, hint2:`Add ${b} to both sides: x = ${x-b} + ${b}`,
     steps:[{explain:`Add ${b} to both sides.`,math:`x = ${x-b} + ${b} = ${x}`},{explain:'Check.',math:`${x} − ${b} = ${x-b} ✓`}]},
    {q:`${b}x = ${b*x}`, ans:x, hint2:`Divide both sides by ${b}: x = ${b*x} ÷ ${b}`,
     steps:[{explain:`Divide both sides by ${b}.`,math:`x = ${b*x} / ${b} = ${x}`},{explain:'Check.',math:`${b}(${x}) = ${b*x} ✓`}]},
    {q:`x / ${b} = ${x}`, ans:x*b, hint2:`Multiply both sides by ${b}: x = ${x} × ${b}`,
     steps:[{explain:`Multiply both sides by ${b}.`,math:`x = ${x} × ${b} = ${x*b}`},{explain:'Check.',math:`${x*b} / ${b} = ${x} ✓`}]},
  ]
  const op=pick(ops)
  return {
    question:`Solve for x:  ${op.q}`, display:op.q, answer:op.ans, type:tier>=2?'fill':'mc',
    choices:makeChoices(op.ans,[op.ans+b,op.ans*2,b]),
    hint1:'Do the same operation to BOTH sides to keep the equation balanced.',
    hint2:op.hint2,
    errorNote:'Whatever you do to one side, you must do to the other.',
    steps:op.steps,
  }
}

function ineq6(tier) {
  const x=rand(1,10), b=rand(1,10)
  const sym=pick(tier===1?['<','>']:['<','>','≤','≥'])
  const rhs=x+b
  return {
    question:`Solve: x + ${b} ${sym} ${rhs}`, display:`x + ${b} ${sym} ${rhs}`,
    answer:`x ${sym} ${x}`, type:'mc',
    choices:shuffle([`x ${sym} ${x}`,`x ${sym} ${rhs}`,`x ${sym==='<'?'>':'<'} ${x}`,`x = ${x}`]),
    hint1:'Solve an inequality just like an equation — perform the same operation on both sides.',
    hint2:`Subtract ${b} from both sides: x ${sym} ${rhs} − ${b} = ${x}`,
    errorNote:'KEY: If you multiply or divide by a NEGATIVE number, flip the inequality sign!',
    steps:[
      {explain:`Subtract ${b} from both sides.`,math:`x + ${b} − ${b} ${sym} ${rhs} − ${b}`},
      {explain:'Simplify.',math:`x ${sym} ${x}`},
    ],
  }
}

function area6(tier) {
  const w=rand(4,12), h=rand(3,10)
  const isTriangle=Math.random()>0.5
  const answer=isTriangle?(w*h)/2:w*h
  return {
    question:`Find the area of a ${isTriangle?'triangle':'rectangle'} with base ${w} and height ${h}.`,
    display:`${isTriangle?'Triangle':'Rectangle'}: base = ${w}, height = ${h}`,
    answer, type:tier>=2?'fill':'mc',
    choices:makeChoices(answer,[w+h,answer*2,w*h-(isTriangle?0:w)]),
    hint1:isTriangle?'Area of triangle = ½ × base × height':'Area of rectangle = length × width',
    hint2:isTriangle?`½ × ${w} × ${h} = ${answer}`:`${w} × ${h} = ${answer}`,
    errorNote:isTriangle?'Don\'t forget to multiply by ½ for triangles!':'',
    steps:[
      {explain:`Write the formula.`,math:isTriangle?'A = ½ × base × height':'A = length × width'},
      {explain:'Substitute.',math:isTriangle?`A = ½ × ${w} × ${h}`:`A = ${w} × ${h}`},
      {explain:'Calculate.',math:`A = ${answer}`},
    ],
  }
}

function stats6(tier) {
  const n=rand(5,7)
  const data=[...Array(n)].map(()=>rand(1,tier===1?10:20)).sort((a,b)=>a-b)
  const sum=data.reduce((s,v)=>s+v,0)
  const mean=Math.round(sum/n*10)/10
  const median=n%2===0?(data[n/2-1]+data[n/2])/2:data[Math.floor(n/2)]
  const type=pick(['mean','median','mode'])
  const modeMap={}; data.forEach(v=>{modeMap[v]=(modeMap[v]||0)+1})
  const mode=Number(Object.keys(modeMap).sort((a,b)=>modeMap[b]-modeMap[a])[0])
  const answer=type==='mean'?mean:type==='median'?median:mode
  return {
    question:`Data set: {${data.join(', ')}}. Find the ${type}.`,
    display:`{${data.join(', ')}} — Find the ${type}`, answer, type:tier>=2?'fill':'mc',
    choices:makeChoices(answer,[mean,median,mode].filter(v=>v!==answer).concat([answer+1])),
    hint1:type==='mean'?'Mean = sum ÷ count':type==='median'?'Median = middle value (data must be ordered)':'Mode = most frequent value',
    hint2:type==='mean'?`${sum} ÷ ${n}`:type==='median'?`Ordered: ${data.join(', ')}`:'' ,
    errorNote:type==='median'?'Make sure data is in ORDER before finding the median!':'',
    steps:type==='mean'?[
      {explain:'Add all values.',math:`${data.join(' + ')} = ${sum}`},
      {explain:'Divide by the count.',math:`${sum} ÷ ${n} = ${mean}`},
    ]:type==='median'?[
      {explain:'Data is ordered.',math:data.join(', ')},
      {explain:'Find the middle value.',math:`Median = ${median}`},
    ]:[
      {explain:'Count occurrences of each value.',math:''},
      {explain:'Most frequent value:',math:`Mode = ${mode}`},
    ],
  }
}

// ── Grade 7 ───────────────────────────────────────────────────────────────────

function prop7(tier) {
  const k=rand(2,tier===1?5:10), x=rand(2,8)
  return {
    question:`A car travels ${k*2} miles in 2 hours at a constant speed. How far does it go in ${x} hours?`,
    display:`Rate: ${k*2} miles / 2 hours → distance in ${x} hours?`,
    answer:k*x, type:tier>=2?'fill':'mc',
    choices:makeChoices(k*x,[k*2+x,k+x,k*x+k]),
    hint1:'Find the unit rate (per 1 hour), then multiply.',
    hint2:`Unit rate = ${k*2} ÷ 2 = ${k} mph. Then × ${x}.`,
    errorNote:'Unit rate = amount per 1 unit. Divide to find it, multiply to scale.',
    steps:[
      {explain:'Find the unit rate.',math:`${k*2} ÷ 2 = ${k} miles/hour`},
      {explain:'Multiply by the time.',math:`${k} × ${x} = ${k*x} miles`},
    ],
  }
}

function percent7(tier) {
  const orig=rand(2,8)*10
  const pct=pick([10,15,20,25,30])
  const change=Math.round(orig*pct/100)
  const label=pick(['discount','tax','tip','markup'])
  const isAdd=label!=='discount'
  const answer=isAdd?orig+change:orig-change
  return {
    question:`A $${orig} item has a ${pct}% ${label}. What is the final price?`,
    display:`$${orig} + ${pct}% ${label}`, answer, type:tier>=2?'fill':'mc',
    choices:makeChoices(answer,[change,orig,answer+change]),
    hint1:`Find ${pct}% of $${orig}, then ${isAdd?'add to':'subtract from'} the original.`,
    hint2:`${pct}% of ${orig} = ${change}. Final = ${orig} ${isAdd?'+':'-'} ${change}.`,
    errorNote:`The ${change} is the ${label} amount, not the final price.`,
    steps:[
      {explain:`Find ${pct}% of $${orig}.`,math:`${pct}/100 × ${orig} = ${change}`},
      {explain:isAdd?'Add to original.':'Subtract from original.',math:`${orig} ${isAdd?'+':'-'} ${change} = ${answer}`},
    ],
  }
}

function rational7(tier) {
  const a=(rand(1,8))*(Math.random()>0.5?1:-1)
  const b=(rand(1,8))*(Math.random()>0.5?1:-1)
  const answer=a+b
  return {
    question:`(${a}) + (${b}) = ?`, display:`(${a}) + (${b})`,
    answer, type:tier>=2?'fill':'mc',
    choices:makeChoices(answer,[-answer,Math.abs(answer),answer+1]),
    hint1:'Same signs → add and keep sign. Different signs → subtract, take sign of larger |value|.',
    hint2:`|${a}| = ${Math.abs(a)}, |${b}| = ${Math.abs(b)}`,
    errorNote:'Carefully track signs. A negative plus a negative is more negative.',
    steps:[
      {explain:'Identify the signs.',math:`${a} and ${b}`},
      {explain:Math.sign(a)===Math.sign(b)?'Same signs — add and keep sign.':'Different signs — subtract and use sign of larger.',math:`${a} + ${b}`},
      {explain:'Result:',math:`${answer}`},
    ],
  }
}

function linexpr7(tier) {
  const a=rand(1,5),b=rand(1,8),c=rand(1,5),d=rand(1,8)
  return {
    question:`Simplify: ${a}x + ${b} + ${c}x + ${d}`, display:`${a}x + ${b} + ${c}x + ${d}`,
    answer:`${a+c}x + ${b+d}`, type:'mc',
    choices:shuffle([`${a+c}x + ${b+d}`,`${a+b}x + ${c+d}`,`${a+c}x + ${b}`,`${a}x + ${b+d}`]),
    hint1:'Combine like terms: x-terms with x-terms, constants with constants.',
    hint2:`(${a}x + ${c}x) + (${b} + ${d}) = ${a+c}x + ${b+d}`,
    errorNote:'Only combine like terms — do NOT add x-terms with constants.',
    steps:[
      {explain:'Group like terms.',math:`(${a}x + ${c}x) + (${b} + ${d})`},
      {explain:'Combine.',math:`${a+c}x + ${b+d}`},
    ],
  }
}

function twostep7(tier) {
  const x=rand(1,tier===1?6:12), p=rand(2,tier===1?4:6), q=rand(1,tier===1?8:15)
  const r=p*x+q
  return {
    question:`Solve for x:  ${p}x + ${q} = ${r}`, display:`${p}x + ${q} = ${r}`,
    answer:x, type:tier>=2?'fill':'mc',
    choices:makeChoices(x,[x+q,r,p+q]),
    hint1:`Step 1: subtract ${q} from both sides. Step 2: divide by ${p}.`,
    hint2:`${p}x = ${r} − ${q} = ${r-q}  →  x = ${r-q}/${p}`,
    errorNote:'Undo in reverse order: addition/subtraction first, then multiplication/division.',
    steps:[
      {explain:`Subtract ${q} from both sides.`,math:`${p}x = ${r} − ${q} = ${r-q}`},
      {explain:`Divide both sides by ${p}.`,math:`x = ${r-q} ÷ ${p} = ${x}`},
      {explain:'Check.',math:`${p}(${x}) + ${q} = ${r} ✓`},
    ],
  }
}

function twostepineq7(tier) {
  const x=rand(1,8), p=rand(2,5), q=rand(1,10)
  const sym=pick(['<','>','≤','≥'])
  const rhs=p*x+q+(sym==='<'||sym==='≤'?1:-1)
  const solX=(rhs-q)/p
  return {
    question:`Solve: ${p}x + ${q} ${sym} ${rhs}`, display:`${p}x + ${q} ${sym} ${rhs}`,
    answer:`x ${sym} ${solX}`, type:'mc',
    choices:shuffle([`x ${sym} ${solX}`,`x ${sym} ${rhs}`,`x ${sym==='<'?'>':'<'} ${solX}`,`x = ${solX}`]),
    hint1:`Subtract ${q}, then divide by ${p}. Watch for sign flip!`,
    hint2:`${p}x ${sym} ${rhs-q}  →  x ${sym} ${(rhs-q)/p}`,
    errorNote:'If you divide by a NEGATIVE number, the inequality sign flips direction!',
    steps:[
      {explain:`Subtract ${q} from both sides.`,math:`${p}x ${sym} ${rhs-q}`},
      {explain:`Divide by ${p}.`,math:`x ${sym} ${solX}`},
    ],
  }
}

function wordprob7(tier) {
  const n=name(), it=item()
  const x=rand(2,8), p=rand(2,5), q=rand(5,20)
  const total=p*x+q
  return {
    question:`${n} earns $${p} per hour and already saved $${q}. How many hours must ${n} work to reach $${total}?`,
    display:`Rate: $${p}/hr | Saved: $${q} | Goal: $${total}`,
    answer:x, type:tier>=2?'fill':'mc',
    choices:makeChoices(x,[total/p,x+p,q]),
    hint1:'Write an equation: (rate × hours) + savings = goal.',
    hint2:`${p}h + ${q} = ${total}  →  solve for h.`,
    errorNote:`Don't forget to subtract the savings before dividing. Equation: ${p}h + ${q} = ${total}.`,
    steps:[
      {explain:'Write the equation.',math:`${p}h + ${q} = ${total}`},
      {explain:`Subtract ${q}.`,math:`${p}h = ${total-q}`},
      {explain:`Divide by ${p}.`,math:`h = ${total-q} ÷ ${p} = ${x}`},
      {explain:'Check.',math:`${p}(${x}) + ${q} = ${total} ✓`},
    ],
  }
}

function circles7(tier) {
  const r=rand(2,tier===1?6:10)
  const isArea=Math.random()>0.5
  const pi=3.14
  const answer=Math.round((isArea?pi*r*r:2*pi*r)*10)/10
  return {
    question:isArea?`Find the area of a circle with radius ${r}. (Use π ≈ 3.14)`:`Find the circumference of a circle with radius ${r}. (Use π ≈ 3.14)`,
    display:isArea?`Circle r=${r}, find Area`:`Circle r=${r}, find Circumference`,
    answer, type:'mc',
    choices:makeChoices(answer,[Math.round((isArea?pi*r*2:2*pi*r*2)*10)/10,Math.round(answer*2*10)/10,Math.round((answer+r)*10)/10]),
    hint1:isArea?'A = π × r²':'C = 2 × π × r',
    hint2:isArea?`A = 3.14 × ${r}² = 3.14 × ${r*r}`:`C = 2 × 3.14 × ${r}`,
    errorNote:isArea?'Square the radius — don\'t just double it!':'Circumference uses r, not r².',
    steps:[
      {explain:'Write the formula.',math:isArea?'A = π r²':'C = 2πr'},
      {explain:`Substitute r = ${r}.`,math:isArea?`A = 3.14 × ${r*r}`:`C = 2 × 3.14 × ${r}`},
      {explain:'Calculate.',math:`= ${answer}`},
    ],
  }
}

function angles7(tier) {
  const a=rand(30,80)
  const pairs=[
    {type:'supplementary',b:180-a,q:`Supplementary angles: one is ${a}°. Find the other.`},
    {type:'complementary',b:90-a,q:`Complementary angles: one is ${a}°. Find the other.`},
    {type:'vertical',b:a,q:`Vertical angles: one is ${a}°. Find the other.`},
  ]
  const p=pick(pairs)
  return {
    question:p.q, display:p.q, answer:p.b, type:tier>=2?'fill':'mc',
    choices:makeChoices(p.b,[180-p.b,90-p.b,p.b+10]),
    hint1:'Supplementary = sum is 180°. Complementary = sum is 90°. Vertical = equal.',
    hint2:p.type==='vertical'?`Both angles = ${a}°`:p.type==='supplementary'?`180 − ${a} = ${p.b}`:`90 − ${a} = ${p.b}`,
    errorNote:'Don\'t mix up supplementary (180°) and complementary (90°).',
    steps:[
      {explain:`${p.type.charAt(0).toUpperCase()+p.type.slice(1)} angles ${p.type==='vertical'?'are equal.':p.type==='supplementary'?'sum to 180°.':'sum to 90°.'}`,math:p.type==='vertical'?`other = ${a}°`:`${a}° + x = ${p.type==='supplementary'?180:90}°`},
      {explain:'Solve.',math:`x = ${p.b}°`},
    ],
  }
}

function prob7(tier) {
  const total=pick([4,6,8,10,12])
  const fav=rand(1,total-1)
  return {
    question:`A bag has ${total} marbles: ${fav} red, ${total-fav} blue. P(red) = ?`,
    display:`${fav} red, ${total-fav} blue out of ${total} total`,
    answer:`${fav}/${total}`, type:'mc',
    choices:shuffle([`${fav}/${total}`,`${total-fav}/${total}`,`${fav}/${total-fav}`,`1/${total}`]),
    hint1:'P(event) = favorable outcomes / total outcomes.',
    hint2:`P(red) = ${fav} / ${total}`,
    errorNote:'Denominator = TOTAL outcomes (not just remaining ones).',
    steps:[
      {explain:'Count favorable outcomes.',math:`${fav} red marbles`},
      {explain:'Count total outcomes.',math:`${total} marbles total`},
      {explain:'Write as a fraction.',math:`P(red) = ${fav}/${total}`},
    ],
  }
}

// ── Grade 8 ───────────────────────────────────────────────────────────────────

function explaw8(tier) {
  const base=rand(2,5), e1=rand(1,4), e2=rand(1,4)
  const rules=[
    {q:`${base}^${e1} × ${base}^${e2}`,ans:`${base}^${e1+e2}`,rule:'Product Rule: add exponents when bases are the same.'},
    {q:`${base}^${e1+e2} ÷ ${base}^${e2}`,ans:`${base}^${e1}`,rule:'Quotient Rule: subtract exponents when bases are the same.'},
    {q:`(${base}^${e1})^${e2}`,ans:`${base}^${e1*e2}`,rule:'Power Rule: multiply exponents when raising a power to a power.'},
  ]
  const r=pick(rules)
  return {
    question:`Simplify: ${r.q}`, display:r.q, answer:r.ans, type:'mc',
    choices:shuffle([r.ans,`${base}^${e1*e2+1}`,`${base}^${e1+e2+1}`,`${base*2}^${e1}`]),
    hint1:r.rule,
    hint2:'Only applies when the BASES are the same.',
    errorNote:'These rules only work when the bases are identical.',
    steps:[
      {explain:r.rule,math:r.q},
      {explain:'Apply the rule.',math:`= ${r.ans}`},
    ],
  }
}

function scin8(tier) {
  const coeff=rand(1,9)+(rand(0,9)*0.1)
  const coeffR=Math.round(coeff*10)/10
  const exp=rand(2,tier===1?4:8)*(Math.random()>0.4?1:-1)
  const sciStr=`${coeffR} × 10^${exp}`
  const isToStandard=Math.random()>0.5
  return {
    question:isToStandard?`Write ${sciStr} in standard form.`:`Write the number 4.5 × 10^${Math.abs(exp)} in scientific notation format — identify the exponent.`,
    display:isToStandard?`${sciStr} → standard`:`scientific notation concept`,
    answer:isToStandard?`${coeffR} × 10^${exp}`:`4.5 × 10^${Math.abs(exp)}`,
    type:'mc',
    choices:isToStandard?
      shuffle([sciStr,`${coeffR*10} × 10^${exp-1}`,`${coeffR} × 10^${exp+1}`,`${coeffR+1} × 10^${exp}`]):
      shuffle([`4.5 × 10^${Math.abs(exp)}`,`45 × 10^${Math.abs(exp)}`,`0.45 × 10^${Math.abs(exp)+1}`,`4.5 × 10^${Math.abs(exp)+1}`]),
    hint1:isToStandard?`Exponent ${exp}: move decimal ${Math.abs(exp)} places ${exp>0?'right':'left'}.`:'The coefficient must be ≥1 and <10.',
    hint2:'In scientific notation: a × 10^n where 1 ≤ a < 10.',
    errorNote:'The coefficient must always be between 1 and 10 (inclusive of 1, exclusive of 10).',
    steps:[
      {explain:isToStandard?`Move decimal ${Math.abs(exp)} places ${exp>0?'right':'left'}.`:'Place decimal after the first non-zero digit.',math:sciStr},
      {explain:'Result:',math:isToStandard?sciStr:sciStr},
    ],
  }
}

function sqrtcbrt8(tier) {
  const perfectSq=[1,4,9,16,25,36,49,64,81,100,121,144]
  const perfectCb=[1,8,27,64,125]
  const isSqrt=tier<=2||Math.random()>0.5
  if (isSqrt) {
    const sq=pick(perfectSq), ans=Math.sqrt(sq)
    return {
      question:`What is √${sq}?`, display:`√${sq} = ?`,
      answer:ans, type:tier>=3?'fill':'mc',
      choices:makeChoices(ans,[ans+1,ans*2,sq/2]),
      hint1:`Think: what number × itself = ${sq}?`,
      hint2:`${ans} × ${ans} = ${sq}`,
      errorNote:`√${sq} means the number that squared gives ${sq}. Don't divide by 2.`,
      steps:[{explain:`Find the number whose square is ${sq}.`,math:`${ans}² = ${sq}  →  √${sq} = ${ans}`}],
    }
  }
  const cb=pick(perfectCb), ans=Math.round(Math.cbrt(cb))
  return {
    question:`What is ∛${cb}?`, display:`∛${cb} = ?`,
    answer:ans, type:'mc',
    choices:makeChoices(ans,[ans+1,ans*2,cb/3]),
    hint1:`Think: what number × itself × itself = ${cb}?`,
    hint2:`${ans} × ${ans} × ${ans} = ${cb}`,
    errorNote:'Cube root: find the number that cubed gives the original.',
    steps:[{explain:`Find the number that cubed gives ${cb}.`,math:`${ans}³ = ${cb}  →  ∛${cb} = ${ans}`}],
  }
}

function slope8(tier) {
  const m=pick([-3,-2,-1,1,2,3,4]), b=rand(-5,5)
  const x1=rand(-3,0), y1=m*x1+b, x2=rand(1,4), y2=m*x2+b
  if (tier<=2) {
    return {
      question:`Find the slope of the line through (${x1}, ${y1}) and (${x2}, ${y2}).`,
      display:`Points: (${x1}, ${y1}) and (${x2}, ${y2})`,
      answer:m, type:'mc',
      choices:makeChoices(m,[-m,m+1,1/m]),
      hint1:'Slope = rise / run = (y₂ − y₁) / (x₂ − x₁)',
      hint2:`= (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2-y1} / ${x2-x1}`,
      errorNote:'y goes in the numerator, x in the denominator. Don\'t flip them!',
      steps:[
        {explain:'Apply the slope formula.',math:`m = (y₂ − y₁) / (x₂ − x₁)`},
        {explain:'Substitute.',math:`m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${y2-y1}/${x2-x1} = ${m}`},
      ],
    }
  }
  return {
    question:`A line has slope ${m} and y-intercept ${b}. Write its equation.`,
    display:`m = ${m}, b = ${b}`,
    answer:`y = ${m}x + ${b}`, type:'mc',
    choices:shuffle([`y = ${m}x + ${b}`,`y = ${b}x + ${m}`,`y = ${m}x − ${Math.abs(b)}`,`y = ${-m}x + ${b}`]),
    hint1:'Slope-intercept form: y = mx + b. Substitute m and b.',
    hint2:`y = (${m})x + (${b})`,
    errorNote:'m is the slope (coefficient of x), b is the y-intercept (constant).',
    steps:[
      {explain:'Start with slope-intercept form.',math:'y = mx + b'},
      {explain:'Substitute values.',math:`y = ${m}x + ${b}`},
    ],
  }
}

function lineq8(tier) {
  const x=rand(1,tier<=2?8:15), a=rand(2,5), b=rand(1,10), c=rand(1,8)
  const r=a*x+b+c
  return {
    question:`Solve for x:  ${a}x + ${b} + ${c} = ${r}`, display:`${a}x + ${b} + ${c} = ${r}`,
    answer:x, type:tier>=2?'fill':'mc',
    choices:makeChoices(x,[x+1,r/a,b+c]),
    hint1:'Combine like terms on each side first, then isolate x.',
    hint2:`${a}x + ${b+c} = ${r}  →  ${a}x = ${r-b-c}`,
    errorNote:'Combine constants on the same side before moving them.',
    steps:[
      {explain:'Combine like terms on the left.',math:`${a}x + ${b+c} = ${r}`},
      {explain:`Subtract ${b+c} from both sides.`,math:`${a}x = ${r-b-c}`},
      {explain:`Divide by ${a}.`,math:`x = ${r-b-c} / ${a} = ${x}`},
      {explain:'Check.',math:`${a}(${x}) + ${b} + ${c} = ${r} ✓`},
    ],
  }
}

function systems8(tier) {
  const x=rand(1,5), y=rand(1,5)
  const a=rand(1,3), b=rand(1,3), c=rand(1,3), d=rand(1,3)
  const r1=a*x+b*y, r2=c*x+d*y
  return {
    question:`Solve the system:\n${a}x + ${b}y = ${r1}\n${c}x + ${d}y = ${r2}`,
    display:`${a}x + ${b}y = ${r1}  and  ${c}x + ${d}y = ${r2}`,
    answer:`x=${x}, y=${y}`, type:'mc',
    choices:shuffle([`x=${x}, y=${y}`,`x=${y}, y=${x}`,`x=${x+1}, y=${y}`,`x=${x}, y=${y+1}`]),
    hint1:'Substitution: solve one equation for one variable, plug into the other.',
    hint2:`Try x=${x}, y=${y} in both equations.`,
    errorNote:'After finding one variable, substitute back to find the second.',
    steps:[
      {explain:'Check the solution in Equation 1.',math:`${a}(${x}) + ${b}(${y}) = ${r1} ✓`},
      {explain:'Check in Equation 2.',math:`${c}(${x}) + ${d}(${y}) = ${r2} ✓`},
      {explain:'Solution:',math:`x = ${x}, y = ${y}`},
    ],
  }
}

function func8(tier) {
  const variants=[
    {q:'Is {(1,2),(2,3),(3,4)} a function?',ans:'Yes',choices:['Yes','No'],why:'Each input maps to exactly one output — no repeated x-values.'},
    {q:'Is {(1,2),(2,3),(1,5)} a function?',ans:'No',choices:['Yes','No'],why:'Input 1 maps to both 2 and 5 — violates the definition.'},
    {q:'For f(x) = 2x + 3, what is f(4)?',ans:11,choices:[11,14,8,7],why:'f(4) = 2(4) + 3 = 8 + 3 = 11.'},
    {q:'For f(x) = x² − 1, what is f(3)?',ans:8,choices:[8,10,4,6],why:'f(3) = 9 − 1 = 8.'},
  ]
  const v=pick(tier===1?variants.slice(0,2):variants)
  return {
    question:v.q, display:v.q, answer:v.ans, type:'mc',
    choices:v.choices,
    hint1:'Function rule: every input (x) has exactly ONE output (y).',
    hint2:v.why,
    errorNote:'Repeated x with different y = NOT a function.',
    steps:[
      {explain:'Check: any x-value repeated with a different y?',math:''},
      {explain:v.why,math:''},
      {explain:'Answer:',math:`${v.ans}`},
    ],
  }
}

function pyth8(tier) {
  const triples=[[3,4,5],[5,12,13],[8,15,17],[6,8,10]]
  const [a,b,c]=pick(triples)
  const findC=Math.random()>0.5
  return {
    question:findC?`Right triangle: legs = ${a} and ${b}. Find the hypotenuse.`:`Right triangle: hypotenuse = ${c}, one leg = ${a}. Find the other leg.`,
    display:findC?`a=${a}, b=${b} → c=?`:`c=${c}, a=${a} → b=?`,
    answer:findC?c:b, type:tier>=2?'fill':'mc',
    choices:makeChoices(findC?c:b,[a+b,(findC?c:b)+1,a*b]),
    hint1:'a² + b² = c² (hypotenuse is always c, the longest side).',
    hint2:findC?`${a}² + ${b}² = c²  →  ${a*a+b*b} = c²`:`${c}² − ${a}² = b²  →  ${c*c-a*a} = b²`,
    errorNote:'The hypotenuse is the side OPPOSITE the right angle — always the longest.',
    steps:findC?[
      {explain:'Write the theorem.',math:'a² + b² = c²'},
      {explain:'Substitute.',math:`${a}² + ${b}² = c²`},
      {explain:'Add.',math:`${a*a+b*b} = c²`},
      {explain:'Take the square root.',math:`c = √${a*a+b*b} = ${c}`},
    ]:[
      {explain:'Write the theorem.',math:'a² + b² = c²'},
      {explain:'Substitute and rearrange.',math:`b² = ${c}² − ${a}² = ${c*c-a*a}`},
      {explain:'Take the square root.',math:`b = √${c*c-a*a} = ${b}`},
    ],
  }
}

function scatter8(tier) {
  const assoc=[
    {desc:'Hours studied vs. test scores',type:'positive',q:'As hours studied increase, test scores tend to:'},
    {desc:'Temperature vs. hot chocolate sales',type:'negative',q:'As temperature rises, hot chocolate sales tend to:'},
    {desc:'Shoe size vs. math test scores',type:'none',q:'The association between shoe size and test scores is:'},
  ]
  const a=pick(assoc)
  const answer=a.type==='positive'?'increase':a.type==='negative'?'decrease':'no association'
  return {
    question:a.q, display:`Context: ${a.desc}`, answer, type:'mc',
    choices:['increase','decrease','no association','stay the same'],
    hint1:'Positive: both go up. Negative: one up, one down. None: no pattern.',
    hint2:`Think about the real-world relationship: ${a.desc}`,
    errorNote:'Correlation ≠ causation. Two things can be associated without one causing the other.',
    steps:[
      {explain:'Identify the variables.',math:a.desc},
      {explain:'Determine the direction.',math:a.type==='none'?'No clear pattern':`${a.type} association`},
      {explain:'Answer:',math:answer},
    ],
  }
}

function irrational8(tier) {
  const examples=[
    {n:'√2',rational:false,why:'Decimal never repeats or terminates.'},
    {n:'0.333…',rational:true,why:'Repeating decimal = 1/3 — a fraction.'},
    {n:'π',rational:false,why:'Never repeats or terminates.'},
    {n:'√9',rational:true,why:'√9 = 3, a whole number.'},
    {n:'0.75',rational:true,why:'Terminates — equals 3/4.'},
    {n:'√5',rational:false,why:'5 is not a perfect square.'},
  ]
  const e=pick(examples)
  return {
    question:`Is ${e.n} rational or irrational?`, display:e.n,
    answer:e.rational?'Rational':'Irrational', type:'mc',
    choices:['Rational','Irrational'],
    hint1:'Rational = can be written as a fraction. Irrational = decimal never repeats or ends.',
    hint2:e.why,
    errorNote:'√(perfect square) is rational. √(non-perfect square) is irrational.',
    steps:[
      {explain:`Evaluate or analyze ${e.n}.`,math:e.n},
      {explain:e.why,math:''},
      {explain:'Answer:',math:e.rational?'Rational':'Irrational'},
    ],
  }
}

// ── Registry ──────────────────────────────────────────────────────────────────

const GENERATORS = {
  ratio6,percent6,fracs6,negnum6,gcflcm6,expr6,exp6,onestep6,ineq6,area6,stats6,
  prop7,percent7,rational7,linexpr7,twostep7,twostepineq7,wordprob7,circles7,angles7,prob7,
  explaw8,scin8,sqrtcbrt8,slope8,lineq8,systems8,func8,pyth8,scatter8,irrational8,
}

export function generateProblem(topicId, tier) {
  const gen = GENERATORS[topicId]
  if (!gen) return null
  return gen(Math.min(Math.max(tier, 1), 4))
}
