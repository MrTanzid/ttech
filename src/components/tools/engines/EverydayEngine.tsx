'use client'

import React, { useState } from 'react'
import {
  DollarSign, Users, Fuel, Home, ShoppingCart, Dog, CheckSquare,
  Sparkles, Plus, Trash2, Copy, Check, Utensils, Zap, Paintbrush, Box
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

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

      {/* Budgets & Checklists: Travel, Wedding, Moving, Packing */}
      {(subType === 'travel-budget' || subType === 'packing-checklist' || subType === 'moving-cost' || subType === 'wedding-budget' || subType === 'event-budget' || subType === 'gift-budget' || subType === 'household-budget' || subType === 'chore-schedule' || subType === 'electricity-cost' || subType === 'water-bill') && (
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
            <h4 className="font-bold text-sm">Item Option A</h4>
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
            <h4 className="font-bold text-sm">Item Option B</h4>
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
  const [originalServings, setOriginalServings] = useState(4)
  const [desiredServings, setDesiredServings] = useState(6)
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
          <input type="number" min="1" value={originalServings} onChange={(e) => setOriginalServings(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Desired Servings</label>
          <input type="number" min="1" value={desiredServings} onChange={(e) => setDesiredServings(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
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

