'use client'

import React, { useState, useMemo } from 'react'
import { ArrowLeftRight, Copy, Check, RotateCcw } from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { formatNumber } from '@/lib/utils'

interface EngineProps {
  tool: ToolItem
}

export default function UnitEngine({ tool }: EngineProps) {
  const [val, setVal] = useState('10')
  const [fromUnit, setFromUnit] = useState<string>('')
  const [toUnit, setToUnit] = useState<string>('')
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const subType = tool.subType || 'length'

  // Unit definitions and conversion factors relative to base unit
  const unitConfig = useMemo(() => {
    switch (subType) {
      case 'weight':
      case 'lbs-to-kg':
      case 'oz-to-g':
        return {
          title: 'Weight & Mass',
          base: 'g',
          units: [
            { id: 'lb', name: 'Pounds (lbs)', toBase: 453.59237 },
            { id: 'oz', name: 'Ounces (oz)', toBase: 28.349523 },
            { id: 'kg', name: 'Kilograms (kg)', toBase: 1000 },
            { id: 'g', name: 'Grams (g)', toBase: 1 },
            { id: 'ton', name: 'US Short Tons', toBase: 907185 }
          ],
          defaultFrom: subType === 'oz-to-g' ? 'oz' : 'lb',
          defaultTo: subType === 'oz-to-g' ? 'g' : 'kg'
        }
      case 'temperature':
      case 'f-to-c':
        return {
          title: 'Temperature',
          special: 'temp',
          units: [
            { id: 'F', name: 'Fahrenheit (°F)' },
            { id: 'C', name: 'Celsius (°C)' },
            { id: 'K', name: 'Kelvin (K)' }
          ],
          defaultFrom: 'F',
          defaultTo: 'C'
        }
      case 'area':
      case 'sqft-to-acres':
        return {
          title: 'Area',
          base: 'sqm',
          units: [
            { id: 'sqft', name: 'Square Feet (sq ft)', toBase: 0.092903 },
            { id: 'sqm', name: 'Square Meters (sq m)', toBase: 1 },
            { id: 'acre', name: 'Acres (ac)', toBase: 4046.86 },
            { id: 'hectare', name: 'Hectares (ha)', toBase: 10000 },
            { id: 'sqmi', name: 'Square Miles', toBase: 2589988 }
          ],
          defaultFrom: 'sqft',
          defaultTo: 'acre'
        }
      case 'volume':
      case 'gal-to-l':
        return {
          title: 'Fluid Volume',
          base: 'ml',
          units: [
            { id: 'gal', name: 'US Gallons (gal)', toBase: 3785.41 },
            { id: 'l', name: 'Liters (L)', toBase: 1000 },
            { id: 'cup', name: 'US Cups', toBase: 236.588 },
            { id: 'floz', name: 'Fluid Ounces (fl oz)', toBase: 29.5735 },
            { id: 'ml', name: 'Milliliters (mL)', toBase: 1 }
          ],
          defaultFrom: 'gal',
          defaultTo: 'l'
        }
      case 'speed':
        return {
          title: 'Velocity & Speed',
          base: 'mps',
          units: [
            { id: 'mph', name: 'Miles per hour (mph)', toBase: 0.44704 },
            { id: 'kmh', name: 'Kilometers per hour (km/h)', toBase: 0.277778 },
            { id: 'knot', name: 'Knots (kn)', toBase: 0.514444 },
            { id: 'mps', name: 'Meters per second (m/s)', toBase: 1 }
          ],
          defaultFrom: 'mph',
          defaultTo: 'kmh'
        }
      case 'cooking':
      case 'cups-tbsp':
        return {
          title: 'Culinary Cooking Measures',
          base: 'tsp',
          units: [
            { id: 'cup', name: 'US Cups', toBase: 48 },
            { id: 'tbsp', name: 'Tablespoons (tbsp)', toBase: 3 },
            { id: 'tsp', name: 'Teaspoons (tsp)', toBase: 1 },
            { id: 'floz', name: 'Fluid Ounces', toBase: 6 },
            { id: 'ml', name: 'Milliliters', toBase: 0.202884 }
          ],
          defaultFrom: 'cup',
          defaultTo: 'tbsp'
        }
      case 'distance':
      case 'mi-to-km':
        return {
          title: 'Travel Distance',
          base: 'km',
          units: [
            { id: 'mi', name: 'Miles (mi)', toBase: 1.60934 },
            { id: 'km', name: 'Kilometers (km)', toBase: 1 },
            { id: 'nmi', name: 'Nautical Miles (NM)', toBase: 1.852 }
          ],
          defaultFrom: 'mi',
          defaultTo: 'km'
        }
      case 'length':
      case 'in-to-cm':
      case 'ft-to-m':
      default:
        return {
          title: 'Length & Distance',
          base: 'm',
          units: [
            { id: 'in', name: 'Inches (in)', toBase: 0.0254 },
            { id: 'ft', name: 'Feet (ft)', toBase: 0.3048 },
            { id: 'yd', name: 'Yards (yd)', toBase: 0.9144 },
            { id: 'mi', name: 'Miles (mi)', toBase: 1609.344 },
            { id: 'cm', name: 'Centimeters (cm)', toBase: 0.01 },
            { id: 'm', name: 'Meters (m)', toBase: 1 },
            { id: 'km', name: 'Kilometers (km)', toBase: 1000 }
          ],
          defaultFrom: subType === 'in-to-cm' ? 'in' : subType === 'ft-to-m' ? 'ft' : 'ft',
          defaultTo: subType === 'in-to-cm' ? 'cm' : subType === 'ft-to-m' ? 'm' : 'm'
        }
    }
  }, [subType])

  // Setup defaults
  React.useEffect(() => {
    setFromUnit(unitConfig.defaultFrom)
    setToUnit(unitConfig.defaultTo)
  }, [unitConfig])

  // Calculation
  const result = useMemo(() => {
    const inputNum = parseFloat(val)
    if (isNaN(inputNum)) return '0'

    // Temperature special case
    if (unitConfig.special === 'temp') {
      let c = 0
      if (fromUnit === 'F') c = (inputNum - 32) * (5 / 9)
      else if (fromUnit === 'C') c = inputNum
      else if (fromUnit === 'K') c = inputNum - 273.15

      let out = 0
      if (toUnit === 'F') out = c * (9 / 5) + 32
      else if (toUnit === 'C') out = c
      else if (toUnit === 'K') out = c + 273.15
      return formatNumber(out, 2)
    }

    const uFrom = (unitConfig.units as any[]).find(u => u.id === fromUnit)
    const uTo = (unitConfig.units as any[]).find(u => u.id === toUnit)
    if (!uFrom || !uTo) return '0'

    const baseVal = inputNum * uFrom.toBase
    const converted = baseVal / uTo.toBase
    return formatNumber(converted, 4)
  }, [val, fromUnit, toUnit, unitConfig])

  const swap = () => {
    const temp = fromUnit
    setFromUnit(toUnit)
    setToUnit(temp)
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-6">
        <div className="sm:col-span-5">
          <label className="block text-slate-500 mb-1 font-semibold">Value to convert:</label>
          <input
            type="number"
            value={val}
            onChange={e => setVal(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-base font-bold text-slate-900 dark:text-white mb-2"
          />
          <select
            value={fromUnit}
            onChange={e => setFromUnit(e.target.value)}
            className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-semibold"
          >
            {unitConfig.units.map(u => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 flex justify-center py-2">
          <button
            onClick={swap}
            title="Swap units"
            className="p-3 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-dark-surface hover:bg-brand-50 hover:text-brand-600 transition-colors"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        <div className="sm:col-span-5">
          <label className="block text-slate-500 mb-1 font-semibold">Converted Result:</label>
          <div className="w-full p-3 border rounded-xl bg-brand-50 dark:bg-dark-surface text-base font-bold text-brand-600 dark:text-brand-400 mb-2 truncate">
            {result}
          </div>
          <select
            value={toUnit}
            onChange={e => setToUnit(e.target.value)}
            className="w-full p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-semibold"
          >
            {unitConfig.units.map(u => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
        <span className="text-slate-500">
          {val} {fromUnit} = <span className="font-bold text-slate-900 dark:text-white">{result} {toUnit}</span>
        </span>
        <button
          onClick={() => handleCopy(`${result} ${toUnit}`)}
          className="px-3.5 py-1.5 border rounded-lg text-xs font-semibold flex items-center gap-1.5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy Result'}
        </button>
      </div>
    </div>
  )
}

