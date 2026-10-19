'use client'

import React, { useState } from 'react'
import {
  FileText, DollarSign, Printer, Plus, Trash2, Copy, Check,
  Calculator, PieChart, Users, TrendingUp, Mail, Calendar, Briefcase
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
function BusinessLoanTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [loanAmount, setLoanAmount] = useState(50000)
  const [rate, setRate] = useState(7.5)
  const [termYears, setTermYears] = useState(5)

  const monthlyRate = rate / 100 / 12
  const numPayments = termYears * 12
  const monthlyPayment = monthlyRate > 0
    ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) / (Math.pow(1 + monthlyRate, numPayments) - 1)
    : loanAmount / numPayments
  const totalPayment = monthlyPayment * numPayments
  const totalInterest = totalPayment - loanAmount

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Loan Principal ($)</label>
          <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Annual Interest Rate (%)</label>
          <input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Loan Term (Years)</label>
          <input type="number" value={termYears} onChange={(e) => setTermYears(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Monthly Payment</span>
          <span className="text-2xl font-bold font-mono text-primary">${monthlyPayment.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Total Interest Paid</span>
          <span className="text-2xl font-bold font-mono text-amber-500">${totalInterest.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Total Cost of Loan</span>
          <span className="text-2xl font-bold font-mono text-foreground">${totalPayment.toFixed(2)}</span>
        </div>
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

