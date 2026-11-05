'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  GraduationCap, Clock, BookOpen, Brain, Play, Pause, RotateCcw,
  Plus, Trash2, Copy, Check, Calculator, Award, Flame, Search
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function EducationEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* GPA & Course Grade Calculators */}
      {(subType === 'gpa' || subType === 'college-gpa' || subType === 'semester-gpa') && (
        <GpaCalculatorTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Weighted Grade & Final Exam Score */}
      {(subType === 'weighted-grade' || subType === 'grade-percentage' || subType === 'final-grade' || subType === 'final-exam-score') && (
        <GradeCalculatorTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Pomodoro Focus Timer */}
      {subType === 'pomodoro' && <PomodoroTimerTool />}

      {/* Flashcards & Study Planner */}
      {(subType === 'flashcards' || subType === 'study-questions' || subType === 'study-planner') && (
        <FlashcardsTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Citation Generator & Essay Stats */}
      {(subType === 'citation-gen' || subType === 'apa-formatter' || subType === 'mla-formatter' || subType === 'essay-word-count') && (
        <CitationTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Typing Speed Test */}
      {(subType === 'typing-test' || subType === 'typing-practice') && <TypingSpeedTestTool />}

      {/* Interactive Periodic Table */}
      {subType === 'periodic-table' && <PeriodicTableTool />}

      {/* Equation Solver */}
      {subType === 'equation-solver' && <EquationSolverTool onCopy={copyToClipboard} copied={copied} />}

      {/* Roman Numeral & Binary Calculator */}
      {(subType === 'roman-numeral' || subType === 'binary-calc') && (
        <MathConversionTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Statistics & Probability (Mean, Median, Std Dev) */}
      {(subType === 'standard-deviation' || subType === 'mean-median-mode' || subType === 'probability' || subType === 'measurement-convert') && (
        <StatisticsTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- GPA Calculator Tool ---------------- */
function GpaCalculatorTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [courses, setCourses] = useState([
    { id: '1', name: 'Computer Science 101', grade: 'A', credits: 4 },
    { id: '2', name: 'Calculus I', grade: 'B+', credits: 4 },
    { id: '3', name: 'Academic Writing & Rhetoric', grade: 'A-', credits: 3 },
    { id: '4', name: 'Physics Mechanics', grade: 'B', credits: 4 }
  ])

  const gradePoints: Record<string, number> = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0
  }

  const addCourse = () => {
    setCourses([...courses, { id: String(Date.now()), name: `Course ${courses.length + 1}`, grade: 'A', credits: 3 }])
  }

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id))
    }
  }

  const updateCourse = (id: string, field: string, val: any) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: val } : c))
  }

  const totalCredits = courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0)
  const totalPoints = courses.reduce((sum, c) => sum + ((Number(c.credits) || 0) * (gradePoints[c.grade] || 0)), 0)
  const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00'

  return (
    <div className="space-y-6">
      <div className="p-6 bg-surface-2 border border-border rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground block mb-1">Cumulative GPA</span>
          <span className="text-4xl font-extrabold font-mono text-primary">{gpa}</span>
          <span className="text-xs text-muted-foreground block mt-1">Total Credits: {totalCredits}</span>
        </div>
        <button
          onClick={addCourse}
          className="px-3.5 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg flex items-center gap-1.5 hover:opacity-90"
        >
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-border text-xs uppercase font-semibold text-muted-foreground">
              <th className="py-2.5">Course Name</th>
              <th className="py-2.5 w-32">Grade</th>
              <th className="py-2.5 w-28">Credits</th>
              <th className="py-2.5 w-24">Points</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-b border-border/50">
                <td className="py-2">
                  <input
                    type="text"
                    value={course.name}
                    onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                    className="w-full bg-surface-2 border border-border rounded px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  />
                </td>
                <td className="py-2">
                  <select
                    value={course.grade}
                    onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                    className="w-full bg-surface-2 border border-border rounded px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  >
                    {Object.keys(gradePoints).map((g) => (
                      <option key={g} value={g}>{g} ({gradePoints[g].toFixed(1)})</option>
                    ))}
                  </select>
                </td>
                <td className="py-2">
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={course.credits}
                    onChange={(e) => updateCourse(course.id, 'credits', Number(e.target.value))}
                    className="w-full bg-surface-2 border border-border rounded px-2.5 py-1.5 text-xs text-foreground font-mono focus:outline-none"
                  />
                </td>
                <td className="py-2 font-mono text-xs text-muted-foreground">
                  {((gradePoints[course.grade] || 0) * (course.credits || 0)).toFixed(1)}
                </td>
                <td className="py-2 text-center">
                  <button onClick={() => removeCourse(course.id)} className="text-muted-foreground hover:text-red-500 p-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------------- Weighted Grade & Final Exam Calculator ---------------- */
function GradeCalculatorTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [currentGrade, setCurrentGrade] = useState(84)
  const [desiredGrade, setDesiredGrade] = useState(90)
  const [finalWeight, setFinalWeight] = useState(25)

  // Formula: Required Exam Score = (Desired - (Current * (1 - Weight))) / Weight
  const w = finalWeight / 100
  const requiredExamScore = w > 0 ? (desiredGrade - (currentGrade * (1 - w))) / w : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Current Class Grade (%)</label>
          <input
            type="number"
            value={currentGrade}
            onChange={(e) => setCurrentGrade(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Target Desired Grade (%)</label>
          <input
            type="number"
            value={desiredGrade}
            onChange={(e) => setDesiredGrade(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Final Exam Weight (%)</label>
          <input
            type="number"
            value={finalWeight}
            onChange={(e) => setFinalWeight(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="p-8 bg-surface-2 border border-border rounded-xl text-center space-y-2">
        <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground block">Required Final Exam Score</span>
        <div className={`text-4xl font-extrabold font-mono ${requiredExamScore > 100 ? 'text-red-500' : requiredExamScore <= 70 ? 'text-emerald-500' : 'text-primary'}`}>
          {requiredExamScore.toFixed(1)}%
        </div>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto">
          {requiredExamScore > 100
            ? 'You will need extra credit to reach this target grade.'
            : requiredExamScore <= 60
            ? 'You only need a basic passing score to achieve your desired grade.'
            : 'Achievable score with targeted preparation and review.'}
        </p>
      </div>
    </div>
  )
}

/* ---------------- Pomodoro Focus Study Timer ---------------- */
function PomodoroTimerTool() {
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work')
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    let timer: any = null
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      if (mode === 'work') {
        setSessions((s) => s + 1)
        setMode('shortBreak')
        setTimeLeft(5 * 60)
      } else {
        setMode('work')
        setTimeLeft(25 * 60)
      }
    }
    return () => clearInterval(timer)
  }, [isRunning, timeLeft, mode])

  const selectMode = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(newMode === 'work' ? 25 * 60 : newMode === 'shortBreak' ? 5 * 60 : 15 * 60)
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <div className="p-8 bg-surface-2 border border-border rounded-xl flex flex-col items-center justify-center space-y-6">
      <div className="flex gap-2">
        <button
          onClick={() => selectMode('work')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${mode === 'work' ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(167,244,50,0.2)]' : 'bg-surface-3 text-muted-foreground hover:text-foreground'}`}
        >
          Focus (25m)
        </button>
        <button
          onClick={() => selectMode('shortBreak')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${mode === 'shortBreak' ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(167,244,50,0.2)]' : 'bg-surface-3 text-muted-foreground hover:text-foreground'}`}
        >
          Short Break (5m)
        </button>
        <button
          onClick={() => selectMode('longBreak')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${mode === 'longBreak' ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(167,244,50,0.2)]' : 'bg-surface-3 text-muted-foreground hover:text-foreground'}`}
        >
          Long Break (15m)
        </button>
      </div>

      <div className="text-7xl font-mono font-extrabold text-foreground tracking-tight">
        {formattedTime}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#b8ff3e] hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200 shadow-xs"
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {isRunning ? 'Pause' : 'Start Focus'}
        </button>
        <button
          onClick={() => selectMode(mode)}
          className="p-2.5 bg-surface-3 text-muted-foreground hover:text-foreground rounded-xl"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Flame className="w-4 h-4 text-amber-500" />
        <span>Completed Focus Sessions: <strong className="text-foreground">{sessions}</strong></span>
      </div>
    </div>
  )
}

/* ---------------- Flashcards Tool ---------------- */
function FlashcardsTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [cards, setCards] = useState([
    { front: 'What is Mitochondria?', back: 'The powerhouse of the cell, generating most of the chemical energy needed to power biochemical reactions (ATP).' },
    { front: 'What is Newton\'s Third Law?', back: 'For every action in nature, there is an equal and opposite reaction.' },
    { front: 'What does HTTP stand for?', back: 'Hypertext Transfer Protocol, the foundation of data communication for the World Wide Web.' }
  ])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const card = cards[currentIdx]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>Card {currentIdx + 1} of {cards.length}</span>
        <span>Click card to reveal answer</span>
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="w-full h-56 p-8 bg-surface-2 hover:bg-surface-3/50 border border-border rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all shadow-md select-none text-center"
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-primary mb-2">
          {flipped ? 'ANSWER' : 'QUESTION / PROMPT'}
        </span>
        <p className="text-lg font-medium text-foreground max-w-md">
          {flipped ? card.back : card.front}
        </p>
      </div>

      <div className="flex justify-between items-center">
        <button
          disabled={currentIdx === 0}
          onClick={() => { setCurrentIdx(currentIdx - 1); setFlipped(false) }}
          className="px-4 py-2 bg-surface-2 border border-border rounded-lg text-xs font-semibold disabled:opacity-30"
        >
          Previous
        </button>
        <button
          onClick={() => setFlipped(!flipped)}
          className="px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded-lg text-xs font-semibold"
        >
          {flipped ? 'Show Front' : 'Flip Card'}
        </button>
        <button
          disabled={currentIdx === cards.length - 1}
          onClick={() => { setCurrentIdx(currentIdx + 1); setFlipped(false) }}
          className="px-4 py-2 bg-surface-2 border border-border rounded-lg text-xs font-semibold disabled:opacity-30"
        >
          Next
        </button>
      </div>
    </div>
  )
}

/* ---------------- Citation Generator (APA 7th, MLA 9th) ---------------- */
function CitationTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [authorLast, setAuthorLast] = useState('Smith')
  const [authorFirst, setAuthorFirst] = useState('John')
  const [title, setTitle] = useState('The Principles of Modern Computing')
  const [publisher, setPublisher] = useState('Academic Press')
  const [year, setYear] = useState('2024')
  const [style, setStyle] = useState<'APA' | 'MLA'>('APA')

  const apaCitation = `${authorLast}, ${authorFirst.charAt(0)}. (${year}). ${title}. ${publisher}.`
  const mlaCitation = `${authorLast}, ${authorFirst}. ${title}. ${publisher}, ${year}.`
  const activeCitation = style === 'APA' ? apaCitation : mlaCitation

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setStyle('APA')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${style === 'APA' ? 'bg-primary text-primary-foreground' : 'bg-surface-2 text-muted-foreground'}`}
        >
          APA 7th Edition
        </button>
        <button
          onClick={() => setStyle('MLA')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${style === 'MLA' ? 'bg-primary text-primary-foreground' : 'bg-surface-2 text-muted-foreground'}`}
        >
          MLA 9th Edition
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Author Last Name</label>
          <input type="text" value={authorLast} onChange={(e) => setAuthorLast(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Author First Name</label>
          <input type="text" value={authorFirst} onChange={(e) => setAuthorFirst(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium mb-1">Book or Article Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Publisher</label>
          <input type="text" value={publisher} onChange={(e) => setPublisher(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Year of Publication</label>
          <input type="text" value={year} onChange={(e) => setYear(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold uppercase text-muted-foreground">Formatted {style} Citation</span>
          <button onClick={() => onCopy(activeCitation)} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Citation
          </button>
        </div>
        <div className="p-3 bg-surface-1 border border-border rounded-lg text-sm italic text-foreground">
          {activeCitation}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Interactive Typing Speed Test ---------------- */
function TypingSpeedTestTool() {
  const passage = "The quick brown fox jumps over the lazy dog. Programming is the art of telling another human being what one wants the computer to do."
  const [input, setInput] = useState('')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)

  const handleInput = (val: string) => {
    if (!startTime) setStartTime(Date.now())
    setInput(val)

    const elapsedMinutes = (Date.now() - (startTime || Date.now())) / 60000
    const wordsTyped = val.trim().split(/\s+/).length
    if (elapsedMinutes > 0) {
      setWpm(Math.round(wordsTyped / elapsedMinutes))
    }

    // Accuracy
    let errors = 0
    for (let i = 0; i < val.length; i++) {
      if (val[i] !== passage[i]) errors++
    }
    const acc = val.length > 0 ? Math.max(0, Math.round(((val.length - errors) / val.length) * 100)) : 100
    setAccuracy(acc)
  }

  const reset = () => {
    setInput('')
    setStartTime(null)
    setWpm(0)
    setAccuracy(100)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Words Per Minute (WPM)</span>
          <span className="text-3xl font-extrabold font-mono text-primary">{wpm}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Accuracy</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">{accuracy}%</span>
        </div>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl font-mono text-sm leading-relaxed text-muted-foreground select-none">
        {passage}
      </div>

      <textarea
        rows={4}
        value={input}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="Start typing the passage above..."
        className="w-full bg-surface-1 border border-border rounded-xl p-3 font-mono text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <div className="flex justify-end">
        <button onClick={reset} className="px-4 py-2 bg-surface-2 border border-border rounded-lg text-xs font-semibold hover:bg-surface-3">
          Reset Test
        </button>
      </div>
    </div>
  )
}

/* ---------------- Interactive Periodic Table Explorer ---------------- */
function PeriodicTableTool() {
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState<any>(null)

  const elements = [
    { num: 1, sym: 'H', name: 'Hydrogen', mass: '1.008', group: 'Nonmetal' },
    { num: 2, sym: 'He', name: 'Helium', mass: '4.0026', group: 'Noble Gas' },
    { num: 3, sym: 'Li', name: 'Lithium', mass: '6.94', group: 'Alkali Metal' },
    { num: 4, sym: 'Be', name: 'Beryllium', mass: '9.0122', group: 'Alkaline Earth' },
    { num: 5, sym: 'B', name: 'Boron', mass: '10.81', group: 'Metalloid' },
    { num: 6, sym: 'C', name: 'Carbon', mass: '12.011', group: 'Nonmetal' },
    { num: 7, sym: 'N', name: 'Nitrogen', mass: '14.007', group: 'Nonmetal' },
    { num: 8, sym: 'O', name: 'Oxygen', mass: '15.999', group: 'Nonmetal' },
    { num: 9, sym: 'F', name: 'Fluorine', mass: '18.998', group: 'Halogen' },
    { num: 10, sym: 'Ne', name: 'Neon', mass: '20.180', group: 'Noble Gas' },
    { num: 11, sym: 'Na', name: 'Sodium', mass: '22.990', group: 'Alkali Metal' },
    { num: 12, sym: 'Mg', name: 'Magnesium', mass: '24.305', group: 'Alkaline Earth' },
    { num: 13, sym: 'Al', name: 'Aluminum', mass: '26.982', group: 'Post-transition' },
    { num: 14, sym: 'Si', name: 'Silicon', mass: '28.085', group: 'Metalloid' },
    { num: 15, sym: 'P', name: 'Phosphorus', mass: '30.974', group: 'Nonmetal' },
    { num: 16, sym: 'S', name: 'Sulfur', mass: '32.06', group: 'Nonmetal' },
    { num: 17, sym: 'Cl', name: 'Chlorine', mass: '35.45', group: 'Halogen' },
    { num: 18, sym: 'Ar', name: 'Argon', mass: '39.948', group: 'Noble Gas' },
    { num: 26, sym: 'Fe', name: 'Iron', mass: '55.845', group: 'Transition Metal' },
    { num: 29, sym: 'Cu', name: 'Copper', mass: '63.546', group: 'Transition Metal' },
    { num: 79, sym: 'Au', name: 'Gold', mass: '196.97', group: 'Transition Metal' }
  ]

  const filtered = elements.filter(e =>
    e.name.toLowerCase().includes(filter.toLowerCase()) ||
    e.sym.toLowerCase().includes(filter.toLowerCase()) ||
    String(e.num).includes(filter)
  )

  return (
    <div className="space-y-4">
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search element name, symbol, or atomic number..."
            className="w-full bg-surface-2 border border-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2 max-h-72 overflow-y-auto p-1">
        {filtered.map((el) => (
          <div
            key={el.num}
            onClick={() => setSelected(el)}
            className={`p-2.5 rounded-lg border text-center cursor-pointer transition-all hover:scale-105 ${selected?.num === el.num ? 'border-primary bg-primary/20' : 'border-border bg-surface-2'}`}
          >
            <div className="text-[10px] text-muted-foreground">{el.num}</div>
            <div className="font-bold text-lg text-primary">{el.sym}</div>
            <div className="text-[10px] truncate text-foreground">{el.name}</div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="p-4 bg-surface-2 border border-border rounded-xl flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg text-foreground">{selected.name} ({selected.sym})</h3>
            <span className="text-xs text-muted-foreground">{selected.group} | Atomic Mass: {selected.mass} u</span>
          </div>
          <span className="text-2xl font-bold font-mono text-primary">#{selected.num}</span>
        </div>
      )}
    </div>
  )
}

/* ---------------- Equation Solver (Quadratic & Linear) ---------------- */
function EquationSolverTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [a, setA] = useState(1)
  const [b, setB] = useState(-5)
  const [c, setC] = useState(6)

  // ax^2 + bx + c = 0
  const discriminant = b * b - 4 * a * c
  let root1 = ''
  let root2 = ''

  if (a !== 0) {
    if (discriminant > 0) {
      root1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(3)
      root2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(3)
    } else if (discriminant === 0) {
      root1 = (-b / (2 * a)).toFixed(3)
    } else {
      const real = (-b / (2 * a)).toFixed(3)
      const imag = (Math.sqrt(-discriminant) / (2 * a)).toFixed(3)
      root1 = `${real} + ${imag}i`
      root2 = `${real} - ${imag}i`
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center font-mono text-lg font-bold text-primary">
        {a}x² + ({b})x + ({c}) = 0
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Coefficient a</label>
          <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono text-center" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Coefficient b</label>
          <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono text-center" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Constant c</label>
          <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono text-center" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Root x₁</span>
          <span className="text-2xl font-bold font-mono text-primary">{root1 || 'None'}</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Root x₂</span>
          <span className="text-2xl font-bold font-mono text-emerald-500">{root2 || root1 || 'None'}</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Roman Numeral & Binary Calculator ---------------- */
function MathConversionTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [arabic, setArabic] = useState(2026)

  const toRoman = (num: number) => {
    const val = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
    const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']
    let roman = ''
    let n = num
    for (let i = 0; i < val.length; i++) {
      while (n >= val[i]) {
        roman += syms[i]
        n -= val[i]
      }
    }
    return roman
  }

  const roman = toRoman(arabic)

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-medium mb-1">Arabic Number (1 to 3999)</label>
        <input
          type="number"
          min="1"
          max="3999"
          value={arabic}
          onChange={(e) => setArabic(Number(e.target.value))}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="p-8 bg-surface-2 border border-border rounded-xl text-center">
        <span className="text-xs text-muted-foreground block mb-1">Roman Numeral</span>
        <span className="text-4xl font-extrabold font-mono text-primary">{roman}</span>
      </div>
    </div>
  )
}

/* ---------------- Statistics (Mean, Median, Std Dev) ---------------- */
function StatisticsTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [dataStr, setDataStr] = useState('12, 15, 18, 20, 22, 25, 28, 30')

  const nums = dataStr
    .split(/[\s,]+/)
    .map(Number)
    .filter(n => !isNaN(n))

  const n = nums.length
  const sum = nums.reduce((a, b) => a + b, 0)
  const mean = n > 0 ? sum / n : 0

  const sorted = [...nums].sort((a, b) => a - b)
  const median = n > 0 ? (n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)]) : 0

  const variance = n > 1 ? nums.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1) : 0
  const stdDev = Math.sqrt(variance)

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-medium mb-1">Numbers (comma or space separated)</label>
        <textarea
          rows={3}
          value={dataStr}
          onChange={(e) => setDataStr(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 text-sm font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Mean (Average)</span>
          <span className="text-2xl font-bold font-mono text-primary">{mean.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Median</span>
          <span className="text-2xl font-bold font-mono text-emerald-500">{median.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Std Deviation (s)</span>
          <span className="text-2xl font-bold font-mono text-amber-500">{stdDev.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Sample Size (N)</span>
          <span className="text-2xl font-bold font-mono text-foreground">{n}</span>
        </div>
      </div>
    </div>
  )
}

