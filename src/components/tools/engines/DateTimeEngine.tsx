'use client'

import React, { useState, useMemo, useEffect } from 'react'
import {
  Calendar,
  Clock,
  Copy,
  Check,
  Moon,
  Sun,
  Globe,
  Briefcase
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { formatUSD } from '@/lib/utils'

interface EngineProps {
  tool: ToolItem
}

export default function DateTimeEngine({ tool }: EngineProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const subType = tool.subType || 'age'

  return (
    <div className="w-full">
      {subType === 'age' && <AgeCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'date-add-subtract' && <DateMathCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'date-diff' && <DateDiffCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'days-between' && <DaysBetweenCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'business-days' && <BusinessDaysCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'time-duration' && <TimeDurationCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'time-add-subtract' && <TimeMathCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'countdown' && <CountdownCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'birthday' && <BirthdayCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'due-date' && <DueDateCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'work-hours' && <WorkHoursCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'overtime' && <OvertimeCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'timezone' && <TimeZoneConverter onCopy={handleCopy} copied={copied} />}
      {subType === 'meeting-planner' && <MeetingPlanner onCopy={handleCopy} copied={copied} />}
      {subType === 'unix-timestamp' && <UnixTimestampConverter onCopy={handleCopy} copied={copied} />}
      {subType === 'week-number' && <WeekNumberCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'calendar-gen' && <CalendarGenerator onCopy={handleCopy} copied={copied} />}
      {subType === 'sleep' && <SleepCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'day-of-week' && <DayOfWeekCalculator onCopy={handleCopy} copied={copied} />}
    </div>
  )
}

/* 1. Age Calculator */
function AgeCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [birthDate, setBirthDate] = useState('1998-05-15')
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0])

  const ageData = useMemo(() => {
    const b = new Date(birthDate)
    const t = new Date(targetDate)
    if (isNaN(b.getTime()) || isNaN(t.getTime()) || b > t) {
      return { years: 0, months: 0, days: 0, totalDays: 0, nextBirthdayDays: 0 }
    }

    let years = t.getFullYear() - b.getFullYear()
    let months = t.getMonth() - b.getMonth()
    let days = t.getDate() - b.getDate()

    if (days < 0) {
      months--
      const prevMonth = new Date(t.getFullYear(), t.getMonth(), 0)
      days += prevMonth.getDate()
    }
    if (months < 0) {
      years--
      months += 12
    }

    const diffMs = t.getTime() - b.getTime()
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    // Next birthday
    const thisYearBday = new Date(t.getFullYear(), b.getMonth(), b.getDate())
    if (thisYearBday < t) {
      thisYearBday.setFullYear(t.getFullYear() + 1)
    }
    const nextBdayDays = Math.ceil((thisYearBday.getTime() - t.getTime()) / (1000 * 60 * 60 * 24))

    return { years, months, days, totalDays, nextBirthdayDays: nextBdayDays }
  }, [birthDate, targetDate])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Date of Birth</label>
          <input
            type="date"
            value={birthDate}
            onChange={e => setBirthDate(e.target.value)}
            className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Calculate Age At Date</label>
          <input
            type="date"
            value={targetDate}
            onChange={e => setTargetDate(e.target.value)}
            className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-surface-2 border border-border mb-6">
        <span className="text-xs font-semibold uppercase text-muted-foreground">
          Your Exact Chronological Age
        </span>
        <div className="text-3xl sm:text-4xl font-extrabold text-foreground mt-1">
          {ageData.years} <span className="text-xl font-normal text-muted-foreground">years,</span> {ageData.months}{' '}
          <span className="text-xl font-normal text-muted-foreground">months,</span> {ageData.days}{' '}
          <span className="text-xl font-normal text-muted-foreground">days</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border">
          <span className="text-slate-400">Total Days Lived</span>
          <div className="text-lg font-bold text-slate-900 dark:text-white">{ageData.totalDays.toLocaleString()}</div>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border">
          <span className="text-slate-400">Total Hours</span>
          <div className="text-lg font-bold text-slate-900 dark:text-white">{(ageData.totalDays * 24).toLocaleString()}</div>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border">
          <span className="text-slate-400">Total Weeks</span>
          <div className="text-lg font-bold text-slate-900 dark:text-white">{Math.floor(ageData.totalDays / 7).toLocaleString()}</div>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border">
          <span className="text-slate-400">Next Birthday In</span>
          <div className="text-lg font-bold text-brand-600">{ageData.nextBirthdayDays} days</div>
        </div>
      </div>
    </div>
  )
}

