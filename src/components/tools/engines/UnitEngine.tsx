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
      case 'torque':
        return {
          title: 'Torque & Rotational Force',
          base: 'nm',
          units: [
            { id: 'nm', name: 'Newton-meters (N·m)', toBase: 1 },
            { id: 'ftlb', name: 'Foot-pounds (ft-lb)', toBase: 1.355818 },
            { id: 'inlb', name: 'Inch-pounds (in-lb)', toBase: 0.112985 },
            { id: 'kgfm', name: 'Kilogram-force meters (kgf·m)', toBase: 9.80665 }
          ],
          defaultFrom: 'ftlb',
          defaultTo: 'nm'
        }
      case 'pressure':
        return {
          title: 'Pressure',
          base: 'pa',
          units: [
            { id: 'pa', name: 'Pascals (Pa)', toBase: 1 },
            { id: 'kpa', name: 'Kilopascals (kPa)', toBase: 1000 },
            { id: 'bar', name: 'Bar (bar)', toBase: 100000 },
            { id: 'psi', name: 'Pounds per Sq Inch (psi)', toBase: 6894.757 },
            { id: 'atm', name: 'Standard Atmospheres (atm)', toBase: 101325 },
            { id: 'torr', name: 'Torr / mmHg', toBase: 133.322 }
          ],
          defaultFrom: 'psi',
          defaultTo: 'bar'
        }
      case 'energy':
        return {
          title: 'Energy & Work',
          base: 'j',
          units: [
            { id: 'j', name: 'Joules (J)', toBase: 1 },
            { id: 'kj', name: 'Kilojoules (kJ)', toBase: 1000 },
            { id: 'cal', name: 'Gram Calories (cal)', toBase: 4.184 },
            { id: 'kcal', name: 'Kilocalories / Food Calories (kcal)', toBase: 4184 },
            { id: 'wh', name: 'Watt-hours (Wh)', toBase: 3600 },
            { id: 'kwh', name: 'Kilowatt-hours (kWh)', toBase: 3600000 },
            { id: 'btu', name: 'British Thermal Units (BTU)', toBase: 1055.06 }
          ],
          defaultFrom: 'kcal',
          defaultTo: 'kj'
        }
      case 'power':
        return {
          title: 'Power & Output',
          base: 'w',
          units: [
            { id: 'w', name: 'Watts (W)', toBase: 1 },
            { id: 'kw', name: 'Kilowatts (kW)', toBase: 1000 },
            { id: 'mw', name: 'Megawatts (MW)', toBase: 1000000 },
            { id: 'hp', name: 'Mechanical Horsepower (hp)', toBase: 745.7 },
            { id: 'ps', name: 'Metric Horsepower (PS/CV)', toBase: 735.5 }
          ],
          defaultFrom: 'hp',
          defaultTo: 'kw'
        }
      case 'data-storage':
        return {
          title: 'Digital Data Storage',
          base: 'b',
          units: [
            { id: 'B', name: 'Bytes (B)', toBase: 1 },
            { id: 'KB', name: 'Kilobytes (KB - 10³)', toBase: 1000 },
            { id: 'MB', name: 'Megabytes (MB - 10⁶)', toBase: 1000000 },
            { id: 'GB', name: 'Gigabytes (GB - 10⁹)', toBase: 1000000000 },
            { id: 'TB', name: 'Terabytes (TB - 10¹²)', toBase: 1000000000000 },
            { id: 'KiB', name: 'Kibibytes (KiB - 2¹⁰)', toBase: 1024 },
            { id: 'MiB', name: 'Mebibytes (MiB - 2²⁰)', toBase: 1048576 },
            { id: 'GiB', name: 'Gibibytes (GiB - 2³⁰)', toBase: 1073741824 },
            { id: 'TiB', name: 'Tebibytes (TiB - 2⁴⁰)', toBase: 1099511627776 }
          ],
          defaultFrom: 'GB',
          defaultTo: 'GiB'
        }
      case 'internet-speed':
        return {
          title: 'Network Bandwidth & Speed',
          base: 'mbps',
          units: [
            { id: 'kbps', name: 'Kilobits per second (Kbps)', toBase: 0.001 },
            { id: 'mbps', name: 'Megabits per second (Mbps)', toBase: 1 },
            { id: 'gbps', name: 'Gigabits per second (Gbps)', toBase: 1000 },
            { id: 'kbs', name: 'Kilobytes per second (KB/s)', toBase: 0.008 },
            { id: 'mbs', name: 'Megabytes per second (MB/s)', toBase: 8 },
            { id: 'gbs', name: 'Gigabytes per second (GB/s)', toBase: 8000 }
          ],
          defaultFrom: 'mbps',
          defaultTo: 'mbs'
        }
      case 'fuel-economy':
        return {
          title: 'Fuel Economy & Consumption',
          special: 'fuel',
          units: [
            { id: 'mpg_us', name: 'Miles per Gallon (US MPG)' },
            { id: 'mpg_imp', name: 'Miles per Gallon (UK MPG)' },
            { id: 'l100km', name: 'Liters per 100 km (L/100km)' },
            { id: 'kml', name: 'Kilometers per Liter (km/L)' }
          ],
          defaultFrom: 'mpg_us',
          defaultTo: 'l100km'
        }
      case 'shoe-size':
        return {
          title: 'International Shoe Sizes',
          special: 'shoe',
          units: [
            { id: 'us_m', name: 'US Men' },
            { id: 'us_w', name: 'US Women' },
            { id: 'uk', name: 'UK' },
            { id: 'eu', name: 'European (EU)' },
            { id: 'cm', name: 'Foot Length (cm)' }
          ],
          defaultFrom: 'us_m',
          defaultTo: 'eu'
        }
      case 'clothing-size':
        return {
          title: 'Standard Apparel & Clothing Size',
          special: 'clothing',
          units: [
            { id: 'us', name: 'US Size' },
            { id: 'uk', name: 'UK Size' },
            { id: 'eu', name: 'EU Size' },
            { id: 'intl', name: 'International (Letter)' }
          ],
          defaultFrom: 'us',
          defaultTo: 'intl'
        }
      case 'paper-size':
        return {
          title: 'Standard Paper Dimensions',
          special: 'paper',
          units: [
            { id: 'a4', name: 'A4 (210 × 297 mm)' },
            { id: 'letter', name: 'US Letter (8.5 × 11 in)' },
            { id: 'a3', name: 'A3 (297 × 420 mm)' },
            { id: 'a5', name: 'A5 (148 × 210 mm)' },
            { id: 'legal', name: 'US Legal (8.5 × 14 in)' },
            { id: 'tabloid', name: 'Tabloid (11 × 17 in)' }
          ],
          defaultFrom: 'a4',
          defaultTo: 'letter'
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

    // Fuel economy special case (reciprocal conversion)
    if (unitConfig.special === 'fuel') {
      let mpg = 0
      if (fromUnit === 'mpg_us') mpg = inputNum
      else if (fromUnit === 'mpg_imp') mpg = inputNum * 0.832674
      else if (fromUnit === 'l100km') mpg = inputNum > 0 ? 235.214583 / inputNum : 0
      else if (fromUnit === 'kml') mpg = inputNum * 2.352146

      if (toUnit === 'mpg_us') return formatNumber(mpg, 2)
      if (toUnit === 'mpg_imp') return formatNumber(mpg * 1.20095, 2)
      if (toUnit === 'l100km') return mpg > 0 ? formatNumber(235.214583 / mpg, 2) : '0'
      if (toUnit === 'kml') return formatNumber(mpg * 0.425144, 2)
      return formatNumber(mpg, 2)
    }

    // Shoe sizes special case
    if (unitConfig.special === 'shoe') {
      let usMen = inputNum
      if (fromUnit === 'us_w') usMen = inputNum - 1.5
      else if (fromUnit === 'uk') usMen = inputNum + 0.5
      else if (fromUnit === 'eu') usMen = (inputNum - 31.5) / 1.333
      else if (fromUnit === 'cm') usMen = (inputNum - 20) * 1.15

      if (toUnit === 'us_m') return formatNumber(Math.max(1, usMen), 1)
      if (toUnit === 'us_w') return formatNumber(Math.max(1, usMen + 1.5), 1)
      if (toUnit === 'uk') return formatNumber(Math.max(1, usMen - 0.5), 1)
      if (toUnit === 'eu') return formatNumber(Math.round(usMen * 1.333 + 31.5), 0)
      if (toUnit === 'cm') return formatNumber(usMen / 1.15 + 20, 1) + ' cm'
      return formatNumber(usMen, 1)
    }

    // Clothing sizes special case
    if (unitConfig.special === 'clothing') {
      const sizes = [
        { intl: 'XS', us: 2, uk: 6, eu: 34 },
        { intl: 'S', us: 4, uk: 8, eu: 36 },
        { intl: 'M', us: 8, uk: 12, eu: 40 },
        { intl: 'L', us: 12, uk: 16, eu: 44 },
        { intl: 'XL', us: 16, uk: 20, eu: 48 },
        { intl: 'XXL', us: 20, uk: 24, eu: 52 }
      ]
      let closest = sizes[2]
      let minDiff = Infinity
      for (const s of sizes) {
        const valFrom = (s as any)[fromUnit] || 8
        const diff = Math.abs(valFrom - inputNum)
        if (diff < minDiff) {
          minDiff = diff
          closest = s
        }
      }
      return String((closest as any)[toUnit] || closest.intl)
    }

    // Paper sizes special case
    if (unitConfig.special === 'paper') {
      const paperMap: Record<string, string> = {
        a4: '210 × 297 mm (8.27 × 11.69 in)',
        letter: '215.9 × 279.4 mm (8.5 × 11.0 in)',
        a3: '297 × 420 mm (11.69 × 16.54 in)',
        a5: '148 × 210 mm (5.83 × 8.27 in)',
        legal: '215.9 × 355.6 mm (8.5 × 14.0 in)',
        tabloid: '279.4 × 431.8 mm (11.0 × 17.0 in)'
      }
      return paperMap[toUnit] || paperMap.a4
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

