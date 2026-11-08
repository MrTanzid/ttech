'use client'

import React, { useState, useMemo } from 'react'
import {
  DollarSign, Users, Fuel, Home, ShoppingCart, Dog, CheckSquare,
  Sparkles, Plus, Trash2, Copy, Check, Utensils, Zap, Paintbrush, Box,
  Truck, Package, MapPin, Calendar, ArrowRight, Clock, ShieldAlert, Layers
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { useToolUrlState } from '@/lib/hooks/useToolUrlState'

export function EverydayEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Bill Split & Tip */}
      {subType === 'split-bill' && <SplitBillTool onCopy={copyToClipboard} copied={copied} />}

      {/* Grocery Unit Price Comparison */}
      {subType === 'grocery-unit-price' && <GroceryUnitPriceTool onCopy={copyToClipboard} copied={copied} />}

      {/* Fuel Cost & Gas Mileage */}
      {(subType === 'fuel-cost' || subType === 'gas-mileage' || subType === 'trip-cost') && (
        <FuelCostTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Rent Split & Rent Affordability */}
      {(subType === 'rent-split' || subType === 'rent-affordability') && (
        <RentTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Home Renovation: Paint, Flooring, Concrete, Mulch, Soil, Wallpaper, Room Area */}
      {(subType === 'paint-calc' || subType === 'flooring-calc' || subType === 'concrete-calc' || subType === 'mulch-calc' || subType === 'soil-calc' || subType === 'wallpaper-calc' || subType === 'room-area' || subType === 'furniture-fit') && (
        <HomeImprovementTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Recipe Scaler & Cooking Timer */}
      {(subType === 'recipe-scale' || subType === 'recipe-convert' || subType === 'cooking-timer') && (
        <RecipeScalerTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Pet Age: Dog & Cat Years */}
      {(subType === 'pet-age' || subType === 'dog-age' || subType === 'cat-age') && (
        <PetAgeTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Moving Cost Calculator */}
      {subType === 'moving-cost' && <MovingCostTool onCopy={copyToClipboard} copied={copied} />}

      {/* Budgets & Checklists: Travel, Wedding, Packing */}
      {(subType === 'travel-budget' || subType === 'packing-checklist' || subType === 'wedding-budget' || subType === 'event-budget' || subType === 'gift-budget' || subType === 'household-budget' || subType === 'chore-schedule' || subType === 'electricity-cost' || subType === 'water-bill') && (
        <LifestylePlanningTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- Split Bill & Tip Calculator ---------------- */
function SplitBillTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [bill, setBill] = useState(120)
  const [tipPercent, setTipPercent] = useState(18)
  const [people, setPeople] = useState(3)

  const tipAmount = (bill * tipPercent) / 100
  const total = bill + tipAmount
  const perPerson = people > 0 ? total / people : 0
  const tipPerPerson = people > 0 ? tipAmount / people : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Total Bill Amount ($)</label>
          <input
            type="number"
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Tip Percentage (%)</label>
          <div className="flex gap-1">
            {[15, 18, 20, 25].map((t) => (
              <button
                key={t}
                onClick={() => setTipPercent(t)}
                className={`flex-1 py-2 text-xs font-bold rounded ${tipPercent === t ? 'bg-primary text-primary-foreground' : 'bg-surface-2'}`}
              >
                {t}%
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Number of People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Each Person Pays</span>
          <span className="text-3xl font-extrabold font-mono text-primary">${perPerson.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground block mt-1">Includes ${tipPerPerson.toFixed(2)} tip</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Total Tip</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">${tipAmount.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground block mt-1">{tipPercent}% tip on ${bill.toFixed(2)}</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Grand Total</span>
          <span className="text-3xl font-extrabold font-mono text-foreground">${total.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground block mt-1">Bill + Total Tip</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Grocery Unit Price Tool ---------------- */
function GroceryUnitPriceTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [priceA, setPriceA] = useState(4.99)
  const [sizeA, setSizeA] = useState(16) // oz
  const [priceB, setPriceB] = useState(7.49)
  const [sizeB, setSizeB] = useState(28) // oz

  const unitPriceA = sizeA > 0 ? priceA / sizeA : 0
  const unitPriceB = sizeB > 0 ? priceB / sizeB : 0

  const isACheaper = unitPriceA < unitPriceB
  const diffPercent = Math.abs(((unitPriceA - unitPriceB) / Math.max(unitPriceA, unitPriceB)) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-xl border ${isACheaper ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-border bg-surface-2'}`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-sm">Item Option A</h3>
            {isACheaper && <span className="text-xs font-bold bg-emerald-500 text-white px-2 py-0.5 rounded">BETTER VALUE ({diffPercent}% cheaper)</span>}
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Price ($)</label>
              <input type="number" step="0.01" value={priceA} onChange={(e) => setPriceA(Number(e.target.value))} className="w-full bg-surface-1 border border-border rounded px-3 py-1.5 text-sm font-mono" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Size (oz / units)</label>
              <input type="number" value={sizeA} onChange={(e) => setSizeA(Number(e.target.value))} className="w-full bg-surface-1 border border-border rounded px-3 py-1.5 text-sm font-mono" />
            </div>
          </div>
          <div className="text-center font-mono">
            <span className="text-2xl font-bold text-foreground">${unitPriceA.toFixed(3)}</span>
            <span className="text-xs text-muted-foreground block">per unit / oz</span>
          </div>
        </div>

        <div className={`p-6 rounded-xl border ${!isACheaper ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-border bg-surface-2'}`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-sm">Item Option B</h3>
            {!isACheaper && <span className="text-xs font-bold bg-emerald-500 text-white px-2 py-0.5 rounded">BETTER VALUE ({diffPercent}% cheaper)</span>}
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Price ($)</label>
              <input type="number" step="0.01" value={priceB} onChange={(e) => setPriceB(Number(e.target.value))} className="w-full bg-surface-1 border border-border rounded px-3 py-1.5 text-sm font-mono" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Size (oz / units)</label>
              <input type="number" value={sizeB} onChange={(e) => setSizeB(Number(e.target.value))} className="w-full bg-surface-1 border border-border rounded px-3 py-1.5 text-sm font-mono" />
            </div>
          </div>
          <div className="text-center font-mono">
            <span className="text-2xl font-bold text-foreground">${unitPriceB.toFixed(3)}</span>
            <span className="text-xs text-muted-foreground block">per unit / oz</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Fuel Cost & Gas Mileage ---------------- */
function FuelCostTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [distance, setDistance] = useState(350)
  const [mpg, setMpg] = useState(28)
  const [gasPrice, setGasPrice] = useState(3.45)

  const gallons = mpg > 0 ? distance / mpg : 0
  const totalCost = gallons * gasPrice
  const costPerMile = distance > 0 ? totalCost / distance : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Trip Distance (Miles)</label>
          <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Vehicle Gas Mileage (MPG)</label>
          <input type="number" value={mpg} onChange={(e) => setMpg(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Gas Price ($ / Gallon)</label>
          <input type="number" step="0.01" value={gasPrice} onChange={(e) => setGasPrice(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Estimated Fuel Cost</span>
          <span className="text-3xl font-extrabold font-mono text-primary">${totalCost.toFixed(2)}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Gallons Needed</span>
          <span className="text-3xl font-extrabold font-mono text-amber-500">{gallons.toFixed(1)} gal</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Cost Per Mile</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">${costPerMile.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Rent Split & Affordability ---------------- */
function RentTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [income, setIncome] = useState(75000)

  // 30% rule: Monthly rent <= (Gross Annual / 12) * 0.30
  // 40x rule: Annual Income / 40
  const maxRent30 = (income / 12) * 0.30
  const maxRent40x = income / 40

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-medium mb-1">Gross Annual Income ($)</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">30% Rule Recommendation</span>
          <span className="text-3xl font-extrabold font-mono text-primary">${maxRent30.toFixed(0)}/mo</span>
          <span className="text-xs text-muted-foreground block mt-1">Financial advisors recommend spending ≤ 30% of gross pay</span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Landlord 40× Income Rule</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-500">${maxRent40x.toFixed(0)}/mo</span>
          <span className="text-xs text-muted-foreground block mt-1">Maximum rent most US property management firms approve</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Home Improvement: Paint, Flooring, Concrete, Mulch ---------------- */
function HomeImprovementTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [length, setLength] = useState(14)
  const [width, setWidth] = useState(12)
  const [height, setHeight] = useState(9) // for paint walls
  const [depthInches, setDepthInches] = useState(3) // for mulch/soil/concrete

  const floorArea = length * width

  // Paint calculation: wall perimeter * height minus standard doors/windows (~40 sqft)
  const wallArea = Math.max(0, (2 * (length + width) * height) - 40)
  const gallonsNeeded = Math.ceil(wallArea / 350) // ~350 sq ft/gal

  // Flooring boxes: 10% waste buffer, ~20 sq ft per box
  const totalFlooringSqFt = floorArea * 1.10
  const boxesNeeded = Math.ceil(totalFlooringSqFt / 20)

  // Concrete / Mulch: cubic yards = (Length * Width * (Depth / 12)) / 27
  const cubicYards = ((length * width * (depthInches / 12)) / 27)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Length (Feet)</label>
          <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Width (Feet)</label>
          <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        {(mode === 'paint-calc' || mode === 'wallpaper-calc') && (
          <div>
            <label className="block text-xs font-medium mb-1">Ceiling Height (Feet)</label>
            <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
          </div>
        )}
        {(mode === 'concrete-calc' || mode === 'mulch-calc' || mode === 'soil-calc') && (
          <div>
            <label className="block text-xs font-medium mb-1">Depth / Thickness (Inches)</label>
            <input type="number" value={depthInches} onChange={(e) => setDepthInches(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
          <span className="text-xs text-muted-foreground block mb-1">Floor Area</span>
          <span className="text-2xl font-bold font-mono text-foreground">{floorArea} sq ft</span>
        </div>

        {mode === 'paint-calc' && (
          <>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Wall Surface Area</span>
              <span className="text-2xl font-bold font-mono text-foreground">{wallArea} sq ft</span>
            </div>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Paint Required</span>
              <span className="text-2xl font-bold font-mono text-primary">{gallonsNeeded} Gallons</span>
              <span className="text-[11px] text-muted-foreground block mt-1">(1 coat @ ~350 sq ft/gal)</span>
            </div>
          </>
        )}

        {(mode === 'flooring-calc' || mode === 'room-area') && (
          <>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Area + 10% Waste</span>
              <span className="text-2xl font-bold font-mono text-foreground">{totalFlooringSqFt.toFixed(1)} sq ft</span>
            </div>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Boxes to Order</span>
              <span className="text-2xl font-bold font-mono text-primary">{boxesNeeded} Boxes</span>
              <span className="text-[11px] text-muted-foreground block mt-1">Assuming ~20 sq ft/box</span>
            </div>
          </>
        )}

        {(mode === 'concrete-calc' || mode === 'mulch-calc' || mode === 'soil-calc') && (
          <>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Volume</span>
              <span className="text-2xl font-bold font-mono text-primary">{cubicYards.toFixed(2)} cu yards</span>
            </div>
            <div className="p-4 bg-surface-2 border border-border rounded-xl text-center">
              <span className="text-xs text-muted-foreground block mb-1">Estimated Bags</span>
              <span className="text-2xl font-bold font-mono text-emerald-500">
                {mode === 'concrete-calc' ? `${Math.ceil(cubicYards * 45)} (80-lb bags)` : `${Math.ceil(cubicYards * 13.5)} (2-cu-ft bags)`}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/* ---------------- Recipe Scaler Tool ---------------- */
function RecipeScalerTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const { values, setParam } = useToolUrlState({
    servings: '4',
    targetServings: '6'
  })

  const originalServings = Math.max(1, parseInt(values.servings) || 4)
  const desiredServings = Math.max(1, parseInt(values.targetServings) || 6)
  const [ingredients, setIngredients] = useState([
    { id: '1', name: 'All-Purpose Flour', amount: 2, unit: 'cups' },
    { id: '2', name: 'Granulated Sugar', amount: 1, unit: 'cup' },
    { id: '3', name: 'Baking Powder', amount: 2, unit: 'tsp' },
    { id: '4', name: 'Whole Milk', amount: 1.5, unit: 'cups' }
  ])

  const scaleFactor = originalServings > 0 ? desiredServings / originalServings : 1

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Original Servings</label>
          <input
            type="number"
            min="1"
            value={values.servings}
            onChange={(e) => setParam('servings', e.target.value)}
            className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Desired Servings</label>
          <input
            type="number"
            min="1"
            value={values.targetServings}
            onChange={(e) => setParam('targetServings', e.target.value)}
            className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono"
          />
        </div>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <span className="text-xs font-semibold uppercase text-muted-foreground block mb-3">
          Scaled Ingredients (Multiplier: {scaleFactor.toFixed(2)}×)
        </span>
        <div className="space-y-2">
          {ingredients.map((ing) => (
            <div key={ing.id} className="p-2.5 bg-surface-1 border border-border rounded-lg flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{ing.name}</span>
              <span className="font-mono font-bold text-primary">
                {(ing.amount * scaleFactor).toFixed(2).replace(/\.00$/, '')} {ing.unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Pet Age (Dog & Cat) Tool ---------------- */
function PetAgeTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog')
  const [dogSize, setDogSize] = useState<'small' | 'medium' | 'large'>('medium')
  const [ageYears, setAgeYears] = useState(4)

  // Standard AVMA formula:
  // Cat: 1st yr = 15, 2nd yr = 9 (24), each year after = 4
  // Dog: 1st yr = 15, 2nd yr = 9 (24), then 4-5 yrs for small, 5-6 for med, 6-7 for large
  let humanYears = 0
  if (petType === 'cat') {
    if (ageYears <= 1) humanYears = 15
    else if (ageYears <= 2) humanYears = 24
    else humanYears = 24 + (ageYears - 2) * 4
  } else {
    const rate = dogSize === 'small' ? 4 : dogSize === 'medium' ? 5 : 7
    if (ageYears <= 1) humanYears = 15
    else if (ageYears <= 2) humanYears = 24
    else humanYears = 24 + (ageYears - 2) * rate
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Pet Type</label>
          <select value={petType} onChange={(e) => setPetType(e.target.value as any)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
          </select>
        </div>
        {petType === 'dog' && (
          <div>
            <label className="block text-xs font-medium mb-1">Dog Size</label>
            <select value={dogSize} onChange={(e) => setDogSize(e.target.value as any)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
              <option value="small">Small (&lt; 20 lbs)</option>
              <option value="medium">Medium (21 to 50 lbs)</option>
              <option value="large">Large (&gt; 50 lbs)</option>
            </select>
          </div>
        )}
        <div>
          <label className="block text-xs font-medium mb-1">Age in Calendar Years</label>
          <input type="number" min="0" max="25" value={ageYears} onChange={(e) => setAgeYears(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="p-8 bg-surface-2 border border-border rounded-xl text-center">
        <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground block mb-1">Equivalent Human Years</span>
        <span className="text-5xl font-extrabold font-mono text-primary">{humanYears}</span>
        <span className="text-xs text-muted-foreground block mt-2">Based on veterinary developmental biology standards</span>
      </div>
    </div>
  )
}

/* ---------------- Lifestyle & Checklists ---------------- */
function LifestylePlanningTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [items, setItems] = useState([
    { id: '1', text: 'Passport / Government ID & Boarding Pass', done: true },
    { id: '2', text: 'Phone, Laptop & Charging Cables', done: true },
    { id: '3', text: 'Prescription Medications & First Aid', done: false },
    { id: '4', text: 'Toiletries & Travel-Sized Liquids', done: false },
    { id: '5', text: 'Weather-Appropriate Clothing & Layers', done: false }
  ])

  const toggle = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i))
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Travel & Vacation Packing Checklist</span>
        <span className="text-xs text-muted-foreground">{items.filter(i => i.done).length} / {items.length} Completed</span>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            className={`p-3 rounded-lg border flex items-center gap-3 cursor-pointer select-none transition-colors ${item.done ? 'bg-surface-2 border-emerald-500/30 line-through text-muted-foreground' : 'bg-surface-2 border-border text-foreground hover:bg-surface-3'}`}
          >
            <input type="checkbox" checked={item.done} onChange={() => {}} className="rounded text-primary focus:ring-primary pointer-events-none" />
            <span className="text-sm font-medium">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Moving Cost Calculator ---------------- */
type HomeSizeType = 'studio' | '1bed' | '2bed' | '3bed' | '4bed'
type MoveServiceType = 'full' | 'container' | 'diy'
type PackingTierType = 'none' | 'partial' | 'full'
type MoveTimingType = 'off-peak' | 'peak'

const HOME_SIZE_META: Record<HomeSizeType, { label: string; sqft: string; weightLbs: number; movers: number; localHours: number; truckSize: string }> = {
  studio: { label: 'Studio Apartment', sqft: '400 - 600 sq ft', weightLbs: 2000, movers: 2, localHours: 3.5, truckSize: '12 - 16 ft' },
  '1bed': { label: '1 Bedroom Home', sqft: '700 - 900 sq ft', weightLbs: 3200, movers: 2, localHours: 4.5, truckSize: '16 ft' },
  '2bed': { label: '2 Bedroom Home', sqft: '1,000 - 1,400 sq ft', weightLbs: 5000, movers: 3, localHours: 6.5, truckSize: '20 - 22 ft' },
  '3bed': { label: '3 Bedroom House', sqft: '1,500 - 2,200 sq ft', weightLbs: 8500, movers: 4, localHours: 8.5, truckSize: '26 ft' },
  '4bed': { label: '4+ Bedroom House', sqft: '2,400+ sq ft', weightLbs: 12500, movers: 5, localHours: 11.0, truckSize: '26 ft + Trailer' }
}

function MovingCostTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [distance, setDistance] = useState<number>(35)
  const [homeSize, setHomeSize] = useState<HomeSizeType>('2bed')
  const [serviceType, setServiceType] = useState<MoveServiceType>('full')
  const [packingTier, setPackingTier] = useState<PackingTierType>('none')
  const [stairsFlights, setStairsFlights] = useState<number>(1)
  const [moveTiming, setMoveTiming] = useState<MoveTimingType>('off-peak')
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false)

  const isLocal = distance <= 50

  const estimate = useMemo(() => {
    const meta = HOME_SIZE_META[homeSize]
    const miles = Math.max(1, distance)

    let baseLaborOrRental = 0
    let travelAndFuel = 0
    let packingCost = 0
    let accessSurcharges = 0

    if (serviceType === 'full') {
      if (isLocal) {
        // Local: Hourly rate ($55/hr per mover + $60/hr vehicle)
        const hourlyRate = meta.movers * 55 + 60
        baseLaborOrRental = hourlyRate * meta.localHours
        travelAndFuel = 120 // standard dispatch & truck travel fee
      } else {
        // Long Distance: Weight & Distance line-haul formula
        // Baseline: ~$0.75 per lb per 1,000 miles + baseline dispatch
        const ratePerLbMile = 0.00072
        baseLaborOrRental = 1400 + meta.weightLbs * miles * ratePerLbMile
        // Fuel surcharge (~12% of line-haul for long distance)
        travelAndFuel = baseLaborOrRental * 0.12
      }

      // Packing services
      if (packingTier === 'partial') {
        packingCost = 250 + meta.weightLbs * 0.04
      } else if (packingTier === 'full') {
        packingCost = 500 + meta.weightLbs * 0.08
      }

      // Stairs fee: ~$75 per flight above ground floor
      accessSurcharges = stairsFlights * 75
    } else if (serviceType === 'container') {
      // Pod / Container move
      const containersNeeded = homeSize === '4bed' ? 3 : homeSize === '3bed' ? 2 : 1
      const dropAndPickupFee = containersNeeded * 350
      const monthlyRental = containersNeeded * 180

      baseLaborOrRental = dropAndPickupFee + monthlyRental
      // Freight transport per mile
      travelAndFuel = isLocal ? 90 : miles * 1.85 * containersNeeded

      if (packingTier === 'partial') packingCost = 150 + containersNeeded * 80
      if (packingTier === 'full') packingCost = 350 + containersNeeded * 180

      accessSurcharges = stairsFlights > 0 ? 50 : 0
    } else {
      // DIY Rental Truck (U-Haul, Penske, Budget)
      let dailyRate = 49.95
      if (homeSize === '2bed') dailyRate = 79.95
      if (homeSize === '3bed' || homeSize === '4bed') dailyRate = 119.95

      const drivingDays = isLocal ? 1 : Math.max(1, Math.ceil(miles / 450))
      baseLaborOrRental = dailyRate * drivingDays

      if (isLocal) {
        // Local rental mileage rate (~$1.19/mile) + gas (~9 MPG @ $3.80/gal)
        const mileageFee = miles * 1.19
        const fuel = (miles / 9) * 3.80
        travelAndFuel = mileageFee + fuel
      } else {
        // Long distance truck rentals include mileage allowance; pay fuel only + one-way drop fee
        const oneWayDropFee = 350 + miles * 0.85
        const fuel = (miles / 8.5) * 3.80
        travelAndFuel = oneWayDropFee + fuel
      }

      // Supplies (boxes, tape, pads)
      if (packingTier === 'none') {
        packingCost = 80 // basic DIY box kit
      } else if (packingTier === 'partial') {
        packingCost = 220
      } else {
        packingCost = 450
      }

      // Damage protection & equipment rental (hand truck, furniture pads)
      accessSurcharges = 45 + (stairsFlights > 0 ? 30 : 0)
    }

    // Peak Season / Month-end Multiplier (+15%)
    const timingMultiplier = moveTiming === 'peak' ? 1.15 : 1.0
    const rawTotal = (baseLaborOrRental + travelAndFuel + packingCost + accessSurcharges) * timingMultiplier

    // Realistic range bracket (+- 12%)
    const lowEstimate = Math.round(rawTotal * 0.88 / 10) * 10
    const highEstimate = Math.round(rawTotal * 1.12 / 10) * 10
    const medianEstimate = Math.round(rawTotal / 10) * 10

    return {
      meta,
      miles,
      isLocal,
      baseLaborOrRental: Math.round(baseLaborOrRental),
      travelAndFuel: Math.round(travelAndFuel),
      packingCost: Math.round(packingCost),
      accessSurcharges: Math.round(accessSurcharges),
      lowEstimate,
      highEstimate,
      medianEstimate
    }
  }, [distance, homeSize, serviceType, packingTier, stairsFlights, moveTiming, isLocal])

  const copySummaryText = () => {
    const text = `Moving Cost Estimate:
- Distance: ${distance} miles (${isLocal ? 'Local Move' : 'Long-Distance Move'})
- Home Size: ${HOME_SIZE_META[homeSize].label} (~${HOME_SIZE_META[homeSize].weightLbs.toLocaleString()} lbs)
- Moving Method: ${serviceType === 'full' ? 'Full-Service Professional Movers' : serviceType === 'container' ? 'Moving Container (Pod)' : 'DIY Rental Truck'}
- Packing Service: ${packingTier === 'none' ? 'Self-Packed' : packingTier === 'partial' ? 'Partial Packing' : 'Full Packing Service'}
- Estimated Price Range: $${estimate.lowEstimate.toLocaleString()} - $${estimate.highEstimate.toLocaleString()} (Average: $${estimate.medianEstimate.toLocaleString()})
- Recommended Crew: ${HOME_SIZE_META[homeSize].movers} Movers (${isLocal ? `~${HOME_SIZE_META[homeSize].localHours} hours` : 'Long-haul team'})
Generated via TTech Moving Cost Calculator: https://www.ttech.bond/tools/moving-cost-calculator`

    navigator.clipboard.writeText(text)
    setCopiedSummary(true)
    setTimeout(() => setCopiedSummary(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Service Type Selection */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-surface-2 border border-border rounded-xl">
        <button
          type="button"
          onClick={() => setServiceType('full')}
          className={`flex-1 min-w-[140px] px-3.5 py-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-all ${
            serviceType === 'full'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Truck className="w-4 h-4 text-primary" />
          <span>Full-Service Movers</span>
        </button>
        <button
          type="button"
          onClick={() => setServiceType('container')}
          className={`flex-1 min-w-[140px] px-3.5 py-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-all ${
            serviceType === 'container'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Package className="w-4 h-4 text-amber-500" />
          <span>Moving Container (Pod)</span>
        </button>
        <button
          type="button"
          onClick={() => setServiceType('diy')}
          className={`flex-1 min-w-[140px] px-3.5 py-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-all ${
            serviceType === 'diy'
              ? 'bg-surface-1 text-foreground shadow-2xs border border-border'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Fuel className="w-4 h-4 text-emerald-500" />
          <span>DIY Rental Truck</span>
        </button>
      </div>

      {/* Input Parameters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Distance in Miles */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <label className="font-medium text-foreground">Move Distance (Miles)</label>
            <span className="text-muted-foreground font-mono">{distance} mi ({isLocal ? 'Local' : 'Long-haul'})</span>
          </div>
          <input
            type="number"
            min="1"
            max="3500"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <div className="flex gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setDistance(25)}
              className={`px-2 py-1 rounded text-[11px] font-mono border ${
                distance === 25 ? 'bg-surface-3 text-foreground border-border' : 'text-muted-foreground border-transparent hover:border-border'
              }`}
            >
              25 mi (Local)
            </button>
            <button
              type="button"
              onClick={() => setDistance(350)}
              className={`px-2 py-1 rounded text-[11px] font-mono border ${
                distance === 350 ? 'bg-surface-3 text-foreground border-border' : 'text-muted-foreground border-transparent hover:border-border'
              }`}
            >
              350 mi
            </button>
            <button
              type="button"
              onClick={() => setDistance(1200)}
              className={`px-2 py-1 rounded text-[11px] font-mono border ${
                distance === 1200 ? 'bg-surface-3 text-foreground border-border' : 'text-muted-foreground border-transparent hover:border-border'
              }`}
            >
              1,200 mi
            </button>
          </div>
        </div>

        {/* Home Size */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-foreground">
            Home Size / Belongings
          </label>
          <select
            value={homeSize}
            onChange={(e) => setHomeSize(e.target.value as HomeSizeType)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="studio">Studio Apartment (~2,000 lbs)</option>
            <option value="1bed">1 Bedroom Home (~3,200 lbs)</option>
            <option value="2bed">2 Bedroom Home (~5,000 lbs)</option>
            <option value="3bed">3 Bedroom House (~8,500 lbs)</option>
            <option value="4bed">4+ Bedroom House (~12,500 lbs)</option>
          </select>
          <span className="text-[11px] text-muted-foreground block">
            Approx. {HOME_SIZE_META[homeSize].sqft}
          </span>
        </div>

        {/* Packing Service Tier */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-foreground">
            Packing Assistance
          </label>
          <select
            value={packingTier}
            onChange={(e) => setPackingTier(e.target.value as PackingTierType)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="none">Self-Packed (You supply &amp; pack boxes)</option>
            <option value="partial">Partial Packing (Fragiles &amp; Kitchen)</option>
            <option value="full">Full Professional Packing Service</option>
          </select>
          <span className="text-[11px] text-muted-foreground block">
            {packingTier === 'full' ? 'Includes all boxes, bubble wrap & labor' : 'Customer pre-packs non-fragiles'}
          </span>
        </div>

        {/* Stairs & Seasonality */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-foreground">
            Stairs &amp; Timing
          </label>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={stairsFlights}
              onChange={(e) => setStairsFlights(Number(e.target.value))}
              className="bg-surface-2 border border-border rounded-lg px-2.5 py-2 text-xs focus:outline-none"
            >
              <option value="0">Elevator / Ground</option>
              <option value="1">1 Flight Stairs</option>
              <option value="2">2 Flights Stairs</option>
              <option value="3">3+ Flights Stairs</option>
            </select>
            <select
              value={moveTiming}
              onChange={(e) => setMoveTiming(e.target.value as MoveTimingType)}
              className="bg-surface-2 border border-border rounded-lg px-2.5 py-2 text-xs focus:outline-none"
            >
              <option value="off-peak">Mid-Month / Winter</option>
              <option value="peak">Peak / Summer / End-Mo</option>
            </select>
          </div>
          <span className="text-[11px] text-muted-foreground block">
            {moveTiming === 'peak' ? 'Peak season carries ~15% market premium' : 'Standard off-peak rates applied'}
          </span>
        </div>
      </div>

      {/* Primary Estimate Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1 sm:col-span-2">
          <div className="flex justify-between items-center">
            <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground">
              Estimated Total Cost Bracket
            </span>
            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              2026 Market Rates
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-primary pt-1">
            ${estimate.lowEstimate.toLocaleString()} - ${estimate.highEstimate.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground pt-1 flex items-center gap-2">
            <span>Market Median: <strong className="text-foreground">${estimate.medianEstimate.toLocaleString()}</strong></span>
            <span>&bull;</span>
            <span>{isLocal ? 'Local Move (under 50 mi)' : `Long Distance (${distance} mi)`}</span>
          </div>
        </div>

        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-1">
          <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground block">
            Crew &amp; Equipment
          </span>
          <div className="text-xl font-bold font-mono text-foreground pt-1">
            {estimate.meta.movers} Movers &bull; {estimate.meta.truckSize}
          </div>
          <span className="text-xs text-muted-foreground block pt-1">
            {isLocal
              ? `Estimated Duration: ~${estimate.meta.localHours} Hours`
              : `Freight weight: ~${estimate.meta.weightLbs.toLocaleString()} lbs`}
          </span>
        </div>
      </div>

      {/* Itemized Cost Breakdown Table */}
      <div className="border border-border rounded-xl overflow-hidden bg-surface-1">
        <div className="p-4 bg-surface-2/60 border-b border-border flex justify-between items-center">
          <span className="text-sm font-semibold text-foreground">Itemized Cost Breakdown</span>
          <button
            type="button"
            onClick={copySummaryText}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-3 hover:bg-surface-2 text-xs font-medium text-foreground transition-colors border border-border"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5 text-lime" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? 'Copied Estimate' : 'Copy Summary'}</span>
          </button>
        </div>

        <div className="divide-y divide-border/60 text-xs">
          <div className="p-3.5 flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="font-medium text-foreground block">Base Transportation &amp; Labor</span>
              <span className="text-muted-foreground text-[11px]">
                {serviceType === 'full'
                  ? `${isLocal ? `${estimate.meta.movers} professional movers for ~${estimate.meta.localHours} hrs` : `Line-haul freight for ~${estimate.meta.weightLbs.toLocaleString()} lbs`}`
                  : serviceType === 'container'
                  ? 'Pod delivery, drop-off, and monthly container rental'
                  : 'Daily truck rental and equipment insurance'}
              </span>
            </div>
            <span className="font-mono font-semibold text-foreground">${estimate.baseLaborOrRental.toLocaleString()}</span>
          </div>

          <div className="p-3.5 flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="font-medium text-foreground block">Travel, Fuel &amp; Mileage</span>
              <span className="text-muted-foreground text-[11px]">
                {isLocal ? 'Truck dispatch, travel time, and transit' : `${distance} highway miles fuel and toll allowance`}
              </span>
            </div>
            <span className="font-mono font-semibold text-foreground">${estimate.travelAndFuel.toLocaleString()}</span>
          </div>

          <div className="p-3.5 flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="font-medium text-foreground block">Packing Supplies &amp; Services</span>
              <span className="text-muted-foreground text-[11px]">
                {packingTier === 'none' ? 'Self-packed boxes & supplies' : packingTier === 'partial' ? 'Kitchen & fragile glassware packing' : 'Complete white-glove packing & unpacking'}
              </span>
            </div>
            <span className="font-mono font-semibold text-foreground">${estimate.packingCost.toLocaleString()}</span>
          </div>

          {(estimate.accessSurcharges > 0 || moveTiming === 'peak') && (
            <div className="p-3.5 flex justify-between items-center">
              <div className="space-y-0.5">
                <span className="font-medium text-foreground block">Access &amp; Timing Surcharges</span>
                <span className="text-muted-foreground text-[11px]">
                  {stairsFlights > 0 ? `${stairsFlights} flight(s) of stairs` : ''}
                  {stairsFlights > 0 && moveTiming === 'peak' ? ' + ' : ''}
                  {moveTiming === 'peak' ? 'Peak season timing premium' : ''}
                </span>
              </div>
              <span className="font-mono font-semibold text-foreground">${estimate.accessSurcharges.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>

      {/* Actionable Moving Tips Box */}
      <div className="p-4 bg-surface-2/40 border border-border rounded-xl space-y-2">
        <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-lime" />
          <span>Money-Saving Recommendations for Your Move</span>
        </span>
        <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside">
          {moveTiming === 'peak' && (
            <li>
              <strong>Move mid-month or mid-week:</strong> Moving companies charge peak rates for the first and last weekend of each month. Rescheduling to a Tuesday or Wednesday can reduce costs by 10% to 15%.
            </li>
          )}
          {packingTier !== 'none' && (
            <li>
              <strong>Pre-pack soft goods yourself:</strong> Packing clothes, pillows, and blankets into contractor bags yourself rather than paying hourly packers can save $200-$400 in labor.
            </li>
          )}
          <li>
            <strong>Purge heavy furniture before moving:</strong> On long-distance moves, every 1,000 lbs adds approximately $250 to your total freight fee. Sell or donate heavy appliances before transit.
          </li>
          <li>
            <strong>Get at least 3 written estimates:</strong> For interstate moves, Federal regulations require binding or non-binding estimates based on a physical or virtual survey.
          </li>
        </ul>
      </div>
    </div>
  )
}

