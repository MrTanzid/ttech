'use client'

import React, { useState, useMemo } from 'react'
import {
  Calculator,
  RotateCcw,
  Copy,
  Check,
  DollarSign,
  TrendingUp,
  Percent,
  Activity,
  Heart,
  HelpCircle
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { formatUSD, formatNumber } from '@/lib/utils'
import { useToolUrlState } from '@/lib/hooks/useToolUrlState'

interface EngineProps {
  tool: ToolItem
}

export default function CalculatorEngine({ tool }: EngineProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Determine subType from tool
  const subType = tool.subType || 'percentage'

  return (
    <div className="w-full">
      {/* Dynamic Sub-Calculator Implementation */}
      {subType === 'percentage' && <PercentageCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'average' && <AverageCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'fraction' && <FractionCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'ratio' && <RatioCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'decimal' && <DecimalCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'scientific' && <ScientificCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'standard' && <StandardCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'rounding' && <RoundingCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'square-root' && <SquareRootCalculator onCopy={handleCopy} copied={copied} />}

      {/* Financial Calculators */}
      {subType === 'mortgage' && <MortgageCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'loan' && <LoanCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'auto-loan' && <AutoLoanCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'interest' && <InterestCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'compound-interest' && <CompoundInterestCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'savings' && <SavingsCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'budget' && <BudgetCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'debt-payoff' && <DebtPayoffCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'sales-tax' && <SalesTaxCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'discount' && <DiscountCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'tip' && <TipCalculator onCopy={handleCopy} copied={copied} />}
      {(subType === 'paycheck' || subType === 'us-paycheck') && <PaycheckCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'hourly-salary' && <HourlySalaryCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'inflation' && <InflationCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'retirement' && <RetirementCalculator onCopy={handleCopy} copied={copied} />}
      {(subType === 'money-longevity' || subType === 'how-long-will-my-money-last-calculator') && (
        <MoneyLongevityCalculator onCopy={handleCopy} copied={copied} />
      )}

      {/* Health & Fitness Calculators */}
      {subType === 'bmi' && <BmiCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'calorie' && <CalorieCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'bmr' && <BmrCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'tdee' && <TdeeCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'ideal-weight' && <IdealWeightCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'body-fat' && <BodyFatCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'pace' && <PaceCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'running-time' && <RunningTimeCalculator onCopy={handleCopy} copied={copied} />}
      {subType === 'water-intake' && <WaterIntakeCalculator onCopy={handleCopy} copied={copied} />}

      {![
        'percentage', 'average', 'fraction', 'ratio', 'decimal', 'scientific', 'standard', 'rounding', 'square-root',
        'mortgage', 'loan', 'auto-loan', 'interest', 'compound-interest', 'savings', 'budget', 'debt-payoff',
        'sales-tax', 'discount', 'tip', 'paycheck', 'us-paycheck', 'hourly-salary', 'inflation', 'retirement',
        'money-longevity', 'how-long-will-my-money-last-calculator',
        'bmi', 'calorie', 'bmr', 'tdee', 'ideal-weight', 'body-fat', 'pace', 'running-time', 'water-intake'
      ].includes(subType) && (
        <div className="p-8 bg-surface-1 border border-border rounded-2xl text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            Calculator module &ldquo;{subType}&rdquo; is not available
          </p>
          <p className="text-xs text-muted-foreground">
            Please select another calculator from the directory.
          </p>
        </div>
      )}
    </div>
  )
}

/* =========================================================================
   1. PERCENTAGE CALCULATOR
========================================================================= */
function PercentageCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    mode: 'percentOf',
    val1: '15',
    val2: '80'
  })

  const mode = (values.mode as 'percentOf' | 'isWhatPercent' | 'percentChange') || 'percentOf'
  const val1 = values.val1
  const val2 = values.val2

  const result = useMemo(() => {
    const num1 = parseFloat(val1)
    const num2 = parseFloat(val2)
    if (isNaN(num1) || isNaN(num2)) return { val: '0', explanation: 'Enter valid numbers' }

    if (mode === 'percentOf') {
      const res = (num1 / 100) * num2
      return {
        val: formatNumber(res, 4),
        explanation: `${num1}% of ${num2} = (${num1} / 100) × ${num2} = ${res}`
      }
    } else if (mode === 'isWhatPercent') {
      if (num2 === 0) return { val: 'Error', explanation: 'Division by zero is undefined' }
      const res = (num1 / num2) * 100
      return {
        val: `${formatNumber(res, 2)}%`,
        explanation: `${num1} is (${num1} / ${num2}) × 100 = ${res}% of ${num2}`
      }
    } else {
      if (num1 === 0) return { val: 'Error', explanation: 'Original value cannot be zero' }
      const change = ((num2 - num1) / num1) * 100
      const sign = change > 0 ? '+' : ''
      return {
        val: `${sign}${formatNumber(change, 2)}%`,
        explanation: `Change from ${num1} to ${num2} = ((${num2} - ${num1}) / ${num1}) × 100 = ${change}%`
      }
    }
  }, [mode, val1, val2])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Mode Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setParam('mode', 'percentOf')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            mode === 'percentOf'
              ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
              : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          What is X% of Y?
        </button>
        <button
          onClick={() => setParam('mode', 'isWhatPercent')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            mode === 'isWhatPercent'
              ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
              : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          X is what % of Y?
        </button>
        <button
          onClick={() => setParam('mode', 'percentChange')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            mode === 'percentChange'
              ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
              : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          % Increase / Decrease
        </button>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            {mode === 'percentOf' ? 'Percentage (X %)' : mode === 'isWhatPercent' ? 'Part Value (X)' : 'Original Value (From)'}
          </label>
          <input
            type="number"
            value={val1}
            onChange={e => setParam('val1', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-base focus:outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            {mode === 'percentOf' ? 'Total Amount (Y)' : mode === 'isWhatPercent' ? 'Total Whole (Y)' : 'New Value (To)'}
          </label>
          <input
            type="number"
            value={val2}
            onChange={e => setParam('val2', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-base focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Result Display Box */}
      <div className="p-5 rounded-xl bg-surface-2 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-mono tracking-wider font-semibold text-muted-foreground">
            Calculated Result
          </span>
          <div className="text-3xl font-extrabold text-foreground font-mono mt-1">
            {result.val}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            {result.explanation}
          </p>
        </div>
        <button
          onClick={() => onCopy(result.val)}
          className="px-4 py-2 rounded-lg bg-surface-1 hover:bg-surface-3 border border-border text-foreground text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors active:scale-[0.98]"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Result'}
        </button>
      </div>
    </div>
  )
}

/* =========================================================================
   2. AVERAGE CALCULATOR
========================================================================= */
function AverageCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [input, setInput] = useState('12, 15, 23, 23, 45, 67, 89')

  const stats = useMemo(() => {
    const numbers = input
      .split(/[\s,]+/)
      .map(s => parseFloat(s.trim()))
      .filter(n => !isNaN(n))

    if (numbers.length === 0) {
      return { count: 0, sum: 0, mean: 0, median: 0, mode: 'None', min: 0, max: 0, range: 0 }
    }

    const count = numbers.length
    const sum = numbers.reduce((a, b) => a + b, 0)
    const mean = sum / count

    const sorted = [...numbers].sort((a, b) => a - b)
    const median =
      count % 2 === 0
        ? (sorted[count / 2 - 1] + sorted[count / 2]) / 2
        : sorted[Math.floor(count / 2)]

    // Frequency for mode
    const freq: Record<number, number> = {}
    let maxFreq = 0
    for (const num of numbers) {
      freq[num] = (freq[num] || 0) + 1
      if (freq[num] > maxFreq) maxFreq = freq[num]
    }
    const modes = Object.keys(freq)
      .filter(k => freq[parseFloat(k)] === maxFreq && maxFreq > 1)
      .map(k => parseFloat(k))

    const modeStr = modes.length > 0 ? modes.join(', ') : 'None'
    const min = sorted[0]
    const max = sorted[count - 1]
    const range = max - min

    return {
      count,
      sum: formatNumber(sum, 2),
      mean: formatNumber(mean, 2),
      median: formatNumber(median, 2),
      mode: modeStr,
      min: formatNumber(min, 2),
      max: formatNumber(max, 2),
      range: formatNumber(range, 2)
    }
  }, [input])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-2">
        Enter numbers (separated by commas, spaces, or lines):
      </label>
      <textarea
        rows={3}
        value={input}
        onChange={e => setInput(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:border-brand-500 mb-6"
        placeholder="e.g. 10, 20, 30, 40"
      />

      {/* Grid of Results */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Mean (Average)</span>
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-400 font-mono mt-0.5">
            {stats.mean}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Median</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">
            {stats.median}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Mode</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5 truncate">
            {stats.mode}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Sum</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">
            {stats.sum}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-mono pt-3 border-t border-slate-100 dark:border-slate-800">
        <span>Count: {stats.count} | Min: {stats.min} | Max: {stats.max} | Range: {stats.range}</span>
        <button
          onClick={() => onCopy(`Mean: ${stats.mean}, Median: ${stats.median}, Sum: ${stats.sum}`)}
          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-dark-surface hover:text-brand-500 text-xs font-semibold flex items-center gap-1"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy Summary'}
        </button>
      </div>
    </div>
  )
}

/* =========================================================================
   3. MORTGAGE CALCULATOR (US PITI Standard)
========================================================================= */
function MortgageCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    homePrice: '400000',
    downPayment: '80000',
    interestRate: '6.5',
    loanTermYears: '30',
    annualPropertyTax: '4800',
    annualInsurance: '1400',
    monthlyHoa: '0'
  })

  const homePrice = values.homePrice
  const downPayment = values.downPayment
  const interestRate = values.interestRate
  const loanTermYears = values.loanTermYears
  const annualPropertyTax = values.annualPropertyTax
  const annualInsurance = values.annualInsurance
  const monthlyHoa = values.monthlyHoa

  const calculation = useMemo(() => {
    const price = parseFloat(homePrice) || 0
    const down = parseFloat(downPayment) || 0
    const loanAmount = Math.max(0, price - down)
    const rate = (parseFloat(interestRate) || 0) / 100 / 12
    const months = (parseFloat(loanTermYears) || 30) * 12

    let principalInterest = 0
    if (rate > 0 && months > 0) {
      principalInterest = (loanAmount * (rate * Math.pow(1 + rate, months))) / (Math.pow(1 + rate, months) - 1)
    } else if (months > 0) {
      principalInterest = loanAmount / months
    }

    const monthlyTax = (parseFloat(annualPropertyTax) || 0) / 12
    const monthlyIns = (parseFloat(annualInsurance) || 0) / 12
    const hoa = parseFloat(monthlyHoa) || 0

    const totalMonthly = principalInterest + monthlyTax + monthlyIns + hoa
    const totalPaid = principalInterest * months
    const totalInterest = Math.max(0, totalPaid - loanAmount)

    return {
      loanAmount,
      principalInterest,
      monthlyTax,
      monthlyIns,
      totalMonthly,
      totalInterest,
      totalPaid: totalPaid + monthlyTax * months + monthlyIns * months + hoa * months
    }
  }, [homePrice, downPayment, interestRate, loanTermYears, annualPropertyTax, annualInsurance, monthlyHoa])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
                Home Purchase Price ($)
              </label>
              <input
                type="number"
                value={homePrice}
                onChange={e => setParam('homePrice', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
                Down Payment ($)
              </label>
              <input
                type="number"
                value={downPayment}
                onChange={e => setParam('downPayment', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
                Interest Rate (% Annual)
              </label>
              <input
                type="number"
                step="0.05"
                value={interestRate}
                onChange={e => setParam('interestRate', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
                Loan Term (Years)
              </label>
              <select
                value={loanTermYears}
                onChange={e => setParam('loanTermYears', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="30">30 Years Fixed</option>
                <option value="20">20 Years Fixed</option>
                <option value="15">15 Years Fixed</option>
                <option value="10">10 Years Fixed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-mono text-slate-500 mb-1">Annual Tax ($)</label>
              <input
                type="number"
                value={annualPropertyTax}
                onChange={e => setParam('annualPropertyTax', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-500 mb-1">Annual Insurance ($)</label>
              <input
                type="number"
                value={annualInsurance}
                onChange={e => setParam('annualInsurance', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-500 mb-1">Monthly HOA ($)</label>
              <input
                type="number"
                value={monthlyHoa}
                onChange={e => setParam('monthlyHoa', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="lg:col-span-5 bg-card text-card-foreground border border-border rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="text-xs uppercase font-mono tracking-wider text-muted-foreground font-semibold mb-1">
              Estimated Monthly Payment
            </div>
            <div className="text-4xl font-extrabold font-mono text-foreground">
              {formatUSD(calculation.totalMonthly)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Per month (PITI + HOA)
            </div>

            <div className="mt-6 space-y-2.5 text-xs font-mono border-t border-border pt-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Principal &amp; Interest:</span>
                <span className="font-semibold text-foreground">{formatUSD(calculation.principalInterest)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Property Tax:</span>
                <span className="font-semibold text-foreground">{formatUSD(calculation.monthlyTax)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Home Insurance:</span>
                <span className="font-semibold text-white">{formatUSD(calculation.monthlyIns)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Loan Amount:</span>
                <span className="font-semibold text-brand-400">{formatUSD(calculation.loanAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Total Interest Paid:</span>
                <span className="font-semibold text-amber-400">{formatUSD(calculation.totalInterest)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onCopy(formatUSD(calculation.totalMonthly))}
            className="w-full mt-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Monthly Payment Copied' : 'Copy Payment Estimate'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   4. COMPOUND INTEREST CALCULATOR
========================================================================= */
function CompoundInterestCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    principal: '10000',
    monthlyContribution: '500',
    interestRate: '8',
    years: '10',
    compoundFreq: '12'
  })

  const principal = values.principal
  const monthlyContribution = values.monthlyContribution
  const interestRate = values.interestRate
  const years = values.years
  const compoundFreq = values.compoundFreq // Monthly

  const result = useMemo(() => {
    const P = parseFloat(principal) || 0
    const PMT = parseFloat(monthlyContribution) || 0
    const r = (parseFloat(interestRate) || 0) / 100
    const t = parseFloat(years) || 1
    const n = parseFloat(compoundFreq) || 12

    // Compound on initial principal
    const futurePrincipal = P * Math.pow(1 + r / n, n * t)

    // Future value of a series of monthly contributions
    // Monthly rate approx
    const monthlyRate = r / 12
    const totalMonths = t * 12
    let futureContributions = 0

    if (monthlyRate > 0) {
      futureContributions = PMT * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate)
    } else {
      futureContributions = PMT * totalMonths
    }

    const totalEndBalance = futurePrincipal + futureContributions
    const totalDeposited = P + PMT * totalMonths
    const totalInterestEarned = Math.max(0, totalEndBalance - totalDeposited)

    return {
      totalEndBalance,
      totalDeposited,
      totalInterestEarned
    }
  }, [principal, monthlyContribution, interestRate, years, compoundFreq])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
            Initial Principal ($)
          </label>
          <input
            type="number"
            value={principal}
            onChange={e => setParam('principal', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
            Monthly Contribution ($)
          </label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={e => setParam('monthlyContribution', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
            Annual Return Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={interestRate}
            onChange={e => setParam('interestRate', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1">
            Investment Time (Years)
          </label>
          <input
            type="number"
            value={years}
            onChange={e => setParam('years', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">Future Value</span>
          <div className="text-3xl font-extrabold text-brand-600 dark:text-brand-400 font-mono mt-1">
            {formatUSD(result.totalEndBalance)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">Total Contributions</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-1">
            {formatUSD(result.totalDeposited)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold">Total Interest Earned</span>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
            +{formatUSD(result.totalInterestEarned)}
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   5. BMI CALCULATOR (US Customary & Metric)
========================================================================= */
function BmiCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    unit: 'us',
    feet: '5',
    inches: '10',
    weightLbs: '160',
    heightCm: '178',
    weightKg: '72'
  })

  const unit = (values.unit as 'us' | 'metric') || 'us'
  const feet = values.feet
  const inches = values.inches
  const weightLbs = values.weightLbs
  const heightCm = values.heightCm
  const weightKg = values.weightKg

  const { bmi, category, color, idealRange } = useMemo(() => {
    let bmiValue = 0

    if (unit === 'us') {
      const totalInches = (parseFloat(feet) || 0) * 12 + (parseFloat(inches) || 0)
      const lbs = parseFloat(weightLbs) || 0
      if (totalInches > 0 && lbs > 0) {
        bmiValue = (703 * lbs) / (totalInches * totalInches)
      }
    } else {
      const m = (parseFloat(heightCm) || 0) / 100
      const kg = parseFloat(weightKg) || 0
      if (m > 0 && kg > 0) {
        bmiValue = kg / (m * m)
      }
    }

    let cat = 'Normal Weight'
    let col = 'text-emerald-500'
    if (bmiValue < 18.5) {
      cat = 'Underweight'
      col = 'text-blue-500'
    } else if (bmiValue < 25) {
      cat = 'Normal Weight'
      col = 'text-emerald-500'
    } else if (bmiValue < 30) {
      cat = 'Overweight'
      col = 'text-amber-500'
    } else {
      cat = 'Obese'
      col = 'text-rose-500'
    }

    return {
      bmi: formatNumber(bmiValue, 1),
      category: cat,
      color: col,
      idealRange: unit === 'us' ? '128 - 173 lbs' : '58 - 78 kg'
    }
  }, [unit, feet, inches, weightLbs, heightCm, weightKg])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setParam('unit', 'us')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold ${
            unit === 'us' ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-dark-surface text-slate-600'
          }`}
        >
          US Customary (ft, in, lbs)
        </button>
        <button
          onClick={() => setParam('unit', 'metric')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold ${
            unit === 'metric' ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-dark-surface text-slate-600'
          }`}
        >
          Metric (cm, kg)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {unit === 'us' ? (
          <>
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Height (Feet and Inches)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={feet}
                  onChange={e => setParam('feet', e.target.value)}
                  placeholder="Feet"
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
                />
                <input
                  type="number"
                  value={inches}
                  onChange={e => setParam('inches', e.target.value)}
                  placeholder="Inches"
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Weight (Pounds)</label>
              <input
                type="number"
                value={weightLbs}
                onChange={e => setParam('weightLbs', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
              />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Height (Centimeters)</label>
              <input
                type="number"
                value={heightCm}
                onChange={e => setParam('heightCm', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 mb-1">Weight (Kilograms)</label>
              <input
                type="number"
                value={weightKg}
                onChange={e => setParam('weightKg', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
              />
            </div>
          </>
        )}
      </div>

      <div className="p-5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono text-slate-500">Your Body Mass Index</span>
          <div className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
            {bmi} <span className={`text-lg font-bold ${color}`}>({category})</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Healthy BMI range: 18.5 to 24.9 ({idealRange})</p>
        </div>
        <button
          onClick={() => onCopy(`${bmi} BMI (${category})`)}
          className="px-3 py-1.5 rounded-lg bg-white dark:bg-dark-card border border-slate-300 dark:border-slate-700 text-xs font-semibold"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

/* =========================================================================
   6. TIP CALCULATOR (With Bill Splitting)
========================================================================= */
function TipCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    bill: '65.00',
    tipPercent: '20',
    guests: '2'
  })

  const bill = values.bill
  const tipPercent = values.tipPercent
  const guests = values.guests

  const calc = useMemo(() => {
    const b = parseFloat(bill) || 0
    const t = parseFloat(tipPercent) || 0
    const g = Math.max(1, parseInt(guests) || 1)

    const tipTotal = (b * t) / 100
    const totalBill = b + tipTotal
    const perPerson = totalBill / g
    const tipPerPerson = tipTotal / g

    return {
      tipTotal,
      totalBill,
      perPerson,
      tipPerPerson
    }
  }, [bill, tipPercent, guests])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs font-mono text-slate-500 mb-1">Bill Amount ($)</label>
          <input
            type="number"
            step="0.01"
            value={bill}
            onChange={e => setParam('bill', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-slate-500 mb-1">Tip Percentage (%)</label>
          <div className="flex gap-1.5">
            {['15', '18', '20', '25'].map(pct => (
              <button
                key={pct}
                onClick={() => setParam('tipPercent', pct)}
                className={`flex-1 py-2 text-xs font-mono rounded-lg border ${
                  tipPercent === pct
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-slate-50 dark:bg-dark-surface border-slate-200 dark:border-slate-800'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-mono text-slate-500 mb-1">Number of People</label>
          <input
            type="number"
            min="1"
            value={guests}
            onChange={e => setParam('guests', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500">Tip Total</span>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">
            {formatUSD(calc.tipTotal)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500">Total with Tip</span>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">
            {formatUSD(calc.totalBill)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500">Tip Per Person</span>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">
            {formatUSD(calc.tipPerPerson)}
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-brand-600 font-semibold">Each Person Pays</span>
          <div className="text-2xl font-extrabold font-mono text-brand-600 dark:text-brand-400 mt-0.5">
            {formatUSD(calc.perPerson)}
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   GENERIC MATHEMATICAL & FINANCIAL IMPLEMENTATIONS
========================================================================= */

const calculateFractionGcd = (a: number, b: number): number => (b === 0 ? a : calculateFractionGcd(b, a % b))

function FractionCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [n1, setN1] = useState('3')
  const [d1, setD1] = useState('4')
  const [op, setOp] = useState('+')
  const [n2, setN2] = useState('2')
  const [d2, setD2] = useState('5')

  const result = useMemo(() => {
    const top1 = parseInt(n1) || 0
    const bot1 = parseInt(d1) || 1
    const top2 = parseInt(n2) || 0
    const bot2 = parseInt(d2) || 1

    let resTop = 0
    let resBot = bot1 * bot2

    if (op === '+') resTop = top1 * bot2 + top2 * bot1
    if (op === '-') resTop = top1 * bot2 - top2 * bot1
    if (op === '*') {
      resTop = top1 * top2
      resBot = bot1 * bot2
    }
    if (op === '/') {
      resTop = top1 * bot2
      resBot = bot1 * top2
    }

    if (resBot === 0) return { str: 'Undefined', decimal: '0' }

    const div = Math.abs(calculateFractionGcd(resTop, resBot))
    const simpTop = resTop / div
    const simpBot = resBot / div

    return {
      str: `${simpTop}/${simpBot}`,
      decimal: formatNumber(simpTop / simpBot, 4)
    }
  }, [n1, d1, op, n2, d2])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-center gap-4 text-center my-4 font-mono">
        <div className="w-20">
          <input
            type="number"
            value={n1}
            onChange={e => setN1(e.target.value)}
            className="w-full text-center border p-2 rounded mb-1"
          />
          <div className="border-t border-slate-400" />
          <input
            type="number"
            value={d1}
            onChange={e => setD1(e.target.value)}
            className="w-full text-center border p-2 rounded mt-1"
          />
        </div>

        <select value={op} onChange={e => setOp(e.target.value)} className="p-2 border rounded font-bold text-lg">
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">&times;</option>
          <option value="/">÷</option>
        </select>

        <div className="w-20">
          <input
            type="number"
            value={n2}
            onChange={e => setN2(e.target.value)}
            className="w-full text-center border p-2 rounded mb-1"
          />
          <div className="border-t border-slate-400" />
          <input
            type="number"
            value={d2}
            onChange={e => setD2(e.target.value)}
            className="w-full text-center border p-2 rounded mt-1"
          />
        </div>

        <span className="text-2xl font-bold">=</span>

        <div className="p-4 bg-brand-50 dark:bg-dark-surface rounded-xl border border-brand-200 dark:border-brand-900">
          <div className="text-2xl font-bold text-brand-600 dark:text-brand-400">{result.str}</div>
          <div className="text-xs text-slate-500">Decimal: {result.decimal}</div>
        </div>
      </div>
    </div>
  )
}

function RatioCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    a: '16',
    b: '9',
    c: '1920'
  })

  const a = values.a
  const b = values.b
  const c = values.c

  const d = useMemo(() => {
    const valA = parseFloat(a) || 1
    const valB = parseFloat(b) || 1
    const valC = parseFloat(c) || 1
    const valD = (valB * valC) / valA
    return formatNumber(valD, 2)
  }, [a, b, c])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <p className="text-xs text-slate-500 mb-4 font-mono">Solve proportion: A : B = C : D</p>
      <div className="flex flex-wrap items-center gap-3 font-mono">
        <input
          type="number"
          value={a}
          onChange={e => setParam('a', e.target.value)}
          aria-label="Ratio value A"
          className="w-24 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface"
        />
        <span>:</span>
        <input
          type="number"
          value={b}
          onChange={e => setParam('b', e.target.value)}
          aria-label="Ratio value B"
          className="w-24 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface"
        />
        <span className="font-bold">=</span>
        <input
          type="number"
          value={c}
          onChange={e => setParam('c', e.target.value)}
          aria-label="Ratio value C"
          className="w-24 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface"
        />
        <span>:</span>
        <div className="w-28 p-2.5 border rounded-xl bg-brand-50 dark:bg-dark-surface text-brand-600 font-bold">
          {d}
        </div>
      </div>
    </div>
  )
}

function DecimalCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [num1, setNum1] = useState('12.345')
  const [num2, setNum2] = useState('6.78')
  const [op, setOp] = useState('+')

  const res = useMemo(() => {
    const a = parseFloat(num1) || 0
    const b = parseFloat(num2) || 0
    if (op === '+') return a + b
    if (op === '-') return a - b
    if (op === '*') return a * b
    if (op === '/') return b !== 0 ? a / b : 'Error'
    return 0
  }, [num1, num2, op])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="number"
          value={num1}
          onChange={e => setNum1(e.target.value)}
          className="p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
        />
        <select value={op} onChange={e => setOp(e.target.value)} className="p-2 border rounded-xl font-bold">
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">&times;</option>
          <option value="/">÷</option>
        </select>
        <input
          type="number"
          value={num2}
          onChange={e => setNum2(e.target.value)}
          className="p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
        />
        <span>=</span>
        <div className="p-2.5 bg-brand-50 dark:bg-dark-surface rounded-xl font-bold text-brand-600 text-lg">
          {res.toString()}
        </div>
      </div>
    </div>
  )
}

/** Recursive-descent arithmetic expression evaluator (no Function/eval). */
function evaluateMathExpression(expr: string): number {
  const normalized = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, String(Math.PI))
    .replace(/\be\b/g, String(Math.E))
    .replace(/\s+/g, '')

  if (!normalized || !/^[0-9+\-*/().E]+$/i.test(normalized)) {
    throw new Error('Invalid characters in expression')
  }

  let pos = 0

  const parseExpression = (): number => {
    let val = parseTerm()
    while (pos < normalized.length && (normalized[pos] === '+' || normalized[pos] === '-')) {
      const op = normalized[pos++]
      const rhs = parseTerm()
      val = op === '+' ? val + rhs : val - rhs
    }
    return val
  }

  const parseTerm = (): number => {
    let val = parseFactor()
    while (pos < normalized.length && (normalized[pos] === '*' || normalized[pos] === '/')) {
      const op = normalized[pos++]
      const rhs = parseFactor()
      if (op === '/' && rhs === 0) throw new Error('Division by zero')
      val = op === '*' ? val * rhs : val / rhs
    }
    return val
  }

  const parseFactor = (): number => {
    if (normalized[pos] === '+') {
      pos++
      return parseFactor()
    }
    if (normalized[pos] === '-') {
      pos++
      return -parseFactor()
    }
    if (normalized[pos] === '(') {
      pos++
      const val = parseExpression()
      if (normalized[pos] !== ')') throw new Error('Mismatched parentheses')
      pos++
      return val
    }
    const start = pos
    while (pos < normalized.length && /[0-9.]/.test(normalized[pos])) pos++
    if (pos < normalized.length && (normalized[pos] === 'e' || normalized[pos] === 'E')) {
      pos++
      if (normalized[pos] === '+' || normalized[pos] === '-') pos++
      while (pos < normalized.length && /[0-9]/.test(normalized[pos])) pos++
    }
    if (pos === start) throw new Error('Expected number')
    const num = Number(normalized.slice(start, pos))
    if (!Number.isFinite(num)) throw new Error('Invalid number')
    return num
  }

  const result = parseExpression()
  if (pos !== normalized.length || !Number.isFinite(result)) {
    throw new Error('Unexpected trailing input')
  }
  return result
}

function ScientificCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [display, setDisplay] = useState('0')

  const handleBtn = (val: string) => {
    if (val === 'C') {
      setDisplay('0')
    } else if (val === '⌫') {
      setDisplay(prev => (prev.length <= 1 || prev === 'Error' ? '0' : prev.slice(0, -1)))
    } else if (val === '=') {
      try {
        const evalRes = evaluateMathExpression(display)
        setDisplay(String(Number(evalRes.toPrecision(12))))
      } catch {
        setDisplay('Error')
      }
    } else if (val === 'sin') {
      setDisplay(String(Math.sin(parseFloat(display) || 0)))
    } else if (val === 'cos') {
      setDisplay(String(Math.cos(parseFloat(display) || 0)))
    } else if (val === 'tan') {
      setDisplay(String(Math.tan(parseFloat(display) || 0)))
    } else if (val === 'sqrt') {
      const n = parseFloat(display)
      setDisplay(n < 0 || Number.isNaN(n) ? 'Error' : String(Math.sqrt(n)))
    } else if (val === 'ln') {
      const n = parseFloat(display)
      setDisplay(n <= 0 || Number.isNaN(n) ? 'Error' : String(Math.log(n)))
    } else {
      setDisplay(prev => (prev === '0' || prev === 'Error' ? val : prev + val))
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (/^[0-9.+\-()]$/.test(e.key)) {
      e.preventDefault()
      handleBtn(e.key)
    } else if (e.key === '*') {
      e.preventDefault()
      handleBtn('×')
    } else if (e.key === '/') {
      e.preventDefault()
      handleBtn('÷')
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault()
      handleBtn('=')
    } else if (e.key === 'Backspace') {
      e.preventDefault()
      handleBtn('⌫')
    } else if (e.key === 'Escape') {
      e.preventDefault()
      handleBtn('C')
    }
  }

  const buttons = [
    ['sin', 'cos', 'tan', 'C'],
    ['sqrt', 'ln', '(', ')'],
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
  ]

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Scientific calculator keypad"
      className="max-w-md mx-auto bg-surface-1 border border-border rounded-2xl p-5 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
    >
      <div className="flex items-center justify-between gap-2 bg-surface-3 border border-border p-4 rounded-xl mb-4">
        <div className="text-right flex-1 text-3xl font-bold text-foreground overflow-x-auto tabular-nums">
          {display}
        </div>
        <button
          type="button"
          onClick={() => onCopy(display)}
          aria-label="Copy calculator result"
          className="px-2.5 py-1 rounded-md bg-surface-1 border border-border text-xs text-muted-foreground hover:text-foreground shrink-0"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.flat().map(btn => (
          <button
            key={btn}
            type="button"
            onClick={() => handleBtn(btn)}
            className={`p-3 text-sm font-bold rounded-xl border transition-colors ${
              btn === '='
                ? 'bg-primary text-primary-foreground border-primary hover:bg-[#b8ff3e]'
                : btn === 'C'
                ? 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20'
                : 'border-border bg-surface-2 text-foreground hover:bg-surface-3'
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground text-center font-sans">
        Keyboard ready: focus keypad and type numbers, +, -, *, /, Enter, or Esc.
      </p>
    </div>
  )
}

function StandardCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <ScientificCalculator onCopy={onCopy} copied={copied} />
}

function RoundingCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [val, setVal] = useState('3.14159265')
  const [decimals, setDecimals] = useState('2')

  const rounded = useMemo(() => {
    const num = parseFloat(val) || 0
    const d = parseInt(decimals) || 0
    return num.toFixed(d)
  }, [val, decimals])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Number to round</label>
          <input
            type="number"
            value={val}
            onChange={e => setVal(e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Decimal places</label>
          <input
            type="number"
            min="0"
            max="10"
            value={decimals}
            onChange={e => setDecimals(e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-500">Rounded Result:</span>
          <div className="text-2xl font-bold text-brand-600">{rounded}</div>
        </div>
        <button onClick={() => onCopy(rounded)} className="px-3 py-1.5 border rounded-lg text-xs">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

function SquareRootCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [val, setVal] = useState('144')
  const res = useMemo(() => Math.sqrt(Math.max(0, parseFloat(val) || 0)), [val])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Number</label>
      <input
        type="number"
        value={val}
        onChange={e => setVal(e.target.value)}
        className="w-full max-w-sm p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4"
      />
      <div className="text-xl font-bold">
        √{val} = <span className="text-brand-600">{formatNumber(res, 4)}</span>
      </div>
    </div>
  )
}

function LoanCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    amount: '25000',
    rate: '6.9',
    months: '48'
  })

  const amount = values.amount
  const rate = values.rate
  const months = values.months

  const calc = useMemo(() => {
    const P = parseFloat(amount) || 0
    const r = (parseFloat(rate) || 0) / 100 / 12
    const n = parseInt(months) || 12
    let monthly = 0
    if (r > 0) {
      monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    } else {
      monthly = P / n
    }
    const totalPaid = monthly * n
    return {
      monthly,
      totalPaid,
      totalInterest: totalPaid - P
    }
  }, [amount, rate, months])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Loan Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={e => setParam('amount', e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Interest Rate (%)</label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={e => setParam('rate', e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Term (Months)</label>
          <input
            type="number"
            value={months}
            onChange={e => setParam('months', e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-dark-surface">
        <div>
          <span className="text-xs text-slate-500">Monthly Payment</span>
          <div className="text-2xl font-bold text-brand-600">{formatUSD(calc.monthly)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Total Interest</span>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-200">{formatUSD(calc.totalInterest)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Total Repaid</span>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-200">{formatUSD(calc.totalPaid)}</div>
        </div>
      </div>
    </div>
  )
}

function AutoLoanCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <LoanCalculator onCopy={onCopy} copied={copied} />
}

function InterestCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    p: '5000',
    r: '5',
    t: '3'
  })

  const p = values.p
  const r = values.r
  const t = values.t

  const interest = useMemo(() => {
    const principal = parseFloat(p) || 0
    const rate = parseFloat(r) || 0
    const time = parseFloat(t) || 0
    return (principal * rate * time) / 100
  }, [p, r, t])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Principal ($)</label>
          <input type="number" value={p} onChange={e => setParam('p', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Annual Rate (%)</label>
          <input type="number" value={r} onChange={e => setParam('r', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Time (Years)</label>
          <input type="number" value={t} onChange={e => setParam('t', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Simple Interest:</span>
        <div className="text-2xl font-bold text-brand-600">{formatUSD(interest)}</div>
      </div>
    </div>
  )
}

function SavingsCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    goal: '50000',
    months: '36'
  })

  const goal = values.goal
  const months = values.months

  const needed = useMemo(() => {
    const g = parseFloat(goal) || 0
    const m = Math.max(1, parseInt(months) || 1)
    return g / m
  }, [goal, months])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Target Savings Goal ($)</label>
          <input type="number" value={goal} onChange={e => setParam('goal', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Target Time (Months)</label>
          <input type="number" value={months} onChange={e => setParam('months', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Required Monthly Savings:</span>
        <div className="text-2xl font-bold text-brand-600">{formatUSD(needed)} / month</div>
      </div>
    </div>
  )
}

function BudgetCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [income, setIncome] = useState('4500')
  const num = parseFloat(income) || 0

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-muted-foreground mb-1.5 font-sans">Monthly Take-Home Income ($)</label>
      <input
        type="number"
        value={income}
        onChange={e => setIncome(e.target.value)}
        className="w-full max-w-sm px-3.5 py-2.5 rounded-xl border border-border bg-surface-2 text-foreground font-mono text-sm focus:outline-none focus:border-primary mb-6 transition-all"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-surface-2 border border-border">
          <span className="text-xs font-bold text-lime">50% Needs</span>
          <div className="text-2xl font-bold text-foreground mt-1">{formatUSD(num * 0.5)}</div>
          <p className="text-[10px] text-muted-foreground mt-1">Rent, groceries, utilities, debt minimums</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-2 border border-border">
          <span className="text-xs font-bold text-foreground">30% Wants</span>
          <div className="text-2xl font-bold text-foreground mt-1">{formatUSD(num * 0.3)}</div>
          <p className="text-[10px] text-muted-foreground mt-1">Dining out, entertainment, shopping</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-2 border border-border">
          <span className="text-xs font-bold text-lime">20% Savings</span>
          <div className="text-2xl font-bold text-foreground mt-1">{formatUSD(num * 0.2)}</div>
          <p className="text-[10px] text-muted-foreground mt-1">Emergency fund, 401k, extra debt payments</p>
        </div>
      </div>
    </div>
  )
}

function DebtPayoffCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [balance, setBalance] = useState('8000')
  const [rate, setRate] = useState('19.99')
  const [monthly, setMonthly] = useState('250')

  const calc = useMemo(() => {
    let bal = parseFloat(balance) || 0
    const r = (parseFloat(rate) || 0) / 100 / 12
    const pmt = parseFloat(monthly) || 0
    if (pmt <= bal * r) return { months: 'Never (payment too low)', totalInterest: 0 }

    let count = 0
    let totalInt = 0
    while (bal > 0 && count < 360) {
      const int = bal * r
      totalInt += int
      bal = bal + int - pmt
      count++
    }
    return { months: `${count} months`, totalInterest: totalInt }
  }, [balance, rate, monthly])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Debt Balance ($)</label>
          <input type="number" value={balance} onChange={e => setBalance(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">APR (%)</label>
          <input type="number" value={rate} onChange={e => setRate(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Monthly Payment ($)</label>
          <input type="number" value={monthly} onChange={e => setMonthly(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">Debt Free In:</span>
          <div className="text-2xl font-bold text-brand-600">{calc.months}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Interest Paid:</span>
          <div className="text-xl font-bold">{formatUSD(calc.totalInterest)}</div>
        </div>
      </div>
    </div>
  )
}

function SalesTaxCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    price: '100',
    taxRate: '8.25'
  })

  const price = values.price
  const taxRate = values.taxRate

  const { tax, total } = useMemo(() => {
    const p = parseFloat(price) || 0
    const r = (parseFloat(taxRate) || 0) / 100
    const t = p * r
    return { tax: t, total: p + t }
  }, [price, taxRate])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Item Price ($)</label>
          <input type="number" value={price} onChange={e => setParam('price', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Tax Rate (%)</label>
          <input type="number" step="0.01" value={taxRate} onChange={e => setParam('taxRate', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">Sales Tax:</span>
          <div className="text-xl font-bold">{formatUSD(tax)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Total with Tax:</span>
          <div className="text-2xl font-bold text-brand-600">{formatUSD(total)}</div>
        </div>
      </div>
    </div>
  )
}

function DiscountCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    price: '75.00',
    discountPct: '25'
  })

  const price = values.price
  const discountPct = values.discountPct

  const { savings, finalPrice } = useMemo(() => {
    const p = parseFloat(price) || 0
    const d = (parseFloat(discountPct) || 0) / 100
    const s = p * d
    return { savings: s, finalPrice: p - s }
  }, [price, discountPct])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Original Price ($)</label>
          <input type="number" value={price} onChange={e => setParam('price', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Discount (%)</label>
          <input type="number" value={discountPct} onChange={e => setParam('discountPct', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">You Save:</span>
          <div className="text-xl font-bold text-emerald-600">-{formatUSD(savings)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Final Sale Price:</span>
          <div className="text-2xl font-bold text-brand-600">{formatUSD(finalPrice)}</div>
        </div>
      </div>
    </div>
  )
}

const US_TAX_STATES = [
  { code: 'TX', name: 'Texas (0%)', rate: 0 },
  { code: 'FL', name: 'Florida (0%)', rate: 0 },
  { code: 'WA', name: 'Washington (0%)', rate: 0 },
  { code: 'NV', name: 'Nevada (0%)', rate: 0 },
  { code: 'TN', name: 'Tennessee (0%)', rate: 0 },
  { code: 'WY', name: 'Wyoming (0%)', rate: 0 },
  { code: 'SD', name: 'South Dakota (0%)', rate: 0 },
  { code: 'AK', name: 'Alaska (0%)', rate: 0 },
  { code: 'NH', name: 'New Hampshire (0%)', rate: 0 },
  { code: 'CA', name: 'California (~6.5%)', rate: 6.5 },
  { code: 'NY', name: 'New York (~5.5%)', rate: 5.5 },
  { code: 'IL', name: 'Illinois (4.95%)', rate: 4.95 },
  { code: 'PA', name: 'Pennsylvania (3.07%)', rate: 3.07 },
  { code: 'MA', name: 'Massachusetts (5.0%)', rate: 5.0 },
  { code: 'OH', name: 'Ohio (~2.75%)', rate: 2.75 },
  { code: 'GA', name: 'Georgia (5.49%)', rate: 5.49 },
  { code: 'NC', name: 'North Carolina (4.5%)', rate: 4.5 },
  { code: 'MI', name: 'Michigan (4.05%)', rate: 4.05 },
  { code: 'NJ', name: 'New Jersey (~5.5%)', rate: 5.5 },
  { code: 'VA', name: 'Virginia (~5.75%)', rate: 5.75 },
  { code: 'AZ', name: 'Arizona (2.5%)', rate: 2.5 },
  { code: 'CO', name: 'Colorado (4.4%)', rate: 4.4 },
  { code: 'IN', name: 'Indiana (3.05%)', rate: 3.05 },
  { code: 'CUSTOM', name: 'Custom State Rate (%)', rate: 0 }
]

function calculateFederalTax(taxable: number, status: 'single' | 'married' | 'hoh'): number {
  if (taxable <= 0) return 0
  const brackets =
    status === 'married'
      ? [
          { cap: 23200, rate: 0.1 },
          { cap: 94300, rate: 0.12 },
          { cap: 201050, rate: 0.22 },
          { cap: 383900, rate: 0.24 },
          { cap: 487450, rate: 0.32 },
          { cap: 731200, rate: 0.35 },
          { cap: Infinity, rate: 0.37 }
        ]
      : status === 'hoh'
      ? [
          { cap: 16550, rate: 0.1 },
          { cap: 63100, rate: 0.12 },
          { cap: 100500, rate: 0.22 },
          { cap: 191950, rate: 0.24 },
          { cap: 243700, rate: 0.32 },
          { cap: 609350, rate: 0.35 },
          { cap: Infinity, rate: 0.37 }
        ]
      : [
          { cap: 11600, rate: 0.1 },
          { cap: 47150, rate: 0.12 },
          { cap: 100525, rate: 0.22 },
          { cap: 191950, rate: 0.24 },
          { cap: 243725, rate: 0.32 },
          { cap: 609350, rate: 0.35 },
          { cap: Infinity, rate: 0.37 }
        ]

  let tax = 0
  let prevCap = 0
  for (const b of brackets) {
    if (taxable > prevCap) {
      const taxableInBracket = Math.min(taxable, b.cap) - prevCap
      tax += taxableInBracket * b.rate
      prevCap = b.cap
    } else {
      break
    }
  }
  return tax
}

function PaycheckCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [payType, setPayType] = useState<'salary' | 'hourly'>('salary')
  const [salaryInput, setSalaryInput] = useState('75000')
  const [hourlyInput, setHourlyInput] = useState('35')
  const [hoursPerWeek, setHoursPerWeek] = useState('40')
  const [payFrequency, setPayFrequency] = useState<'biweekly' | 'semimonthly' | 'monthly' | 'weekly' | 'annual'>('biweekly')
  const [filingStatus, setFilingStatus] = useState<'single' | 'married' | 'hoh'>('single')
  const [stateCode, setStateCode] = useState('TX')
  const [customStateRate, setCustomStateRate] = useState('4.5')
  const [k401Percent, setK401Percent] = useState('5')
  const [healthMonthly, setHealthMonthly] = useState('150')

  const calc = useMemo(() => {
    const grossAnnual =
      payType === 'salary'
        ? Math.max(0, parseFloat(salaryInput) || 0)
        : Math.max(0, (parseFloat(hourlyInput) || 0) * (parseFloat(hoursPerWeek) || 0) * 52)

    // Pre-tax deductions
    const k401Rate = (parseFloat(k401Percent) || 0) / 100
    const annual401k = grossAnnual * k401Rate
    const annualHealth = (parseFloat(healthMonthly) || 0) * 12
    const totalPreTax = annual401k + annualHealth

    // Adjusted Gross Income (AGI)
    const agi = Math.max(0, grossAnnual - totalPreTax)

    // Standard deduction
    const standardDeduction =
      filingStatus === 'married' ? 29200 : filingStatus === 'hoh' ? 21900 : 14600

    const taxableIncome = Math.max(0, agi - standardDeduction)

    // Federal income tax
    const federalTax = calculateFederalTax(taxableIncome, filingStatus)

    // FICA taxes (2024 / 2025: Social Security 6.2% up to $168,600, Medicare 1.45% + 0.9% surtax)
    const ssCap = 168600
    const ssTaxable = Math.min(grossAnnual, ssCap)
    const socialSecurityTax = ssTaxable * 0.062

    const medicareBase = grossAnnual * 0.0145
    const surtaxThreshold = filingStatus === 'married' ? 250000 : 200000
    const medicareSurtax = grossAnnual > surtaxThreshold ? (grossAnnual - surtaxThreshold) * 0.009 : 0
    const medicareTax = medicareBase + medicareSurtax
    const totalFICA = socialSecurityTax + medicareTax

    // State tax
    let stateRate = 0
    if (stateCode === 'CUSTOM') {
      stateRate = (parseFloat(customStateRate) || 0) / 100
    } else {
      const found = US_TAX_STATES.find(s => s.code === stateCode)
      stateRate = (found?.rate || 0) / 100
    }
    const stateTax = Math.max(0, taxableIncome * stateRate)

    const totalTaxes = federalTax + totalFICA + stateTax
    const netAnnual = Math.max(0, grossAnnual - totalTaxes - totalPreTax)

    const periods = {
      annual: 1,
      monthly: 12,
      semimonthly: 24,
      biweekly: 26,
      weekly: 52
    }

    const freqFactor = periods[payFrequency]
    const netSelected = netAnnual / freqFactor
    const grossSelected = grossAnnual / freqFactor
    const fedSelected = federalTax / freqFactor
    const ficaSelected = totalFICA / freqFactor
    const stateSelected = stateTax / freqFactor
    const preTaxSelected = totalPreTax / freqFactor

    const effectiveTaxRate = grossAnnual > 0 ? (totalTaxes / grossAnnual) * 100 : 0

    return {
      grossAnnual,
      totalPreTax,
      annual401k,
      annualHealth,
      taxableIncome,
      federalTax,
      socialSecurityTax,
      medicareTax,
      totalFICA,
      stateTax,
      totalTaxes,
      netAnnual,
      effectiveTaxRate,
      netSelected,
      grossSelected,
      fedSelected,
      ficaSelected,
      stateSelected,
      preTaxSelected,
      breakdown: [
        { label: 'Weekly (52x)', gross: grossAnnual / 52, fed: federalTax / 52, fica: totalFICA / 52, state: stateTax / 52, preTax: totalPreTax / 52, net: netAnnual / 52 },
        { label: 'Bi-Weekly (26x)', gross: grossAnnual / 26, fed: federalTax / 26, fica: totalFICA / 26, state: stateTax / 26, preTax: totalPreTax / 26, net: netAnnual / 26 },
        { label: 'Semi-Monthly (24x)', gross: grossAnnual / 24, fed: federalTax / 24, fica: totalFICA / 24, state: stateTax / 24, preTax: totalPreTax / 24, net: netAnnual / 24 },
        { label: 'Monthly (12x)', gross: grossAnnual / 12, fed: federalTax / 12, fica: totalFICA / 12, state: stateTax / 12, preTax: totalPreTax / 12, net: netAnnual / 12 },
        { label: 'Annual (1x)', gross: grossAnnual, fed: federalTax, fica: totalFICA, state: stateTax, preTax: totalPreTax, net: netAnnual }
      ]
    }
  }, [payType, salaryInput, hourlyInput, hoursPerWeek, payFrequency, filingStatus, stateCode, customStateRate, k401Percent, healthMonthly])

  const copySummary = () => {
    const summary = `US Take-Home Paycheck Breakdown:
Gross Annual: ${formatUSD(calc.grossAnnual)}
Filing Status: ${filingStatus.toUpperCase()} | State: ${stateCode}
Pay Frequency: ${payFrequency.toUpperCase()}
-------------------------------------------
Net Take-Home per Check: ${formatUSD(calc.netSelected)}
Gross Pay per Check: ${formatUSD(calc.grossSelected)}
Federal Income Tax: ${formatUSD(calc.fedSelected)}
FICA (Social Security & Medicare): ${formatUSD(calc.ficaSelected)}
State Income Tax: ${formatUSD(calc.stateSelected)}
Pre-Tax Deductions (401k & Health): ${formatUSD(calc.preTaxSelected)}
-------------------------------------------
Net Annual Take-Home: ${formatUSD(calc.netAnnual)}
Effective Total Tax Rate: ${calc.effectiveTaxRate.toFixed(2)}%
Calculated via TTech (https://www.ttech.bond)`
    onCopy(summary)
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
      {/* Top Banner: Hero Take-Home Pay Display */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/20 dark:border-emerald-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                Estimated Net Take-Home Pay
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {payFrequency.toUpperCase()}
              </span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white font-mono mt-1 tracking-tight">
              {formatUSD(calc.netSelected)}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Annual Net: <strong className="text-slate-700 dark:text-slate-300 font-mono">{formatUSD(calc.netAnnual)}</strong> | Effective Tax Rate:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400 font-mono">{calc.effectiveTaxRate.toFixed(1)}%</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={copySummary}
            className="self-start md:self-center px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-dark-surface dark:hover:bg-slate-800 text-white border border-slate-700 text-xs font-medium flex items-center gap-2 transition-all shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Breakdown' : 'Copy Paycheck Breakdown'}
          </button>
        </div>

        {/* Visual Stacked Progress Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <span>Take-Home: {calc.grossAnnual > 0 ? ((calc.netAnnual / calc.grossAnnual) * 100).toFixed(1) : 0}%</span>
            <span>Total Withholdings: {calc.grossAnnual > 0 ? (((calc.totalTaxes + calc.totalPreTax) / calc.grossAnnual) * 100).toFixed(1) : 0}%</span>
          </div>
          <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${calc.grossAnnual > 0 ? (calc.netAnnual / calc.grossAnnual) * 100 : 0}%` }}
              className="bg-emerald-500 transition-all duration-300"
              title={`Net Take-Home: ${formatUSD(calc.netAnnual)}`}
            />
            <div
              style={{ width: `${calc.grossAnnual > 0 ? (calc.federalTax / calc.grossAnnual) * 100 : 0}%` }}
              className="bg-sky-500 transition-all duration-300"
              title={`Federal Tax: ${formatUSD(calc.federalTax)}`}
            />
            <div
              style={{ width: `${calc.grossAnnual > 0 ? (calc.totalFICA / calc.grossAnnual) * 100 : 0}%` }}
              className="bg-amber-500 transition-all duration-300"
              title={`FICA (SS & Medicare): ${formatUSD(calc.totalFICA)}`}
            />
            <div
              style={{ width: `${calc.grossAnnual > 0 ? (calc.stateTax / calc.grossAnnual) * 100 : 0}%` }}
              className="bg-purple-500 transition-all duration-300"
              title={`State Tax: ${formatUSD(calc.stateTax)}`}
            />
            <div
              style={{ width: `${calc.grossAnnual > 0 ? (calc.totalPreTax / calc.grossAnnual) * 100 : 0}%` }}
              className="bg-teal-500 transition-all duration-300"
              title={`Pre-Tax Deductions: ${formatUSD(calc.totalPreTax)}`}
            />
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[10px] font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Net Pay</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500" /> Federal ({formatUSD(calc.fedSelected)})</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> FICA ({formatUSD(calc.ficaSelected)})</span>
            {calc.stateTax > 0 && (
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-purple-500" /> State ({formatUSD(calc.stateSelected)})</span>
            )}
            {calc.totalPreTax > 0 && (
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-teal-500" /> Pre-Tax ({formatUSD(calc.preTaxSelected)})</span>
            )}
          </div>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Pay Type & Gross */}
        <div className="space-y-3">
          <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            1. Compensation &amp; Earnings
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPayType('salary')}
              className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                payType === 'salary'
                  ? 'bg-brand-600 text-white border-brand-500 shadow-sm'
                  : 'bg-slate-50 dark:bg-dark-surface text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              Annual Salary ($)
            </button>
            <button
              type="button"
              onClick={() => setPayType('hourly')}
              className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                payType === 'hourly'
                  ? 'bg-brand-600 text-white border-brand-500 shadow-sm'
                  : 'bg-slate-50 dark:bg-dark-surface text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              Hourly Wage ($/hr)
            </button>
          </div>

          {payType === 'salary' ? (
            <div>
              <span className="text-[11px] text-slate-500 block mb-1">Gross Annual Salary ($)</span>
              <input
                type="number"
                min="0"
                step="1000"
                value={salaryInput}
                onChange={e => setSalaryInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Hourly Rate ($)</span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={hourlyInput}
                  onChange={e => setHourlyInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Hours / Week</span>
                <input
                  type="number"
                  min="1"
                  max="168"
                  value={hoursPerWeek}
                  onChange={e => setHoursPerWeek(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Frequency & Tax Filing Status */}
        <div className="space-y-3">
          <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            2. Schedule &amp; Filing Status
          </label>
          <div>
            <span className="text-[11px] text-slate-500 block mb-1">Pay Frequency</span>
            <select
              value={payFrequency}
              onChange={e => setPayFrequency(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
            >
              <option value="biweekly">Bi-Weekly (Every 2 Weeks, 26x/year)</option>
              <option value="semimonthly">Semi-Monthly (Twice a Month, 24x/year)</option>
              <option value="monthly">Monthly (12x/year)</option>
              <option value="weekly">Weekly (52x/year)</option>
              <option value="annual">Annual (1x/year)</option>
            </select>
          </div>

          <div>
            <span className="text-[11px] text-slate-500 block mb-1">IRS Filing Status (2024 / 2025)</span>
            <select
              value={filingStatus}
              onChange={e => setFilingStatus(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
            >
              <option value="single">Single ($14,600 Std. Deduction)</option>
              <option value="married">Married Filing Jointly ($29,200 Std. Deduction)</option>
              <option value="hoh">Head of Household ($21,900 Std. Deduction)</option>
            </select>
          </div>
        </div>

        {/* State & Deductions */}
        <div className="space-y-3">
          <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            3. State &amp; Pre-Tax Deductions
          </label>
          <div>
            <span className="text-[11px] text-slate-500 block mb-1">US State Withholding</span>
            <select
              value={stateCode}
              onChange={e => setStateCode(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
            >
              {US_TAX_STATES.map(st => (
                <option key={st.code} value={st.code}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          {stateCode === 'CUSTOM' ? (
            <div>
              <span className="text-[11px] text-slate-500 block mb-1">Custom State Tax Rate (%)</span>
              <input
                type="number"
                min="0"
                max="20"
                step="0.1"
                value={customStateRate}
                onChange={e => setCustomStateRate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">401(k) / IRA (%)</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={k401Percent}
                  onChange={e => setK401Percent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Health / HSA ($/mo)</span>
                <input
                  type="number"
                  min="0"
                  step="25"
                  value={healthMonthly}
                  onChange={e => setHealthMonthly(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-mono text-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pay Frequency Comparison Table */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-3">
          Cross-Schedule Paycheck Comparison
        </h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs font-mono text-left">
            <thead className="bg-slate-50 dark:bg-dark-surface text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Frequency</th>
                <th className="p-3">Gross Pay</th>
                <th className="p-3">Federal Tax</th>
                <th className="p-3">FICA (SS+Med)</th>
                <th className="p-3">State Tax</th>
                <th className="p-3">Pre-Tax</th>
                <th className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">Net Take-Home</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {calc.breakdown.map(row => (
                <tr key={row.label} className={row.label.toLowerCase().includes(payFrequency) ? 'bg-emerald-500/5 font-semibold' : ''}>
                  <td className="p-3 font-medium">{row.label}</td>
                  <td className="p-3">{formatUSD(row.gross)}</td>
                  <td className="p-3 text-sky-600 dark:text-sky-400">{formatUSD(row.fed)}</td>
                  <td className="p-3 text-amber-600 dark:text-amber-400">{formatUSD(row.fica)}</td>
                  <td className="p-3 text-purple-600 dark:text-purple-400">{formatUSD(row.state)}</td>
                  <td className="p-3 text-teal-600 dark:text-teal-400">{formatUSD(row.preTax)}</td>
                  <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold text-sm">{formatUSD(row.net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function HourlySalaryCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    hourly: '32'
  })

  const hourly = values.hourly

  const calc = useMemo(() => {
    const rate = parseFloat(hourly) || 0
    const annual = rate * 40 * 52
    return {
      annual,
      monthly: annual / 12,
      weekly: rate * 40
    }
  }, [hourly])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Hourly Rate ($/hr)</label>
      <input type="number" value={hourly} onChange={e => setParam('hourly', e.target.value)} className="w-full max-w-sm p-2 border rounded mb-4" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <div>
          <span className="text-xs text-slate-500">Annual Salary (40h/wk)</span>
          <div className="text-2xl font-bold text-brand-600">{formatUSD(calc.annual)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Monthly</span>
          <div className="text-xl font-bold">{formatUSD(calc.monthly)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Weekly</span>
          <div className="text-xl font-bold">{formatUSD(calc.weekly)}</div>
        </div>
      </div>
    </div>
  )
}

function InflationCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    amount: '100',
    years: '20',
    inflationRate: '3.2'
  })

  const amount = values.amount
  const years = values.years
  const inflationRate = values.inflationRate

  const future = useMemo(() => {
    const a = parseFloat(amount) || 0
    const y = parseFloat(years) || 0
    const r = (parseFloat(inflationRate) || 0) / 100
    return a * Math.pow(1 + r, y)
  }, [amount, years, inflationRate])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Amount ($)</label>
          <input type="number" value={amount} onChange={e => setParam('amount', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Years in Future</label>
          <input type="number" value={years} onChange={e => setParam('years', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Avg Inflation Rate (%)</label>
          <input type="number" step="0.1" value={inflationRate} onChange={e => setParam('inflationRate', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Equivalent Purchasing Power:</span>
        <div className="text-2xl font-bold text-brand-600">{formatUSD(future)}</div>
      </div>
    </div>
  )
}

function RetirementCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    currentAge: '30',
    retireAge: '65',
    savings: '40000',
    monthlySave: '600'
  })

  const currentAge = values.currentAge
  const retireAge = values.retireAge
  const savings = values.savings
  const monthlySave = values.monthlySave

  const nestEgg = useMemo(() => {
    const years = Math.max(1, (parseInt(retireAge) || 65) - (parseInt(currentAge) || 30))
    const p = parseFloat(savings) || 0
    const pmt = parseFloat(monthlySave) || 0
    const r = 0.07 / 12 // 7% annual average return
    const months = years * 12
    const futureP = p * Math.pow(1 + r, months)
    const futurePmt = pmt * ((Math.pow(1 + r, months) - 1) / r)
    const total = futureP + futurePmt
    return {
      total,
      safeWithdrawalAnnual: total * 0.04
    }
  }, [currentAge, retireAge, savings, monthlySave])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Current Age</label>
          <input type="number" value={currentAge} onChange={e => setParam('currentAge', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Retirement Age</label>
          <input type="number" value={retireAge} onChange={e => setParam('retireAge', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Current Savings ($)</label>
          <input type="number" value={savings} onChange={e => setParam('savings', e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Monthly Deposit ($)</label>
          <input type="number" value={monthlySave} onChange={e => setParam('monthlySave', e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">Estimated Nest Egg:</span>
          <div className="text-3xl font-extrabold text-brand-600">{formatUSD(nestEgg.total)}</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">4% Rule Annual Income:</span>
          <div className="text-xl font-bold">{formatUSD(nestEgg.safeWithdrawalAnnual)} / yr</div>
        </div>
      </div>
    </div>
  )
}

function CalorieCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [sex, setSex] = useState<'m' | 'f'>('m')
  const [weightKg, setWeightKg] = useState('75')
  const [heightCm, setHeightCm] = useState('175')
  const [age, setAge] = useState('28')

  const calories = useMemo(() => {
    const w = parseFloat(weightKg) || 70
    const h = parseFloat(heightCm) || 170
    const a = parseFloat(age) || 25
    // Mifflin-St Jeor
    const bmr = sex === 'm' ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161
    const tdee = bmr * 1.375 // Lightly active
    return {
      maintenance: Math.round(tdee),
      loss: Math.round(tdee - 500),
      gain: Math.round(tdee + 500)
    }
  }, [sex, weightKg, heightCm, age])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Sex</label>
          <select value={sex} onChange={e => setSex(e.target.value as 'm' | 'f')} className="w-full p-2 border rounded">
            <option value="m">Male</option>
            <option value="f">Female</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Weight (kg)</label>
          <input type="number" value={weightKg} onChange={e => setWeightKg(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Height (cm)</label>
          <input type="number" value={heightCm} onChange={e => setHeightCm(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Age</label>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <div>
          <span className="text-xs text-slate-500">Maintain Weight</span>
          <div className="text-2xl font-bold text-brand-600">{calories.maintenance} kcal</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Fat Loss (-1 lb/wk)</span>
          <div className="text-xl font-bold text-emerald-600">{calories.loss} kcal</div>
        </div>
        <div>
          <span className="text-xs text-slate-500">Weight Gain</span>
          <div className="text-xl font-bold text-amber-600">{calories.gain} kcal</div>
        </div>
      </div>
    </div>
  )
}

function BmrCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <CalorieCalculator onCopy={onCopy} copied={copied} />
}

function TdeeCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <CalorieCalculator onCopy={onCopy} copied={copied} />
}

function IdealWeightCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [heightInches, setHeightInches] = useState('70') // 5'10"
  const devineLbs = useMemo(() => {
    const inchesOver5Ft = Math.max(0, (parseFloat(heightInches) || 60) - 60)
    return Math.round(110 + 5.0 * inchesOver5Ft)
  }, [heightInches])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Height (Total Inches)</label>
      <input type="number" value={heightInches} onChange={e => setHeightInches(e.target.value)} className="w-full max-w-sm p-2 border rounded mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Ideal Body Weight (Devine Formula):</span>
        <div className="text-2xl font-bold text-brand-600">~{devineLbs} lbs</div>
      </div>
    </div>
  )
}

function BodyFatCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [waist, setWaist] = useState('34')
  const [neck, setNeck] = useState('16')
  const [height, setHeight] = useState('70')

  const fatPct = useMemo(() => {
    const w = parseFloat(waist) || 32
    const n = parseFloat(neck) || 15
    const h = parseFloat(height) || 70
    // US Navy formula approx for males
    const pct = 86.01 * Math.log10(Math.max(1, w - n)) - 70.041 * Math.log10(h) + 36.76
    return Math.max(5, Math.min(50, Math.round(pct * 10) / 10))
  }, [waist, neck, height])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Waist (Inches)</label>
          <input type="number" value={waist} onChange={e => setWaist(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Neck (Inches)</label>
          <input type="number" value={neck} onChange={e => setNeck(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Height (Inches)</label>
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Estimated Body Fat Percentage (US Navy Method):</span>
        <div className="text-3xl font-bold text-brand-600">{fatPct}%</div>
      </div>
    </div>
  )
}

function PaceCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [miles, setMiles] = useState('3.1') // 5k
  const [minutes, setMinutes] = useState('25')

  const pace = useMemo(() => {
    const dist = parseFloat(miles) || 1
    const time = parseFloat(minutes) || 1
    const paceMin = time / dist
    const mins = Math.floor(paceMin)
    const secs = Math.round((paceMin - mins) * 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs} / mile`
  }, [miles, minutes])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Distance (Miles)</label>
          <input type="number" value={miles} onChange={e => setMiles(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Time (Minutes)</label>
          <input type="number" value={minutes} onChange={e => setMinutes(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Running Pace:</span>
        <div className="text-2xl font-bold text-brand-600">{pace}</div>
      </div>
    </div>
  )
}

function RunningTimeCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  return <PaceCalculator onCopy={onCopy} copied={copied} />
}

function WaterIntakeCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [weightLbs, setWeightLbs] = useState('160')
  const [exerciseMins, setExerciseMins] = useState('30')

  const ounces = useMemo(() => {
    const w = parseFloat(weightLbs) || 150
    const m = parseFloat(exerciseMins) || 0
    // Standard rule: 0.5 oz per lb + 12 oz per 30 mins exercise
    return Math.round(w * 0.5 + (m / 30) * 12)
  }, [weightLbs, exerciseMins])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Body Weight (lbs)</label>
          <input type="number" value={weightLbs} onChange={e => setWeightLbs(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Daily Exercise (Minutes)</label>
          <input type="number" value={exerciseMins} onChange={e => setExerciseMins(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex justify-between">
        <div>
          <span className="text-xs text-slate-500">Daily Water Target:</span>
          <div className="text-3xl font-bold text-brand-600">{ounces} oz</div>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-500">In Standard Cups / Liters:</span>
          <div className="text-lg font-bold text-slate-700 dark:text-slate-300">
            {Math.round((ounces / 8) * 10) / 10} cups (~{Math.round((ounces * 0.0295735) * 10) / 10} L)
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   MONEY LONGEVITY / SAVINGS DRAWDOWN CALCULATOR
========================================================================= */
function MoneyLongevityCalculator({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [savings, setSavings] = useState('500000')
  const [withdrawal, setWithdrawal] = useState('3000')
  const [roi, setRoi] = useState('5.0')
  const [inflation, setInflation] = useState('2.5')
  const [adjustInflation, setAdjustInflation] = useState(true)
  const [otherIncome, setOtherIncome] = useState('0')

  const simulation = useMemo(() => {
    let bal = parseFloat(savings) || 0
    const initialSavings = bal
    const monthlyBaseWithdrawal = parseFloat(withdrawal) || 0
    const monthlyIncome = parseFloat(otherIncome) || 0
    const annualReturn = (parseFloat(roi) || 0) / 100
    const annualInflation = (parseFloat(inflation) || 0) / 100

    const monthlyReturnRate = Math.pow(1 + annualReturn, 1 / 12) - 1

    let currentMonthlyWithdrawal = monthlyBaseWithdrawal
    let totalWithdrawn = 0
    let totalGrowth = 0
    let monthsLasted = 0
    const maxMonths = 1200 // 100 years max

    const schedule: Array<{
      year: number
      startBal: number
      withdrawn: number
      growth: number
      endBal: number
    }> = []

    let yearStartBal = bal
    let yearWithdrawn = 0
    let yearGrowth = 0
    let isIndefinite = false

    for (let m = 1; m <= maxMonths; m++) {
      if (bal <= 0) break

      if (adjustInflation && m > 1 && (m - 1) % 12 === 0) {
        currentMonthlyWithdrawal = currentMonthlyWithdrawal * (1 + annualInflation)
      }

      const netWithdrawal = Math.max(0, currentMonthlyWithdrawal - monthlyIncome)
      const actualWithdrawal = Math.min(bal, netWithdrawal)
      bal -= actualWithdrawal
      totalWithdrawn += actualWithdrawal
      yearWithdrawn += actualWithdrawal

      const interest = bal * monthlyReturnRate
      bal += interest
      totalGrowth += interest
      yearGrowth += interest

      monthsLasted = m

      if (m % 12 === 0 || bal <= 0 || m === maxMonths) {
        schedule.push({
          year: Math.ceil(m / 12),
          startBal: yearStartBal,
          withdrawn: yearWithdrawn,
          growth: yearGrowth,
          endBal: Math.max(0, bal)
        })
        yearStartBal = bal
        yearWithdrawn = 0
        yearGrowth = 0
      }

      if (m >= 480 && bal > initialSavings * 1.5) {
        isIndefinite = true
        break
      }
    }

    const years = Math.floor(monthsLasted / 12)
    const remainingMonths = monthsLasted % 12
    const currentYear = new Date().getFullYear()
    const depletionYear = currentYear + years

    const annualInitWithdrawal = monthlyBaseWithdrawal * 12
    const withdrawalRatePercent = initialSavings > 0 ? (annualInitWithdrawal / initialSavings) * 100 : 0

    return {
      years,
      remainingMonths,
      depletionYear,
      isIndefinite,
      totalWithdrawn,
      totalGrowth,
      withdrawalRatePercent,
      schedule: schedule.slice(0, 35)
    }
  }, [savings, withdrawal, roi, inflation, adjustInflation, otherIncome])

  const copySummaryText = `How Long Will My Money Last Calculation:
- Starting Savings: ${formatUSD(parseFloat(savings) || 0)}
- Monthly Withdrawal: ${formatUSD(parseFloat(withdrawal) || 0)}
- Annual Return: ${roi}%
- Inflation Rate: ${inflation}% (${adjustInflation ? 'Inflation Adjusted' : 'Fixed'})
- Duration: ${simulation.isIndefinite ? 'Permanent / Indefinite' : `${simulation.years} Years, ${simulation.remainingMonths} Months (Depleted in ${simulation.depletionYear})`}
- Initial Withdrawal Rate: ${simulation.withdrawalRatePercent.toFixed(2)}%
- Total Capital Withdrawn: ${formatUSD(simulation.totalWithdrawn)}
- Total Investment Growth: ${formatUSD(simulation.totalGrowth)}
Calculated on TTech (https://www.ttech.bond/tools/how-long-will-my-money-last-calculator)`

  return (
    <div className="space-y-6">
      {/* Input Parameters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-400 mb-1">Starting Savings / Nest Egg ($)</label>
          <div className="relative">
            <DollarSign className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="number"
              min="0"
              step="5000"
              value={savings}
              onChange={e => setSavings(e.target.value)}
              className="w-full pl-9 p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 mb-1">Monthly Withdrawal Needed ($)</label>
          <div className="relative">
            <DollarSign className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="number"
              min="0"
              step="100"
              value={withdrawal}
              onChange={e => setWithdrawal(e.target.value)}
              className="w-full pl-9 p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 mb-1">Annual Investment Return / ROI (%)</label>
          <div className="relative">
            <Percent className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="number"
              step="0.1"
              value={roi}
              onChange={e => setRoi(e.target.value)}
              className="w-full pl-9 p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 mb-1">Annual Inflation Rate (%)</label>
          <div className="relative">
            <TrendingUp className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="number"
              step="0.1"
              value={inflation}
              onChange={e => setInflation(e.target.value)}
              className="w-full pl-9 p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 mb-1">Other Monthly Income (Pensions/SS) ($)</label>
          <div className="relative">
            <DollarSign className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="number"
              min="0"
              step="100"
              value={otherIncome}
              onChange={e => setOtherIncome(e.target.value)}
              className="w-full pl-9 p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <label className="block text-xs font-semibold text-zinc-400 mb-2">Inflation Adjustment</label>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={adjustInflation}
              onChange={e => setAdjustInflation(e.target.checked)}
              className="w-4 h-4 accent-[#a7f432] rounded cursor-pointer"
            />
            <span>Increase withdrawals each year for inflation</span>
          </label>
        </div>
      </div>

      {/* Main Results Card */}
      <div className="p-6 rounded-2xl bg-[#0f1f16]/60 border border-[#a7f432]/40 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <span className="text-xs uppercase font-bold text-zinc-400 block tracking-wider">Estimated Portfolio Longevity</span>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#a7f432] tracking-tight">
              {simulation.isIndefinite ? (
                'Money Lasts Indefinitely'
              ) : (
                `${simulation.years} Years, ${simulation.remainingMonths} Months`
              )}
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              {simulation.isIndefinite ? (
                'Your investment returns exceed withdrawals. Your principal continues to grow indefinitely.'
              ) : (
                `At this drawdown pace, your savings will deplete around Year ${simulation.depletionYear}.`
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onCopy(copySummaryText)}
            className="px-4 py-2.5 bg-[#a7f432] text-black font-semibold rounded-xl text-xs hover:opacity-90 flex items-center gap-2 shrink-0 self-start sm:self-center"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Summary' : 'Copy Longevity Summary'}
          </button>
        </div>

        {/* Secondary Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#a7f432]/20 text-xs">
          <div className="p-3 rounded-xl bg-[#000000]/60 border border-[#222222]">
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">Initial Withdrawal Rate</span>
            <span className="text-sm font-bold text-white">{simulation.withdrawalRatePercent.toFixed(2)}% / yr</span>
            <span className={`inline-flex items-center gap-1 text-[10px] mt-0.5 font-medium ${simulation.withdrawalRatePercent <= 4.0 ? 'text-primary' : simulation.withdrawalRatePercent <= 5.5 ? 'text-amber-400' : 'text-red-400'}`}>
              {simulation.withdrawalRatePercent <= 4.0
                ? 'Within 4% safe withdrawal target'
                : simulation.withdrawalRatePercent <= 5.5
                ? 'Elevated drawdown pace'
                : 'High depletion risk'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#000000]/60 border border-[#222222]">
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">Total Capital Withdrawn</span>
            <span className="text-sm font-bold text-[#a7f432]">{formatUSD(simulation.totalWithdrawn)}</span>
            <span className="text-zinc-500 block text-[10px] mt-0.5">Principal + Returns Spent</span>
          </div>

          <div className="p-3 rounded-xl bg-[#000000]/60 border border-[#222222]">
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">Total Growth Earned</span>
            <span className="text-sm font-bold text-white">{formatUSD(simulation.totalGrowth)}</span>
            <span className="text-zinc-500 block text-[10px] mt-0.5">Compound Returns</span>
          </div>

          <div className="p-3 rounded-xl bg-[#000000]/60 border border-[#222222]">
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">First Year Drawdown</span>
            <span className="text-sm font-bold text-white">{formatUSD(parseFloat(withdrawal) * 12)} / yr</span>
            <span className="text-zinc-500 block text-[10px] mt-0.5">{formatUSD(parseFloat(withdrawal))} / mo</span>
          </div>
        </div>
      </div>

      {/* Year by Year Breakdown Table */}
      {simulation.schedule.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-white">Year-by-Year Drawdown Schedule</h3>
            <span className="text-xs text-zinc-500 font-mono">Showing Years 1 to {simulation.schedule.length}</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#222222] bg-[#000000]">
            <table className="w-full text-left font-mono text-xs text-zinc-300">
              <thead className="bg-[#111111] text-zinc-400 uppercase text-[10px] border-b border-[#222222]">
                <tr>
                  <th className="py-2.5 px-3">Year</th>
                  <th className="py-2.5 px-3">Start Balance</th>
                  <th className="py-2.5 px-3">Annual Withdrawals</th>
                  <th className="py-2.5 px-3">Return Earned</th>
                  <th className="py-2.5 px-3 text-right">End Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {simulation.schedule.map(row => (
                  <tr key={row.year} className="hover:bg-[#111111]/70 transition-colors">
                    <td className="py-2 px-3 font-bold text-white">Year {row.year}</td>
                    <td className="py-2 px-3">{formatUSD(row.startBal)}</td>
                    <td className="py-2 px-3 text-red-400">-{formatUSD(row.withdrawn)}</td>
                    <td className="py-2 px-3 text-[#a7f432]">+{formatUSD(row.growth)}</td>
                    <td className="py-2 px-3 text-right font-bold text-white">{formatUSD(row.endBal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

