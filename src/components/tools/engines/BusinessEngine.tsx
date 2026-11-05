'use client'

import React, { useState, useMemo } from 'react'
import {
  FileText, DollarSign, Printer, Plus, Trash2, Copy, Check,
  Calculator, PieChart, Users, TrendingUp, Mail, Calendar, Briefcase,
  ChevronDown, ChevronUp, Download, Info, ShieldCheck
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function BusinessEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Invoice, Receipt, Quote, Purchase Order */}
      {(subType === 'invoice-gen' || subType === 'receipt-gen' || subType === 'quote-gen' || subType === 'po-gen') && (
        <InvoiceGenerator docType={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Profit Margin & Markup */}
      {(subType === 'profit-margin' || subType === 'markup') && (
        <ProfitMarginTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Break-even Calculator */}
      {subType === 'break-even' && <BreakEvenTool onCopy={copyToClipboard} copied={copied} />}

      {/* Business Loan Calculator */}
      {subType === 'business-loan' && <BusinessLoanTool onCopy={copyToClipboard} copied={copied} />}

      {/* Hourly & Freelance Rate Calculator */}
      {(subType === 'hourly-rate' || subType === 'freelance-rate' || subType === 'billable-hours') && (
        <FreelanceRateTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Payroll & Overtime Pay */}
      {(subType === 'payroll' || subType === 'overtime-pay' || subType === 'sales-commission') && (
        <PayrollTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* True Employee Cost Calculator */}
      {subType === 'employee-cost' && <EmployeeCostTool onCopy={copyToClipboard} copied={copied} />}

      {/* Price Increase & Revenue Growth */}
      {(subType === 'price-increase' || subType === 'revenue-growth') && (
        <GrowthPricingTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Profit & Loss / Financial Statements */}
      {(subType === 'p-and-l' || subType === 'inventory-turnover' || subType === 'shipping-cost') && (
        <FinancialOperationsTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Email Signature Generator */}
      {(subType === 'email-signature' || subType === 'email-formatter') && (
        <EmailSignatureTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Meeting Agenda & Business Letter */}
      {(subType === 'meeting-agenda' || subType === 'business-letter' || subType === 'work-schedule' || subType === 'business-card-qr') && (
        <BusinessDocsTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Money Counter & Cash Register Calculator */}
      {(subType === 'money-counter' || subType === 'cash-counter') && (
        <MoneyCounterTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- Interactive Invoice / Receipt / Quote Generator ---------------- */
function InvoiceGenerator({ docType, onCopy, copied }: { docType: string; onCopy: (t: string) => void; copied: boolean }) {
  const [docNumber, setDocNumber] = useState('INV-2026-001')
  const [currency, setCurrency] = useState('$')
  const [companyName, setCompanyName] = useState('Acme Solutions LLC')
  const [companyEmail, setCompanyEmail] = useState('billing@acme.com')
  const [clientName, setClientName] = useState('Global Logistics Inc.')
  const [clientEmail, setClientEmail] = useState('accounts@globallogistics.com')
  const [issueDate, setIssueDate] = useState('2026-10-19')
  const [dueDate, setDueDate] = useState('2026-11-19')
  const [taxRate, setTaxRate] = useState(8.25)
  const [discount, setDiscount] = useState(0)

  const [items, setItems] = useState([
    { id: '1', desc: 'Custom Software Development & Architecture', qty: 40, price: 125 },
    { id: '2', desc: 'Cloud Infrastructure Setup & Optimization', qty: 10, price: 150 }
  ])

  const title = docType === 'receipt-gen' ? 'RECEIPT' : docType === 'quote-gen' ? 'QUOTE / ESTIMATE' : docType === 'po-gen' ? 'PURCHASE ORDER' : 'INVOICE'

  const addItem = () => {
    setItems([...items, { id: String(Date.now()), desc: 'New Item or Service', qty: 1, price: 100 }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(i => i.id !== id))
    }
  }

  const updateItem = (id: string, field: string, val: any) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: val } : i))
  }

  const subtotal = items.reduce((sum, item) => sum + (item.qty * item.price), 0)
  const taxAmount = (subtotal * taxRate) / 100
  const grandTotal = Math.max(0, subtotal + taxAmount - discount)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-surface-2 border border-border rounded-xl">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium">Currency:</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-surface-1 border border-border rounded px-2.5 py-1 text-sm font-semibold"
          >
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
            <option value="CAD $">CAD ($)</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>
      </div>

      {/* Document Sheet */}
      <div className="p-8 bg-white text-zinc-900 rounded-xl shadow-lg border border-zinc-200 print:m-0 print:p-0 print:border-none print:shadow-none space-y-6">
        <div className="flex justify-between items-start border-b border-zinc-200 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">{title}</h2>
            <div className="mt-2 text-sm text-zinc-600">
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="font-bold text-zinc-900 block focus:outline-none focus:bg-zinc-100 p-0.5 rounded"
              />
              <input
                type="text"
                value={companyEmail}
                onChange={(e) => setCompanyEmail(e.target.value)}
                className="block text-zinc-500 focus:outline-none focus:bg-zinc-100 p-0.5 rounded"
              />
            </div>
          </div>

          <div className="text-right text-sm space-y-1">
            <div className="flex justify-end items-center gap-2">
              <span className="font-semibold text-zinc-600">Number:</span>
              <input
                type="text"
                value={docNumber}
                onChange={(e) => setDocNumber(e.target.value)}
                className="font-mono font-bold text-zinc-900 text-right w-32 focus:outline-none focus:bg-zinc-100 p-0.5 rounded"
              />
            </div>
            <div className="flex justify-end items-center gap-2">
              <span className="text-zinc-600">Date:</span>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="text-zinc-900 text-right focus:outline-none focus:bg-zinc-100 p-0.5 rounded"
              />
            </div>
            <div className="flex justify-end items-center gap-2">
              <span className="text-zinc-600">Due Date:</span>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="text-zinc-900 text-right focus:outline-none focus:bg-zinc-100 p-0.5 rounded"
              />
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div className="text-sm">
          <span className="text-xs uppercase tracking-wider font-bold text-zinc-400 block mb-1">Billed To:</span>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="font-bold text-zinc-800 text-base block focus:outline-none focus:bg-zinc-100 p-0.5 rounded w-full max-w-sm"
          />
          <input
            type="text"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            className="text-zinc-600 block focus:outline-none focus:bg-zinc-100 p-0.5 rounded w-full max-w-sm"
          />
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b-2 border-zinc-300 text-xs font-bold text-zinc-600 uppercase">
                <th className="py-2.5">Description</th>
                <th className="py-2.5 text-right w-20">Qty</th>
                <th className="py-2.5 text-right w-28">Price</th>
                <th className="py-2.5 text-right w-32">Total</th>
                <th className="w-10 print:hidden"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-zinc-200">
                  <td className="py-2">
                    <input
                      type="text"
                      value={item.desc}
                      onChange={(e) => updateItem(item.id, 'desc', e.target.value)}
                      className="w-full focus:outline-none focus:bg-zinc-100 p-1 rounded font-medium text-zinc-800"
                    />
                  </td>
                  <td className="py-2 text-right">
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                      className="w-16 text-right focus:outline-none focus:bg-zinc-100 p-1 rounded font-mono"
                    />
                  </td>
                  <td className="py-2 text-right">
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))}
                      className="w-24 text-right focus:outline-none focus:bg-zinc-100 p-1 rounded font-mono"
                    />
                  </td>
                  <td className="py-2 text-right font-mono font-semibold text-zinc-900">
                    {currency}{(item.qty * item.price).toFixed(2)}
                  </td>
                  <td className="py-2 text-center print:hidden">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-zinc-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="print:hidden">
          <button
            onClick={addItem}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Line Item
          </button>
        </div>

        {/* Calculations / Summary */}
        <div className="flex justify-end pt-4 border-t border-zinc-200">
          <div className="w-64 space-y-2 text-sm text-zinc-700">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-mono font-semibold">{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Tax ({taxRate}%):</span>
              <span className="font-mono">{currency}{taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-zinc-500">
              <span>Tax Rate %:</span>
              <input
                type="number"
                step="0.1"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-16 text-right border border-zinc-300 rounded px-1.5 py-0.5 font-mono"
              />
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount:</span>
                <span className="font-mono">-{currency}{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-extrabold text-zinc-900 border-t-2 border-zinc-900 pt-2">
              <span>Total Due:</span>
              <span className="font-mono">{currency}{grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Profit Margin & Markup Calculator ---------------- */
function ProfitMarginTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [cost, setCost] = useState(50)
  const [revenue, setRevenue] = useState(80)

  const profit = revenue - cost
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0
  const markup = cost > 0 ? (profit / cost) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Cost of Goods / Service ($)</label>
          <input
            type="number"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Selling / Revenue Price ($)</label>
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Gross Profit</span>
          <span className={`text-2xl font-bold font-mono ${profit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            ${profit.toFixed(2)}
          </span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Profit Margin</span>
          <span className="text-2xl font-bold font-mono text-primary">
            {margin.toFixed(2)}%
          </span>
          <span className="text-[11px] text-muted-foreground block mt-1">Profit ÷ Revenue</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Markup Percentage</span>
          <span className="text-2xl font-bold font-mono text-amber-500">
            {markup.toFixed(2)}%
          </span>
          <span className="text-[11px] text-muted-foreground block mt-1">Profit ÷ Cost</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Break-even Calculator ---------------- */
function BreakEvenTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [fixedCosts, setFixedCosts] = useState(5000)
  const [variableCost, setVariableCost] = useState(20)
  const [pricePerUnit, setPricePerUnit] = useState(50)

  const contributionMargin = pricePerUnit - variableCost
  const breakEvenUnits = contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 0
  const breakEvenRevenue = breakEvenUnits * pricePerUnit

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Monthly Fixed Costs ($)</label>
          <input type="number" value={fixedCosts} onChange={(e) => setFixedCosts(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Variable Cost per Unit ($)</label>
          <input type="number" value={variableCost} onChange={(e) => setVariableCost(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Sale Price per Unit ($)</label>
          <input type="number" value={pricePerUnit} onChange={(e) => setPricePerUnit(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Break-Even Sales Volume</span>
          <span className="text-3xl font-extrabold font-mono text-primary">{breakEvenUnits}</span>
          <span className="text-xs text-muted-foreground block mt-1">Units needed per month to cover all costs</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Break-Even Revenue</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">${breakEvenRevenue.toLocaleString()}</span>
          <span className="text-xs text-muted-foreground block mt-1">Total revenue required for $0 net loss</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Business Loan Calculator ---------------- */
type BusinessLoanType = 'commercial' | 'sba7a' | 'interest-only'

function BusinessLoanTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [loanType, setLoanType] = useState<BusinessLoanType>('commercial')
  const [loanAmount, setLoanAmount] = useState<number>(150000)
  const [rate, setRate] = useState<number>(8.5)
  const [termYears, setTermYears] = useState<number>(5)
  const [originationFeePct, setOriginationFeePct] = useState<number>(1.5)
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState<number>(0)
  const [showSchedule, setShowSchedule] = useState<boolean>(false)
  const [scheduleView, setScheduleView] = useState<'yearly' | 'monthly'>('yearly')
  const [copiedSchedule, setCopiedSchedule] = useState<boolean>(false)

  // Auto-tune parameters when loan type changes
  const handleTypeChange = (type: BusinessLoanType) => {
    setLoanType(type)
    if (type === 'sba7a') {
      if (termYears < 10) setTermYears(10)
      // Standard SBA guaranty fee benchmark
      if (loanAmount <= 150000) setOriginationFeePct(2.0)
      else if (loanAmount <= 700000) setOriginationFeePct(3.0)
      else setOriginationFeePct(3.5)
    } else if (type === 'interest-only') {
      if (termYears > 5) setTermYears(2)
      setOriginationFeePct(1.0)
    }
  }

  // Amortization & Financial Computations
  const calculations = useMemo(() => {
    const principal = Math.max(0, loanAmount)
    const annualRate = Math.max(0, rate) / 100
    const monthlyRate = annualRate / 12
    const totalMonths = Math.max(1, termYears * 12)
    const upfrontFee = principal * (originationFeePct / 100)
    const netDisbursed = Math.max(0, principal - upfrontFee)

    let standardMonthlyPayment = 0
    if (loanType === 'interest-only') {
      standardMonthlyPayment = principal * monthlyRate
    } else {
      if (monthlyRate > 0) {
        const factor = Math.pow(1 + monthlyRate, totalMonths)
        standardMonthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1)
      } else {
        standardMonthlyPayment = principal / totalMonths
      }
    }

    // Month-by-month amortization schedule
    interface MonthlyRecord {
      month: number
      year: number
      startBalance: number
      scheduledPayment: number
      extraPayment: number
      principalPaid: number
      interestPaid: number
      endBalance: number
    }

    const monthlyRecords: MonthlyRecord[] = []
    let currentBalance = principal
    let totalInterestPaid = 0
    let totalPrincipalPaid = 0
    let monthsToPayoff = 0

    if (loanType === 'interest-only') {
      for (let m = 1; m <= totalMonths; m++) {
        const interest = currentBalance * monthlyRate
        totalInterestPaid += interest
        const extra = Math.min(extraMonthlyPayment, currentBalance)
        currentBalance -= extra
        totalPrincipalPaid += extra
        const yr = Math.ceil(m / 12)
        monthlyRecords.push({
          month: m,
          year: yr,
          startBalance: currentBalance + extra,
          scheduledPayment: interest,
          extraPayment: extra,
          principalPaid: extra,
          interestPaid: interest,
          endBalance: currentBalance
        })
        if (currentBalance <= 0.01) {
          monthsToPayoff = m
          break
        }
      }
      if (currentBalance > 0.01) {
        // Balloon principal at maturity
        totalPrincipalPaid += currentBalance
        monthsToPayoff = totalMonths
      }
    } else {
      for (let m = 1; m <= totalMonths; m++) {
        if (currentBalance <= 0.01) break
        const interest = currentBalance * monthlyRate
        totalInterestPaid += interest

        let principalComponent = standardMonthlyPayment - interest
        if (principalComponent > currentBalance) {
          principalComponent = currentBalance
        }
        let extra = extraMonthlyPayment
        if (currentBalance - principalComponent < extra) {
          extra = Math.max(0, currentBalance - principalComponent)
        }

        const totalPrincipalThisMonth = principalComponent + extra
        const start = currentBalance
        currentBalance = Math.max(0, currentBalance - totalPrincipalThisMonth)
        totalPrincipalPaid += totalPrincipalThisMonth
        monthsToPayoff = m

        const yr = Math.ceil(m / 12)
        monthlyRecords.push({
          month: m,
          year: yr,
          startBalance: start,
          scheduledPayment: principalComponent + interest,
          extraPayment: extra,
          principalPaid: totalPrincipalThisMonth,
          interestPaid: interest,
          endBalance: currentBalance
        })
      }
    }

    // Yearly Aggregation
    interface YearlyRecord {
      year: number
      startBalance: number
      totalPayment: number
      totalPrincipal: number
      totalInterest: number
      endBalance: number
    }
    const yearlyMap = new Map<number, YearlyRecord>()
    monthlyRecords.forEach((rec) => {
      if (!yearlyMap.has(rec.year)) {
        yearlyMap.set(rec.year, {
          year: rec.year,
          startBalance: rec.startBalance,
          totalPayment: rec.scheduledPayment + rec.extraPayment,
          totalPrincipal: rec.principalPaid,
          totalInterest: rec.interestPaid,
          endBalance: rec.endBalance
        })
      } else {
        const y = yearlyMap.get(rec.year)!
        y.totalPayment += rec.scheduledPayment + rec.extraPayment
        y.totalPrincipal += rec.principalPaid
        y.totalInterest += rec.interestPaid
        y.endBalance = rec.endBalance
      }
    })
    const yearlyRecords = Array.from(yearlyMap.values())

    // True APR calculation via Newton-Raphson
    let trueApr = annualRate * 100
    if (upfrontFee > 0 && netDisbursed > 0 && standardMonthlyPayment > 0) {
      let r = monthlyRate || 0.005
      for (let iter = 0; iter < 12; iter++) {
        let npv = -netDisbursed
        let dNpv = 0
        for (let t = 1; t <= totalMonths; t++) {
          const discount = Math.pow(1 + r, -t)
          npv += standardMonthlyPayment * discount
          dNpv += -t * standardMonthlyPayment * discount / (1 + r)
        }
        if (Math.abs(dNpv) < 1e-9) break
        const nextR = r - npv / dNpv
        if (nextR <= 0 || isNaN(nextR)) break
        r = nextR
      }
      trueApr = r * 12 * 100
    }

    const totalCostOfLoan = principal + totalInterestPaid + upfrontFee

    return {
      principal,
      upfrontFee,
      netDisbursed,
      standardMonthlyPayment,
      totalInterestPaid,
      totalCostOfLoan,
      trueApr,
      monthsToPayoff,
      monthlyRecords,
      yearlyRecords
    }
  }, [loanType, loanAmount, rate, termYears, originationFeePct, extraMonthlyPayment])

  const copyScheduleCsv = () => {
    let csv = 'Period,Beginning Balance,Total Payment,Principal,Interest,Ending Balance\n'
    if (scheduleView === 'yearly') {
      calculations.yearlyRecords.forEach(r => {
        csv += `Year ${r.year},${r.startBalance.toFixed(2)},${r.totalPayment.toFixed(2)},${r.totalPrincipal.toFixed(2)},${r.totalInterest.toFixed(2)},${r.endBalance.toFixed(2)}\n`
      })
    } else {
      calculations.monthlyRecords.forEach(r => {
        csv += `Month ${r.month},${r.startBalance.toFixed(2)},${(r.scheduledPayment + r.extraPayment).toFixed(2)},${r.principalPaid.toFixed(2)},${r.interestPaid.toFixed(2)},${r.endBalance.toFixed(2)}\n`
      })
    }
    navigator.clipboard.writeText(csv)
    setCopiedSchedule(true)
    setTimeout(() => setCopiedSchedule(false), 2000)
  }

  // Visual breakdown percentages
  const principalShare = calculations.totalCostOfLoan > 0
    ? (calculations.principal / calculations.totalCostOfLoan) * 100
    : 0
  const interestShare = calculations.totalCostOfLoan > 0
    ? (calculations.totalInterestPaid / calculations.totalCostOfLoan) * 100
    : 0
  const feeShare = calculations.totalCostOfLoan > 0
    ? (calculations.upfrontFee / calculations.totalCostOfLoan) * 100
    : 0

  return (
    <div className="space-y-6">
      {/* Loan Type Selector */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-surface-2 border border-border rounded-xl">
        <button
          type="button"
          onClick={() => handleTypeChange('commercial')}
          className={`flex-1 min-w-[140px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            loanType === 'commercial'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Commercial Term Loan
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('sba7a')}
          className={`flex-1 min-w-[140px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            loanType === 'sba7a'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          SBA 7(a) Working Capital
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('interest-only')}
          className={`flex-1 min-w-[140px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            loanType === 'interest-only'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Interest-Only Line / Bridge
        </button>
      </div>

      {/* Input Form Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1.5 text-foreground">
            Loan Principal ($)
          </label>
          <input
            type="number"
            min="1000"
            step="5000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-foreground">
            Annual Interest Rate (%)
          </label>
          <input
            type="number"
            min="0.1"
            max="36"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-foreground">
            Term Length ({termYears} {termYears === 1 ? 'Year' : 'Years'})
          </label>
          <select
            value={termYears}
            onChange={(e) => setTermYears(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="1">1 Year (12 mo)</option>
            <option value="2">2 Years (24 mo)</option>
            <option value="3">3 Years (36 mo)</option>
            <option value="5">5 Years (60 mo)</option>
            <option value="7">7 Years (84 mo)</option>
            <option value="10">10 Years (120 mo - SBA)</option>
            <option value="15">15 Years (180 mo)</option>
            <option value="20">20 Years (240 mo)</option>
            <option value="25">25 Years (300 mo - SBA Real Estate)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-foreground">
            Origination / SBA Fee (%)
          </label>
          <input
            type="number"
            min="0"
            max="10"
            step="0.25"
            value={originationFeePct}
            onChange={(e) => setOriginationFeePct(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 text-foreground">
            Extra Monthly Principal ($)
          </label>
          <input
            type="number"
            min="0"
            step="100"
            value={extraMonthlyPayment}
            onChange={(e) => setExtraMonthlyPayment(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Primary Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1">
          <span className="text-xs text-muted-foreground block">
            {loanType === 'interest-only' ? 'Monthly Interest Due' : 'Monthly Payment (P&I)'}
          </span>
          <div className="text-3xl font-extrabold font-mono text-primary">
            ${calculations.standardMonthlyPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-muted-foreground block">
            {extraMonthlyPayment > 0 ? `+ $${extraMonthlyPayment.toLocaleString()} extra principal` : 'Fixed regular installment'}
          </span>
        </div>

        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1">
          <span className="text-xs text-muted-foreground block">True Effective APR</span>
          <div className="text-3xl font-extrabold font-mono text-emerald-500">
            {calculations.trueApr.toFixed(2)}%
          </div>
          <span className="text-[11px] text-muted-foreground block">
            Stated rate: {rate.toFixed(2)}% + amortized fees
          </span>
        </div>

        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1">
          <span className="text-xs text-muted-foreground block">Total Interest Paid</span>
          <div className="text-3xl font-extrabold font-mono text-amber-500">
            ${calculations.totalInterestPaid.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-muted-foreground block">
            Over {Math.ceil(calculations.monthsToPayoff / 12)} years ({calculations.monthsToPayoff} months)
          </span>
        </div>

        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1">
          <span className="text-xs text-muted-foreground block">Total Loan Cost</span>
          <div className="text-3xl font-extrabold font-mono text-foreground">
            ${calculations.totalCostOfLoan.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-muted-foreground block">
            Disbursed: ${calculations.netDisbursed.toLocaleString('en-US', { maximumFractionDigits: 0 })} (Fee: ${calculations.upfrontFee.toLocaleString('en-US', { maximumFractionDigits: 0 })})
          </span>
        </div>
      </div>

      {/* Visual Composition Bar */}
      <div className="p-4 bg-surface-2/60 border border-border rounded-xl space-y-3">
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Total Out-of-Pocket Breakdown</span>
          <span>100% Repayment Share</span>
        </div>
        <div className="w-full h-3 rounded-full bg-surface-3 overflow-hidden flex">
          <div
            style={{ width: `${principalShare}%` }}
            className="bg-primary h-full transition-all duration-300"
            title={`Principal: ${principalShare.toFixed(1)}%`}
          />
          <div
            style={{ width: `${interestShare}%` }}
            className="bg-amber-500 h-full transition-all duration-300"
            title={`Interest: ${interestShare.toFixed(1)}%`}
          />
          <div
            style={{ width: `${feeShare}%` }}
            className="bg-emerald-500 h-full transition-all duration-300"
            title={`Origination Fees: ${feeShare.toFixed(1)}%`}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-muted-foreground">
              Principal: <strong className="text-foreground">${calculations.principal.toLocaleString()}</strong> ({principalShare.toFixed(1)}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-muted-foreground">
              Interest: <strong className="text-foreground">${calculations.totalInterestPaid.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong> ({interestShare.toFixed(1)}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-muted-foreground">
              Fees: <strong className="text-foreground">${calculations.upfrontFee.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong> ({feeShare.toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Collapsible Amortization Table */}
      <div className="border border-border rounded-xl overflow-hidden bg-surface-1">
        <div className="p-4 bg-surface-2/60 border-b border-border flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowSchedule(!showSchedule)}
            className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            {showSchedule ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span>Amortization Schedule</span>
            <span className="text-xs text-muted-foreground font-normal">
              ({scheduleView === 'yearly' ? `${calculations.yearlyRecords.length} Years` : `${calculations.monthlyRecords.length} Months`})
            </span>
          </button>

          {showSchedule && (
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg bg-surface-3 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setScheduleView('yearly')}
                  className={`px-2.5 py-1 rounded font-medium ${
                    scheduleView === 'yearly' ? 'bg-surface-1 text-foreground shadow-2xs' : 'text-muted-foreground'
                  }`}
                >
                  Yearly
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleView('monthly')}
                  className={`px-2.5 py-1 rounded font-medium ${
                    scheduleView === 'monthly' ? 'bg-surface-1 text-foreground shadow-2xs' : 'text-muted-foreground'
                  }`}
                >
                  Monthly
                </button>
              </div>

              <button
                type="button"
                onClick={copyScheduleCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-3 hover:bg-surface-2 text-xs font-medium text-foreground transition-colors border border-border"
              >
                {copiedSchedule ? <Check className="w-3.5 h-3.5 text-lime" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSchedule ? 'Copied CSV' : 'Export CSV'}</span>
              </button>
            </div>
          )}
        </div>

        {showSchedule && (
          <div className="overflow-x-auto max-h-96">
            <table className="w-full text-xs text-left">
              <thead className="bg-surface-2 text-muted-foreground uppercase font-mono sticky top-0 border-b border-border">
                <tr>
                  <th className="px-4 py-2.5">{scheduleView === 'yearly' ? 'Year' : 'Month'}</th>
                  <th className="px-4 py-2.5">Start Balance</th>
                  <th className="px-4 py-2.5">Payment</th>
                  <th className="px-4 py-2.5">Principal</th>
                  <th className="px-4 py-2.5">Interest</th>
                  <th className="px-4 py-2.5">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 font-mono">
                {scheduleView === 'yearly'
                  ? calculations.yearlyRecords.map((r) => (
                      <tr key={r.year} className="hover:bg-surface-2/40 transition-colors">
                        <td className="px-4 py-2.5 font-semibold text-foreground">Year {r.year}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">${r.startBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2.5 text-foreground">${r.totalPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2.5 text-emerald-500">${r.totalPrincipal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2.5 text-amber-500">${r.totalInterest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2.5 font-semibold text-foreground">${r.endBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      </tr>
                    ))
                  : calculations.monthlyRecords.map((r) => (
                      <tr key={r.month} className="hover:bg-surface-2/40 transition-colors">
                        <td className="px-4 py-2 text-muted-foreground font-mono">Mo {r.month}</td>
                        <td className="px-4 py-2 text-muted-foreground">${r.startBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2 text-foreground">${(r.scheduledPayment + r.extraPayment).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2 text-emerald-500">${r.principalPaid.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2 text-amber-500">${r.interestPaid.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-4 py-2 font-semibold text-foreground">${r.endBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- Freelance Rate & Hourly Rate Calculator ---------------- */
function FreelanceRateTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [targetIncome, setTargetIncome] = useState(100000)
  const [expenses, setExpenses] = useState(15000)
  const [weeksOff, setWeeksOff] = useState(4)
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(25)

  const workWeeks = 52 - weeksOff
  const annualBillableHours = workWeeks * billableHoursPerWeek
  const totalRevenueNeeded = targetIncome + expenses
  const requiredHourlyRate = annualBillableHours > 0 ? totalRevenueNeeded / annualBillableHours : 0
  const dayRate = requiredHourlyRate * (billableHoursPerWeek / 5)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Desired Net Income ($)</label>
          <input type="number" value={targetIncome} onChange={(e) => setTargetIncome(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Annual Overhead/Taxes ($)</label>
          <input type="number" value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Weeks Off / Vacation</label>
          <input type="number" value={weeksOff} onChange={(e) => setWeeksOff(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Billable Hours / Week</label>
          <input type="number" value={billableHoursPerWeek} onChange={(e) => setBillableHoursPerWeek(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Minimum Hourly Rate</span>
          <span className="text-3xl font-extrabold font-mono text-primary">${requiredHourlyRate.toFixed(2)}/hr</span>
          <span className="text-xs text-muted-foreground block mt-1">Based on {annualBillableHours} billable hours/year</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Estimated Day Rate</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">${dayRate.toFixed(2)}/day</span>
          <span className="text-xs text-muted-foreground block mt-1">Based on average daily billable hours</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Payroll & Overtime Pay ---------------- */
function PayrollTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [hourlyWage, setHourlyWage] = useState(25)
  const [regularHours, setRegularHours] = useState(40)
  const [overtimeHours, setOvertimeHours] = useState(10)

  const regPay = regularHours * hourlyWage
  const otWage = hourlyWage * 1.5
  const otPay = overtimeHours * otWage
  const grossPay = regPay + otPay

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Regular Hourly Wage ($)</label>
          <input type="number" value={hourlyWage} onChange={(e) => setHourlyWage(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Regular Hours (max 40)</label>
          <input type="number" value={regularHours} onChange={(e) => setRegularHours(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Overtime Hours (1.5x)</label>
          <input type="number" value={overtimeHours} onChange={(e) => setOvertimeHours(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Regular Pay</span>
          <span className="text-2xl font-bold font-mono text-foreground">${regPay.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Overtime Pay (at ${otWage.toFixed(2)}/hr)</span>
          <span className="text-2xl font-bold font-mono text-amber-500">${otPay.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Total Gross Paycheck</span>
          <span className="text-2xl font-bold font-mono text-emerald-500">${grossPay.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- True Employee Cost Calculator ---------------- */
function EmployeeCostTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [salary, setSalary] = useState(85000)
  const [benefits, setBenefits] = useState(8000) // health, dental
  const [retirementMatch, setRetirementMatch] = useState(4) // 4% 401k match
  const [overhead, setOverhead] = useState(5000) // equipment, software, desk

  const ficaTax = salary * 0.0765 // 7.65% Social Security & Medicare employer share
  const retirementAmount = (salary * retirementMatch) / 100
  const totalCost = salary + ficaTax + benefits + retirementAmount + overhead
  const multiplier = salary > 0 ? (totalCost / salary).toFixed(2) : '1.0'

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Base Salary ($)</label>
          <input type="number" value={salary} onChange={(e) => setSalary(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Health & Benefits ($)</label>
          <input type="number" value={benefits} onChange={(e) => setBenefits(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">401(k) Match (%)</label>
          <input type="number" value={retirementMatch} onChange={(e) => setRetirementMatch(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Equipment & Overhead ($)</label>
          <input type="number" value={overhead} onChange={(e) => setOverhead(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Total True Cost to Business</span>
          <span className="text-3xl font-extrabold font-mono text-primary">${totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          <span className="text-xs text-muted-foreground block mt-1">Includes FICA employer tax: ${ficaTax.toFixed(0)}</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Cost Multiplier</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">{multiplier}×</span>
          <span className="text-xs text-muted-foreground block mt-1">Every $1 in salary costs ${multiplier} in total overhead</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Growth & Pricing Tools ---------------- */
function GrowthPricingTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [currentVal, setCurrentVal] = useState(100)
  const [newVal, setNewVal] = useState(120)

  const diff = newVal - currentVal
  const percentChange = currentVal > 0 ? (diff / currentVal) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Initial / Current Value ($)</label>
          <input type="number" value={currentVal} onChange={(e) => setCurrentVal(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">New / Target Value ($)</label>
          <input type="number" value={newVal} onChange={(e) => setNewVal(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Absolute Difference</span>
          <span className={`text-3xl font-bold font-mono ${diff >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {diff >= 0 ? `+$${diff.toFixed(2)}` : `-$${Math.abs(diff).toFixed(2)}`}
          </span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Percentage Growth</span>
          <span className={`text-3xl font-bold font-mono ${percentChange >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {percentChange >= 0 ? `+${percentChange.toFixed(2)}%` : `${percentChange.toFixed(2)}%`}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- P&L, Inventory, Shipping ---------------- */
function FinancialOperationsTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [revenue, setRevenue] = useState(150000)
  const [cogs, setCogs] = useState(60000)
  const [opex, setOpex] = useState(45000)

  const grossProfit = revenue - cogs
  const netIncome = grossProfit - opex
  const netMargin = revenue > 0 ? (netIncome / revenue) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Total Revenue ($)</label>
          <input type="number" value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Cost of Goods Sold (COGS) ($)</label>
          <input type="number" value={cogs} onChange={(e) => setCogs(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Operating Expenses (OPEX) ($)</label>
          <input type="number" value={opex} onChange={(e) => setOpex(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Gross Profit</span>
          <span className="text-2xl font-bold font-mono text-foreground">${grossProfit.toLocaleString()}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Net Operating Income</span>
          <span className={`text-2xl font-bold font-mono ${netIncome >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            ${netIncome.toLocaleString()}
          </span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Net Profit Margin</span>
          <span className="text-2xl font-bold font-mono text-primary">{netMargin.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Email Signature Generator ---------------- */
function EmailSignatureTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [name, setName] = useState('Taylor Brooks')
  const [title, setTitle] = useState('VP of Product Engineering')
  const [company, setCompany] = useState('Apex Technologies')
  const [phone, setPhone] = useState('+1 (555) 234-5678')
  const [email, setEmail] = useState('taylor.brooks@apextech.io')
  const [website, setWebsite] = useState('https://apextech.io')

  const signatureHtml = `<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: 14px; color: #333333;">
  <tr>
    <td style="padding-right: 16px; border-right: 2px solid #2563eb;">
      <div style="font-weight: bold; font-size: 16px; color: #111827;">${name}</div>
      <div style="color: #4b5563; font-size: 13px;">${title}</div>
      <div style="font-weight: 600; color: #2563eb; font-size: 13px;">${company}</div>
    </td>
    <td style="padding-left: 16px;">
      <div style="font-size: 13px; color: #4b5563;"><strong>Tel:</strong> ${phone}</div>
      <div style="font-size: 13px; color: #4b5563;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></div>
      <div style="font-size: 13px; color: #4b5563;"><strong>Web:</strong> <a href="${website}" style="color: #2563eb; text-decoration: none;">${website}</a></div>
    </td>
  </tr>
</table>`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Job Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">Company</label>
            <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Phone</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Website</label>
            <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 bg-surface-2 border border-border rounded-xl">
        <div>
          <span className="text-xs font-semibold uppercase text-muted-foreground block mb-4">Email Signature Preview</span>
          <div className="p-4 bg-white rounded-lg shadow-sm" dangerouslySetInnerHTML={{ __html: signatureHtml }} />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => onCopy(signatureHtml)}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy HTML Signature
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Business Letter & Meeting Agenda ---------------- */
function BusinessDocsTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [content, setContent] = useState(
    mode === 'meeting-agenda'
      ? `MEETING AGENDA: Q4 Strategic Planning
Date: October 20, 2026 | Time: 10:00 AM - 11:30 AM EST
Attendees: Executive Team, Product Leads

1. Welcome & Review of Q3 Objectives (15 min)
2. Product Roadmap & Engineering Milestones (30 min)
3. Budget Allocations & Headcount Planning (30 min)
4. Action Items & Next Steps (15 min)`
      : `October 19, 2026

Acme Corporation
100 Tech Boulevard, Suite 400
Austin, TX 78701

Dear Client,

Thank you for your partnership throughout the past fiscal quarter. We are writing to formally confirm our upcoming project milestone schedule beginning next month.

Please review the attached project scope and let us know if you require any adjustments prior to kickoff.

Sincerely,
Operations Management
TTech Solutions`
  )

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium">{mode === 'meeting-agenda' ? 'Meeting Agenda Outline' : 'Formal Business Letter'}</label>
        <button
          onClick={() => onCopy(content)}
          className="px-3 py-1.5 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Document
        </button>
      </div>

      <textarea
        rows={12}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full bg-surface-2 border border-border rounded-lg p-4 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary leading-relaxed"
      />
    </div>
  )
}

/* ---------------- Money Counter & Cash Register Calculator ---------------- */
interface DenominationItem {
  label: string
  value: number
  type: 'bill' | 'coin'
}

const CURRENCIES: Record<string, { symbol: string; name: string; denominations: DenominationItem[] }> = {
  USD: {
    symbol: '$',
    name: 'US Dollar',
    denominations: [
      { label: '$100 Bill', value: 100, type: 'bill' },
      { label: '$50 Bill', value: 50, type: 'bill' },
      { label: '$20 Bill', value: 20, type: 'bill' },
      { label: '$10 Bill', value: 10, type: 'bill' },
      { label: '$5 Bill', value: 5, type: 'bill' },
      { label: '$2 Bill', value: 2, type: 'bill' },
      { label: '$1 Bill', value: 1, type: 'bill' },
      { label: '$1.00 Coin', value: 1.0, type: 'coin' },
      { label: '$0.50 Half Dollar', value: 0.5, type: 'coin' },
      { label: '$0.25 Quarter', value: 0.25, type: 'coin' },
      { label: '$0.10 Dime', value: 0.1, type: 'coin' },
      { label: '$0.05 Nickel', value: 0.05, type: 'coin' },
      { label: '$0.01 Penny', value: 0.01, type: 'coin' }
    ]
  },
  EUR: {
    symbol: '€',
    name: 'Euro',
    denominations: [
      { label: '€200 Note', value: 200, type: 'bill' },
      { label: '€100 Note', value: 100, type: 'bill' },
      { label: '€50 Note', value: 50, type: 'bill' },
      { label: '€20 Note', value: 20, type: 'bill' },
      { label: '€10 Note', value: 10, type: 'bill' },
      { label: '€5 Note', value: 5, type: 'bill' },
      { label: '€2 Coin', value: 2, type: 'coin' },
      { label: '€1 Coin', value: 1, type: 'coin' },
      { label: '€0.50 Coin', value: 0.5, type: 'coin' },
      { label: '€0.20 Coin', value: 0.2, type: 'coin' },
      { label: '€0.10 Coin', value: 0.1, type: 'coin' },
      { label: '€0.05 Coin', value: 0.05, type: 'coin' },
      { label: '€0.02 Coin', value: 0.02, type: 'coin' },
      { label: '€0.01 Coin', value: 0.01, type: 'coin' }
    ]
  },
  GBP: {
    symbol: '£',
    name: 'British Pound',
    denominations: [
      { label: '£50 Note', value: 50, type: 'bill' },
      { label: '£20 Note', value: 20, type: 'bill' },
      { label: '£10 Note', value: 10, type: 'bill' },
      { label: '£5 Note', value: 5, type: 'bill' },
      { label: '£2 Coin', value: 2, type: 'coin' },
      { label: '£1 Coin', value: 1, type: 'coin' },
      { label: '50p Coin', value: 0.5, type: 'coin' },
      { label: '20p Coin', value: 0.2, type: 'coin' },
      { label: '10p Coin', value: 0.1, type: 'coin' },
      { label: '5p Coin', value: 0.05, type: 'coin' },
      { label: '2p Coin', value: 0.02, type: 'coin' },
      { label: '1p Coin', value: 0.01, type: 'coin' }
    ]
  },
  CAD: {
    symbol: '$',
    name: 'Canadian Dollar',
    denominations: [
      { label: '$100 Note', value: 100, type: 'bill' },
      { label: '$50 Note', value: 50, type: 'bill' },
      { label: '$20 Note', value: 20, type: 'bill' },
      { label: '$10 Note', value: 10, type: 'bill' },
      { label: '$5 Note', value: 5, type: 'bill' },
      { label: '$2 Toonie', value: 2, type: 'coin' },
      { label: '$1 Loonie', value: 1, type: 'coin' },
      { label: '25¢ Quarter', value: 0.25, type: 'coin' },
      { label: '10¢ Dime', value: 0.1, type: 'coin' },
      { label: '5¢ Nickel', value: 0.05, type: 'coin' }
    ]
  },
  AUD: {
    symbol: '$',
    name: 'Australian Dollar',
    denominations: [
      { label: '$100 Note', value: 100, type: 'bill' },
      { label: '$50 Note', value: 50, type: 'bill' },
      { label: '$20 Note', value: 20, type: 'bill' },
      { label: '$10 Note', value: 10, type: 'bill' },
      { label: '$5 Note', value: 5, type: 'bill' },
      { label: '$2 Coin', value: 2, type: 'coin' },
      { label: '$1 Coin', value: 1, type: 'coin' },
      { label: '50¢ Coin', value: 0.5, type: 'coin' },
      { label: '20¢ Coin', value: 0.2, type: 'coin' },
      { label: '10¢ Coin', value: 0.1, type: 'coin' },
      { label: '5¢ Coin', value: 0.05, type: 'coin' }
    ]
  },
  INR: {
    symbol: '₹',
    name: 'Indian Rupee',
    denominations: [
      { label: '₹500 Note', value: 500, type: 'bill' },
      { label: '₹200 Note', value: 200, type: 'bill' },
      { label: '₹100 Note', value: 100, type: 'bill' },
      { label: '₹50 Note', value: 50, type: 'bill' },
      { label: '₹20 Note', value: 20, type: 'bill' },
      { label: '₹10 Note', value: 10, type: 'bill' },
      { label: '₹20 Coin', value: 20, type: 'coin' },
      { label: '₹10 Coin', value: 10, type: 'coin' },
      { label: '₹5 Coin', value: 5, type: 'coin' },
      { label: '₹2 Coin', value: 2, type: 'coin' },
      { label: '₹1 Coin', value: 1, type: 'coin' }
    ]
  },
  BDT: {
    symbol: '৳',
    name: 'Bangladeshi Taka',
    denominations: [
      { label: '৳1000 Note', value: 1000, type: 'bill' },
      { label: '৳500 Note', value: 500, type: 'bill' },
      { label: '৳200 Note', value: 200, type: 'bill' },
      { label: '৳100 Note', value: 100, type: 'bill' },
      { label: '৳50 Note', value: 50, type: 'bill' },
      { label: '৳20 Note', value: 20, type: 'bill' },
      { label: '৳10 Note', value: 10, type: 'bill' },
      { label: '৳5 Note', value: 5, type: 'bill' },
      { label: '৳5 Coin', value: 5, type: 'coin' },
      { label: '৳2 Coin', value: 2, type: 'coin' },
      { label: '৳1 Coin', value: 1, type: 'coin' }
    ]
  }
}

function MoneyCounterTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [currency, setCurrency] = useState('USD')
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [floatAmount, setFloatAmount] = useState('150')
  const [expectedSales, setExpectedSales] = useState('1250')

  const currentConfig = CURRENCIES[currency] || CURRENCIES.USD

  const handleCountChange = (valStr: string, label: string) => {
    const qty = parseInt(valStr, 10)
    setCounts(prev => ({
      ...prev,
      [label]: isNaN(qty) ? 0 : Math.max(0, qty)
    }))
  }

  const incrementCount = (label: string, delta: number) => {
    setCounts(prev => ({
      ...prev,
      [label]: Math.max(0, (prev[label] || 0) + delta)
    }))
  }

  const handleReset = () => {
    setCounts({})
  }

  const totalBillsCount = currentConfig.denominations
    .filter(d => d.type === 'bill')
    .reduce((sum, d) => sum + (counts[d.label] || 0), 0)

  const totalCoinsCount = currentConfig.denominations
    .filter(d => d.type === 'coin')
    .reduce((sum, d) => sum + (counts[d.label] || 0), 0)

  const totalCash = currentConfig.denominations.reduce((sum, d) => {
    return sum + (counts[d.label] || 0) * d.value
  }, 0)

  const floatVal = parseFloat(floatAmount) || 0
  const expectedSalesVal = parseFloat(expectedSales) || 0
  const netDeposit = Math.max(0, totalCash - floatVal)
  const variance = totalCash - (floatVal + expectedSalesVal)

  const sym = currentConfig.symbol

  const copyReceipt = () => {
    const lines = [
      `===============================`,
      `  CASH REGISTER TALLY SLIP     `,
      `  Currency: ${currentConfig.name} (${currency}) `,
      `  Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()} `,
      `===============================`,
      `DENOMINATIONS:`
    ]

    currentConfig.denominations.forEach(d => {
      const qty = counts[d.label] || 0
      if (qty > 0) {
        lines.push(`  ${d.label.padEnd(18)} x ${String(qty).padStart(4)} = ${sym}${(qty * d.value).toFixed(2)}`)
      }
    })

    lines.push(`-------------------------------`)
    lines.push(`Total Bills Counted:   ${totalBillsCount}`)
    lines.push(`Total Coins Counted:   ${totalCoinsCount}`)
    lines.push(`TOTAL CASH IN DRAWER:  ${sym}${totalCash.toFixed(2)}`)
    lines.push(`Opening Drawer Float: -${sym}${floatVal.toFixed(2)}`)
    lines.push(`NET BANK DEPOSIT:      ${sym}${netDeposit.toFixed(2)}`)
    if (expectedSalesVal > 0) {
      lines.push(`Target / Expected Sales:${sym}${expectedSalesVal.toFixed(2)}`)
      lines.push(`Variance (Over/Short): ${variance >= 0 ? '+' : '-'}${sym}${Math.abs(variance).toFixed(2)} (${variance >= 0 ? 'BALANCED/OVER' : 'SHORT'})`)
    }
    lines.push(`===============================`)
    lines.push(`Counted on TTech (https://www.ttech.bond/tools/money-counter)`)

    onCopy(lines.join('\n'))
  }

  const printSlip = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-zinc-400">Select Currency:</label>
          <select
            value={currency}
            onChange={e => {
              setCurrency(e.target.value)
              setCounts({})
            }}
            className="p-2 rounded-xl bg-[#000000] border border-[#222222] text-white text-xs focus:outline-none focus:border-[#a7f432]"
          >
            {Object.entries(CURRENCIES).map(([k, c]) => (
              <option key={k} value={k}>
                {c.symbol} - {c.name} ({k})
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-[#222222] bg-[#111111] text-zinc-300 text-xs hover:text-white flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </button>
          <button
            type="button"
            onClick={copyReceipt}
            className="px-3 py-1.5 rounded-lg bg-[#a7f432] text-black font-semibold text-xs hover:opacity-90 flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Slip' : 'Copy Slip'}
          </button>
          <button
            type="button"
            onClick={printSlip}
            className="px-3 py-1.5 rounded-lg border border-[#222222] bg-[#111111] text-zinc-300 text-xs hover:text-white flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
        </div>
      </div>

      {/* Main Totals KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-4 rounded-xl bg-[#0f1f16]/60 border border-[#a7f432]/40">
          <span className="text-zinc-500 block text-[10px] uppercase font-bold">Total Cash in Drawer</span>
          <div className="text-2xl font-extrabold text-[#a7f432]">
            {sym}{totalCash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-zinc-500 text-[10px] block mt-0.5">{totalBillsCount} bills • {totalCoinsCount} coins</span>
        </div>

        <div className="p-4 rounded-xl bg-[#000000] border border-[#222222]">
          <span className="text-zinc-500 block text-[10px] uppercase font-bold">Opening Drawer Float</span>
          <div className="relative mt-1">
            <span className="absolute left-2.5 top-1.5 text-zinc-500 font-mono text-xs">{sym}</span>
            <input
              type="number"
              min="0"
              value={floatAmount}
              onChange={e => setFloatAmount(e.target.value)}
              className="w-full pl-6 pr-2 py-1 bg-[#111111] border border-[#282828] rounded-lg text-white font-mono text-sm focus:outline-none focus:border-[#a7f432]"
            />
          </div>
          <span className="text-zinc-500 text-[10px] block mt-1">Deducted from deposit</span>
        </div>

        <div className="p-4 rounded-xl bg-[#000000] border border-[#222222]">
          <span className="text-zinc-500 block text-[10px] uppercase font-bold">Net Cash Bank Deposit</span>
          <div className="text-2xl font-extrabold text-white mt-1">
            {sym}{netDeposit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-zinc-500 text-[10px] block mt-0.5">Total cash minus float</span>
        </div>

        <div className={`p-4 rounded-xl border ${variance === 0 && totalCash > 0 ? 'bg-emerald-950/30 border-emerald-500/40' : variance < 0 ? 'bg-red-950/30 border-red-500/40' : 'bg-[#000000] border-[#222222]'}`}>
          <span className="text-zinc-500 block text-[10px] uppercase font-bold">Register Variance</span>
          <div className={`text-2xl font-extrabold mt-1 ${variance > 0 ? 'text-[#a7f432]' : variance < 0 ? 'text-red-400' : 'text-zinc-300'}`}>
            {variance >= 0 ? '+' : '-'}{sym}{Math.abs(variance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className={`text-[10px] block mt-0.5 ${variance === 0 ? 'text-[#a7f432]' : variance < 0 ? 'text-red-400' : 'text-[#a7f432]'}`}>
            {variance === 0 && totalCash > 0 ? '✓ Balanced Register' : variance < 0 ? '⚠️ Cash Shortage' : variance > 0 ? '✓ Cash Over' : 'Awaiting expected sales'}
          </span>
        </div>
      </div>

      {/* Denominations Grids */}
      <div className="space-y-4">
        {/* Bills Section */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Paper Currency &amp; Banknotes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {currentConfig.denominations.filter(d => d.type === 'bill').map(d => {
              const qty = counts[d.label] || 0
              const subtotal = qty * d.value
              return (
                <div key={d.label} className="p-2.5 rounded-xl bg-[#000000] border border-[#222222] flex items-center justify-between gap-2 hover:border-[#333333] transition-colors">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block">{d.label}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Subtotal: <strong className={subtotal > 0 ? 'text-[#a7f432]' : 'text-zinc-400'}>{sym}{subtotal.toFixed(2)}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, -1)}
                      className="w-6 h-6 rounded bg-[#111111] border border-[#282828] text-zinc-300 hover:text-white flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={counts[d.label] ?? ''}
                      placeholder="0"
                      onChange={e => handleCountChange(e.target.value, d.label)}
                      className="w-14 p-1 rounded bg-[#111111] border border-[#282828] text-center font-mono text-xs text-white focus:outline-none focus:border-[#a7f432]"
                    />
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, 1)}
                      className="w-6 h-6 rounded bg-[#111111] border border-[#282828] text-zinc-300 hover:text-white flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, 10)}
                      className="px-1.5 h-6 rounded bg-[#161616] border border-[#282828] text-zinc-400 hover:text-[#a7f432] text-[10px] font-mono"
                    >
                      +10
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Coins Section */}
        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Coins &amp; Loose Change</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {currentConfig.denominations.filter(d => d.type === 'coin').map(d => {
              const qty = counts[d.label] || 0
              const subtotal = qty * d.value
              return (
                <div key={d.label} className="p-2.5 rounded-xl bg-[#000000] border border-[#222222] flex items-center justify-between gap-2 hover:border-[#333333] transition-colors">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block">{d.label}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Subtotal: <strong className={subtotal > 0 ? 'text-[#a7f432]' : 'text-zinc-400'}>{sym}{subtotal.toFixed(2)}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, -1)}
                      className="w-6 h-6 rounded bg-[#111111] border border-[#282828] text-zinc-300 hover:text-white flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={counts[d.label] ?? ''}
                      placeholder="0"
                      onChange={e => handleCountChange(e.target.value, d.label)}
                      className="w-14 p-1 rounded bg-[#111111] border border-[#282828] text-center font-mono text-xs text-white focus:outline-none focus:border-[#a7f432]"
                    />
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, 1)}
                      className="w-6 h-6 rounded bg-[#111111] border border-[#282828] text-zinc-300 hover:text-white flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => incrementCount(d.label, 25)}
                      className="px-1.5 h-6 rounded bg-[#161616] border border-[#282828] text-zinc-400 hover:text-[#a7f432] text-[10px] font-mono"
                    >
                      +25
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