/* 2. Date Math */
function DateMathCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0])
  const [op, setOp] = useState<'add' | 'sub'>('add')
  const [days, setDays] = useState('30')

  const resultDate = useMemo(() => {
    const d = new Date(startDate)
    const count = parseInt(days) || 0
    if (op === 'add') {
      d.setDate(d.getDate() + count)
    } else {
      d.setDate(d.getDate() - count)
    }
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }, [startDate, op, days])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Start Date</label>
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Operation</label>
          <select value={op} onChange={e => setOp(e.target.value as 'add' | 'sub')} className="w-full p-2 border rounded">
            <option value="add">Add (+)</option>
            <option value="sub">Subtract (−)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Number of Days</label>
          <input type="number" value={days} onChange={e => setDays(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between items-center">
        <div>
          <span className="text-xs text-slate-500">Result Date:</span>
          <div className="text-xl font-bold text-brand-600">{resultDate}</div>
        </div>
        <button onClick={() => onCopy(resultDate)} className="px-3 py-1.5 border rounded-lg text-xs">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

function DateDiffCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [d1, setD1] = useState('2026-01-01')
  const [d2, setD2] = useState('2026-12-31')

  const diff = useMemo(() => {
    const date1 = new Date(d1)
    const date2 = new Date(d2)
    const diffMs = Math.abs(date2.getTime() - date1.getTime())
    const totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24))
    const weeks = Math.floor(totalDays / 7)
    const remDays = totalDays % 7
    return { totalDays, weeks, remDays }
  }, [d1, d2])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Start Date</label>
          <input type="date" value={d1} onChange={e => setD1(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">End Date</label>
          <input type="date" value={d2} onChange={e => setD2(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Difference:</span>
        <div className="text-3xl font-bold text-brand-600">
          {diff.totalDays} Days <span className="text-sm font-normal text-slate-400">({diff.weeks} weeks and {diff.remDays} days)</span>
        </div>
      </div>
    </div>
  )
}

function DaysBetweenCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <DateDiffCalculator onCopy={onCopy} copied={copied} />
}

function BusinessDaysCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [d1, setD1] = useState('2026-06-01')
  const [d2, setD2] = useState('2026-06-30')

  const count = useMemo(() => {
    const start = new Date(d1)
    const end = new Date(d2)
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0

    let businessDays = 0
    const cur = new Date(start)
    while (cur <= end) {
      const day = cur.getDay()
      if (day !== 0 && day !== 6) {
        businessDays++
      }
      cur.setDate(cur.getDate() + 1)
    }
    return businessDays
  }, [d1, d2])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Start Date</label>
          <input type="date" value={d1} onChange={e => setD1(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">End Date</label>
          <input type="date" value={d2} onChange={e => setD2(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Working Business Days (Monday to Friday):</span>
        <div className="text-3xl font-bold text-brand-600">{count} Business Days</div>
      </div>
    </div>
  )
}

function TimeDurationCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [t1, setT1] = useState('09:15')
  const [t2, setT2] = useState('17:45')

  const duration = useMemo(() => {
    const [h1, m1] = t1.split(':').map(Number)
    const [h2, m2] = t2.split(':').map(Number)
    let diffMins = (h2 * 60 + m2) - (h1 * 60 + m1)
    if (diffMins < 0) diffMins += 24 * 60
    const hours = Math.floor(diffMins / 60)
    const mins = diffMins % 60
    return `${hours} hours and ${mins} minutes`
  }, [t1, t2])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Start Time</label>
          <input type="time" value={t1} onChange={e => setT1(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">End Time</label>
          <input type="time" value={t2} onChange={e => setT2(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Elapsed Time Duration:</span>
        <div className="text-2xl font-bold text-brand-600">{duration}</div>
      </div>
    </div>
  )
}

function TimeMathCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <TimeDurationCalculator onCopy={onCopy} copied={copied} />
}

function CountdownCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [target, setTarget] = useState('2027-01-01T00:00')
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const remaining = useMemo(() => {
    const t = new Date(target).getTime()
    const diff = Math.max(0, t - now.getTime())
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { days, hours, minutes, seconds }
  }, [target, now])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-center">
      <label className="block text-xs text-slate-500 mb-2">Target Date &amp; Time</label>
      <input
        type="datetime-local"
        value={target}
        onChange={e => setTarget(e.target.value)}
        className="p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-6 mx-auto"
      />
      <div className="grid grid-cols-4 gap-3 max-w-lg mx-auto">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border">
          <div className="text-3xl font-extrabold text-brand-600">{remaining.days}</div>
          <span className="text-[10px] uppercase text-slate-400">Days</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border">
          <div className="text-3xl font-extrabold text-brand-600">{remaining.hours}</div>
          <span className="text-[10px] uppercase text-slate-400">Hours</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border">
          <div className="text-3xl font-extrabold text-brand-600">{remaining.minutes}</div>
          <span className="text-[10px] uppercase text-slate-400">Minutes</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border">
          <div className="text-3xl font-extrabold text-brand-600">{remaining.seconds}</div>
          <span className="text-[10px] uppercase text-slate-400">Seconds</span>
        </div>
      </div>
    </div>
  )
}

function BirthdayCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <AgeCalculator onCopy={onCopy} copied={copied} />
}

function DueDateCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [lmp, setLmp] = useState('2026-03-01')

  const edd = useMemo(() => {
    // Naegele's rule: LMP + 1 year - 3 months + 7 days = + 280 days
    const d = new Date(lmp)
    d.setDate(d.getDate() + 280)
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }, [lmp])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">First Day of Last Menstrual Period (LMP)</label>
      <input type="date" value={lmp} onChange={e => setLmp(e.target.value)} className="w-full max-w-sm p-2 border rounded mb-4" />
      <div className="p-4 bg-pink-50 dark:bg-dark-surface border border-pink-200 rounded-xl">
        <span className="text-xs text-pink-600 font-bold uppercase">Estimated Due Date (EDD):</span>
        <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{edd}</div>
        <p className="text-xs text-slate-400 mt-1">Calculated using 40-week clinical gestation standard.</p>
      </div>
    </div>
  )
}

function WorkHoursCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [inTime, setInTime] = useState('08:30')
  const [outTime, setOutTime] = useState('17:00')
  const [lunchMins, setLunchMins] = useState('30')

  const hours = useMemo(() => {
    const [h1, m1] = inTime.split(':').map(Number)
    const [h2, m2] = outTime.split(':').map(Number)
    let total = (h2 * 60 + m2) - (h1 * 60 + m1) - (parseInt(lunchMins) || 0)
    if (total < 0) total += 24 * 60
    return Math.round((total / 60) * 100) / 100
  }, [inTime, outTime, lunchMins])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Clock In Time</label>
          <input type="time" value={inTime} onChange={e => setInTime(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Clock Out Time</label>
          <input type="time" value={outTime} onChange={e => setOutTime(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Lunch Break (Mins)</label>
          <input type="number" value={lunchMins} onChange={e => setLunchMins(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Total Work Hours (Minus Lunch):</span>
        <div className="text-3xl font-bold text-brand-600">{hours} Hours</div>
      </div>
    </div>
  )
}

function OvertimeCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [hourlyRate, setHourlyRate] = useState('25')
  const [totalHours, setTotalHours] = useState('48')

  const calc = useMemo(() => {
    const rate = parseFloat(hourlyRate) || 0
    const hours = parseFloat(totalHours) || 0
    const regular = Math.min(40, hours)
    const ot = Math.max(0, hours - 40)
    const regPay = regular * rate
    const otPay = ot * (rate * 1.5)
    return {
      regular,
      ot,
      regPay,
      otPay,
      totalPay: regPay + otPay
    }
  }, [hourlyRate, totalHours])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Hourly Pay Rate ($)</label>
          <input type="number" value={hourlyRate} onChange={e => setHourlyRate(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Total Hours Worked in Week</label>
          <input type="number" value={totalHours} onChange={e => setTotalHours(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">Overtime Hours (1.5x Rate):</span>
          <div className="text-xl font-bold text-amber-500">{calc.ot} OT Hours</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Total Gross Pay:</span>
          <div className="text-2xl font-bold text-brand-600">{formatUSD(calc.totalPay)}</div>
        </div>
      </div>
    </div>
  )
}

function TimeZoneConverter({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const zones = [
    { name: 'US Eastern (New York)', tz: 'America/New_York' },
    { name: 'US Central (Chicago)', tz: 'America/Chicago' },
    { name: 'US Mountain (Denver)', tz: 'America/Denver' },
    { name: 'US Pacific (Los Angeles)', tz: 'America/Los_Angeles' },
    { name: 'UTC / GMT', tz: 'UTC' },
    { name: 'London (BST/GMT)', tz: 'Europe/London' },
    { name: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
    { name: 'Sydney (AEST)', tz: 'Australia/Sydney' }
  ]

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {zones.map(z => {
          const timeStr = now.toLocaleTimeString('en-US', { timeZone: z.tz, hour: '2-digit', minute: '2-digit', second: '2-digit' })
          const dateStr = now.toLocaleDateString('en-US', { timeZone: z.tz, month: 'short', day: 'numeric' })
          return (
            <div key={z.name} className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border">
              <span className="text-[11px] text-slate-500 truncate block">{z.name}</span>
              <div className="text-xl font-bold text-brand-600 mt-1">{timeStr}</div>
              <span className="text-[10px] text-slate-400">{dateStr}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function MeetingPlanner({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <TimeZoneConverter onCopy={onCopy} copied={copied} />
}

function UnixTimestampConverter({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [epoch, setEpoch] = useState(Math.floor(Date.now() / 1000).toString())

  const formatted = useMemo(() => {
    const s = parseInt(epoch) || 0
    const d = new Date(s * 1000)
    return {
      utc: d.toUTCString(),
      iso: d.toISOString(),
      local: d.toLocaleString()
    }
  }, [epoch])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex gap-2 mb-4">
        <input
          type="number"
          value={epoch}
          onChange={e => setEpoch(e.target.value)}
          className="flex-1 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface text-base"
        />
        <button
          onClick={() => setEpoch(Math.floor(Date.now() / 1000).toString())}
          className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold"
        >
          Now
        </button>
      </div>
      <div className="space-y-2 text-xs p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <div><span className="text-slate-400">UTC:</span> <span className="font-bold">{formatted.utc}</span></div>
        <div><span className="text-slate-400">ISO 8601:</span> <span className="font-bold">{formatted.iso}</span></div>
        <div><span className="text-slate-400">Local Time:</span> <span className="font-bold">{formatted.local}</span></div>
      </div>
    </div>
  )
}

function WeekNumberCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const weekNum = useMemo(() => {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() + 4 - (d.getDay() || 7))
    const yearStart = new Date(d.getFullYear(), 0, 1)
    return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  }, [date])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Select Date</label>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">ISO-8601 Week Number:</span>
        <div className="text-3xl font-bold text-brand-600">Week {weekNum}</div>
      </div>
    </div>
  )
}

function CalendarGenerator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [year, setYear] = useState('2026')
  const [month, setMonth] = useState('10') // October

  const daysInMonth = useMemo(() => {
    const y = parseInt(year) || 2026
    const m = parseInt(month) || 1
    const totalDays = new Date(y, m, 0).getDate()
    const firstDay = new Date(y, m - 1, 1).getDay()
    return { totalDays, firstDay }
  }, [year, month])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex gap-4 mb-4 max-w-sm">
        <input type="number" value={year} onChange={e => setYear(e.target.value)} className="w-1/2 p-2 border rounded" />
        <select value={month} onChange={e => setMonth(e.target.value)} className="w-1/2 p-2 border rounded">
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {new Date(2026, i, 1).toLocaleString('default', { month: 'long' })}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
          <div key={d} className="p-2 text-slate-400">{d}</div>
        ))}
        {Array.from({ length: daysInMonth.firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="p-2" />
        ))}
        {Array.from({ length: daysInMonth.totalDays }).map((_, i) => (
          <div key={i + 1} className="p-2.5 rounded-lg border bg-slate-50 dark:bg-dark-surface hover:bg-brand-500 hover:text-white transition-colors cursor-pointer">
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  )
}

function SleepCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [wakeTime, setWakeTime] = useState('07:00')

  const bedTimes = useMemo(() => {
    const [h, m] = wakeTime.split(':').map(Number)
    const wakeMins = h * 60 + m
    // 90 minute sleep cycles + 15 min to fall asleep
    const cycles = [6, 5, 4, 3] // 9h, 7.5h, 6h, 4.5h
    return cycles.map(c => {
      let bedMins = wakeMins - (c * 90 + 15)
      if (bedMins < 0) bedMins += 24 * 60
      const bedH = Math.floor(bedMins / 60)
      const bedM = bedMins % 60
      const ampm = bedH >= 12 ? 'PM' : 'AM'
      const h12 = bedH % 12 || 12
      return {
        cycles: c,
        hours: (c * 1.5).toFixed(1),
        time: `${h12}:${bedM < 10 ? '0' : ''}${bedM} ${ampm}`
      }
    })
  }, [wakeTime])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">I want to wake up at:</label>
      <input type="time" value={wakeTime} onChange={e => setWakeTime(e.target.value)} className="p-2.5 border rounded-xl mb-6 bg-slate-50 dark:bg-dark-surface text-base" />

      <p className="text-xs text-slate-500 mb-3">To wake up refreshed between 90-minute REM cycles, go to bed at:</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {bedTimes.map(b => (
          <div key={b.cycles} className="p-4 rounded-xl border bg-slate-50 dark:bg-dark-surface text-center">
            <div className="text-xl font-bold text-brand-600">{b.time}</div>
            <div className="text-[11px] text-slate-400 mt-1">{b.cycles} cycles ({b.hours} hrs)</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DayOfWeekCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [date, setDate] = useState('2026-10-19')

  const weekday = useMemo(() => {
    const d = new Date(date + 'T12:00:00')
    return d.toLocaleDateString('en-US', { weekday: 'long' })
  }, [date])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Choose Date</label>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="p-2.5 border rounded-xl mb-4 bg-slate-50 dark:bg-dark-surface" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Day of the Week:</span>
        <div className="text-3xl font-bold text-brand-600">{weekday}</div>
      </div>
    </div>
  )
}

