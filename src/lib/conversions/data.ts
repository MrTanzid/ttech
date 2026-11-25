export interface ConversionItem {
  slug: string
  title: string
  subtitle: string
  category: string
  fromValue: number | string
  fromUnit: string
  toValue: number | string
  toUnit: string
  resultHeadline: string
  answerCapsule: string
  formula: string
  stepByStepMath: string[]
  parentToolSlug: string
  parentToolName: string
  tableHeaders: string[]
  tableRows: string[][]
  faqs: Array<{ question: string; answer: string }>
}

export const CONVERSIONS_DATA: ConversionItem[] = [
  {
    slug: '70-kg-in-lbs',
    title: '70 kg in Pounds (lbs): Exact Conversion & Formula',
    subtitle: '70 kilograms is equal to exactly 154.3236 pounds. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 70,
    fromUnit: 'kg',
    toValue: 154.3236,
    toUnit: 'lbs',
    resultHeadline: '70 kg = 154.3236 lbs',
    answerCapsule: '70 kilograms equals exactly 154.3236 pounds (approx 154.32 lbs). To convert 70 kg to lbs, multiply 70 by the international conversion factor 2.20462262185. In everyday use, 70 kg is roughly 154 pounds and 5.2 ounces.',
    formula: 'Weight in Pounds (lbs) = Weight in Kilograms (kg) * 2.20462262',
    stepByStepMath: [
      'Step 1: Identify the international conversion factor: 1 kg = 2.20462262185 lbs.',
      'Step 2: Multiply 70 by 2.20462262: 70 * 2.20462262 = 154.3235834.',
      'Step 3: Round to four decimal places: 154.3236 lbs.',
      'Step 4: Optional stone and ounces format: 11 stone, 0.32 pounds (154 lbs 5.2 oz).'
    ],
    parentToolSlug: 'kg-to-lbs-converter',
    parentToolName: 'Kilograms to Pounds Converter',
    tableHeaders: ['Kilograms (kg)', 'Pounds (lbs)', 'Pounds and Ounces', 'Difference'],
    tableRows: [
      ['68 kg', '149.9143 lbs', '149 lbs 14.6 oz', '-4.41 lbs'],
      ['69 kg', '152.1190 lbs', '152 lbs 1.9 oz', '-2.20 lbs'],
      ['70 kg', '154.3236 lbs', '154 lbs 5.2 oz', 'Exact baseline'],
      ['71 kg', '156.5282 lbs', '156 lbs 8.5 oz', '+2.20 lbs'],
      ['72 kg', '158.7328 lbs', '158 lbs 11.7 oz', '+4.41 lbs']
    ],
    faqs: [
      {
        question: 'How do you convert 70 kg to lbs in your head?',
        answer: 'Double 70 to get 140, then add 10% of 140 (which is 14) to get 154. This mental shortcut yields 154 lbs, which is within 0.2% of the exact 154.32 lbs.'
      },
      {
        question: 'Is 70 kg considered a healthy body weight?',
        answer: 'For an adult with a height between 5 feet 6 inches and 6 feet 0 inches, 70 kg (154.3 lbs) falls squarely within the healthy normal BMI range of 18.5 to 24.9.'
      },
      {
        question: 'What is 70 kg in stone and pounds?',
        answer: '70 kg equals exactly 11 stone and 0.32 pounds, since one British stone equals exactly 14 pounds.'
      }
    ]
  },
  {
    slug: '80-kg-in-lbs',
    title: '80 kg in Pounds (lbs): Exact Conversion & Formula',
    subtitle: '80 kilograms is equal to exactly 176.3698 pounds. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 80,
    fromUnit: 'kg',
    toValue: 176.3698,
    toUnit: 'lbs',
    resultHeadline: '80 kg = 176.3698 lbs',
    answerCapsule: '80 kilograms equals exactly 176.3698 pounds (approx 176.37 lbs). To convert 80 kg to lbs, multiply 80 by 2.20462262. In everyday weight measurements, 80 kg equals 176 pounds and 5.9 ounces, or 12 stone 8.37 lbs.',
    formula: 'Weight in Pounds (lbs) = Weight in Kilograms (kg) * 2.20462262',
    stepByStepMath: [
      'Step 1: Identify the standard conversion constant: 1 kg = 2.20462262 lbs.',
      'Step 2: Multiply 80 by 2.20462262: 80 * 2.20462262 = 176.3698096.',
      'Step 3: Round to standard decimal display: 176.37 lbs.',
      'Step 4: British stone conversion: 176.37 / 14 = 12 stone and 8.37 lbs.'
    ],
    parentToolSlug: 'kg-to-lbs-converter',
    parentToolName: 'Kilograms to Pounds Converter',
    tableHeaders: ['Kilograms (kg)', 'Pounds (lbs)', 'Pounds and Ounces', 'Difference'],
    tableRows: [
      ['78 kg', '171.9606 lbs', '171 lbs 15.4 oz', '-4.41 lbs'],
      ['79 kg', '174.1652 lbs', '174 lbs 2.6 oz', '-2.20 lbs'],
      ['80 kg', '176.3698 lbs', '176 lbs 5.9 oz', 'Exact baseline'],
      ['81 kg', '178.5744 lbs', '178 lbs 9.2 oz', '+2.20 lbs'],
      ['82 kg', '180.7791 lbs', '180 lbs 12.5 oz', '+4.41 lbs']
    ],
    faqs: [
      {
        question: 'How do you convert 80 kg to pounds quickly?',
        answer: 'Double 80 to reach 160, then add 10% (16) to reach 176 lbs. The true value is 176.37 lbs, giving you quick accuracy within half a pound.'
      },
      {
        question: 'What is 80 kg in barbell weight plates?',
        answer: '80 kg is equivalent to a standard 20 kg Olympic barbell loaded with two 20 kg plates and two 10 kg plates, totaling 176.4 lbs.'
      }
    ]
  },
  {
    slug: '60-kg-in-lbs',
    title: '60 kg in Pounds (lbs): Exact Conversion & Formula',
    subtitle: '60 kilograms is equal to exactly 132.2774 pounds. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 60,
    fromUnit: 'kg',
    toValue: 132.2774,
    toUnit: 'lbs',
    resultHeadline: '60 kg = 132.2774 lbs',
    answerCapsule: '60 kilograms equals exactly 132.2774 pounds (approx 132.28 lbs). To convert 60 kg to lbs, multiply 60 by 2.20462262. In customary units, 60 kg is 132 pounds and 4.4 ounces, or 9 stone 6.28 lbs.',
    formula: 'Weight in Pounds (lbs) = Weight in Kilograms (kg) * 2.20462262',
    stepByStepMath: [
      'Step 1: Use the international ratio: 1 kg = 2.20462262 lbs.',
      'Step 2: Multiply 60 by 2.20462262: 60 * 2.20462262 = 132.2773572.',
      'Step 3: Round to two decimal places: 132.28 lbs.',
      'Step 4: In stone: 132.28 / 14 = 9 stone 6.28 lbs.'
    ],
    parentToolSlug: 'kg-to-lbs-converter',
    parentToolName: 'Kilograms to Pounds Converter',
    tableHeaders: ['Kilograms (kg)', 'Pounds (lbs)', 'Pounds and Ounces', 'Difference'],
    tableRows: [
      ['58 kg', '127.8681 lbs', '127 lbs 13.9 oz', '-4.41 lbs'],
      ['59 kg', '130.0727 lbs', '130 lbs 1.2 oz', '-2.20 lbs'],
      ['60 kg', '132.2774 lbs', '132 lbs 4.4 oz', 'Exact baseline'],
      ['61 kg', '134.4820 lbs', '134 lbs 7.7 oz', '+2.20 lbs'],
      ['62 kg', '136.6866 lbs', '136 lbs 11.0 oz', '+4.41 lbs']
    ],
    faqs: [
      {
        question: 'What is 60 kg in pounds and ounces?',
        answer: '60 kg equals 132 pounds and 4.44 ounces.'
      },
      {
        question: 'How many pounds is 60 kilos?',
        answer: '60 kilos is 132.28 pounds.'
      }
    ]
  },
  {
    slug: '100-kg-in-lbs',
    title: '100 kg in Pounds (lbs): Exact Conversion & Formula',
    subtitle: '100 kilograms is equal to exactly 220.4623 pounds. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 100,
    fromUnit: 'kg',
    toValue: 220.4623,
    toUnit: 'lbs',
    resultHeadline: '100 kg = 220.4623 lbs',
    answerCapsule: '100 kilograms equals exactly 220.4623 pounds (approx 220.46 lbs). Because 1 kg equals 2.20462262 pounds, converting 100 kg simply requires shifting the decimal point two places to the right, yielding 220.46 lbs.',
    formula: 'Weight in Pounds (lbs) = Weight in Kilograms (kg) * 2.20462262',
    stepByStepMath: [
      'Step 1: Take the base unit definition: 1 kg = 2.20462262185 lbs.',
      'Step 2: Multiply by 100: 100 * 2.20462262 = 220.462262.',
      'Step 3: Round to standard decimal output: 220.46 lbs.',
      'Step 4: Equivalent in stone: 15 stone and 10.46 lbs.'
    ],
    parentToolSlug: 'kg-to-lbs-converter',
    parentToolName: 'Kilograms to Pounds Converter',
    tableHeaders: ['Kilograms (kg)', 'Pounds (lbs)', 'Pounds and Ounces', 'Difference'],
    tableRows: [
      ['95 kg', '209.4391 lbs', '209 lbs 7.0 oz', '-11.02 lbs'],
      ['98 kg', '216.0530 lbs', '216 lbs 0.8 oz', '-4.41 lbs'],
      ['100 kg', '220.4623 lbs', '220 lbs 7.4 oz', 'Exact baseline'],
      ['102 kg', '224.8715 lbs', '224 lbs 13.9 oz', '+4.41 lbs'],
      ['105 kg', '231.4854 lbs', '231 lbs 7.8 oz', '+11.02 lbs']
    ],
    faqs: [
      {
        question: 'Is 100 kg equal to 200 lbs or 220 lbs?',
        answer: '100 kg is equal to 220.46 lbs, not 200 lbs. Confusing 1 kg for 2 lbs creates a 10% underestimation error.'
      }
    ]
  },
  {
    slug: '50-kg-in-lbs',
    title: '50 kg in Pounds (lbs): Exact Conversion & Formula',
    subtitle: '50 kilograms is equal to exactly 110.2311 pounds. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 50,
    fromUnit: 'kg',
    toValue: 110.2311,
    toUnit: 'lbs',
    resultHeadline: '50 kg = 110.2311 lbs',
    answerCapsule: '50 kilograms equals exactly 110.2311 pounds (approx 110.23 lbs). To convert 50 kg to lbs, multiply 50 by 2.20462262. In British stone, 50 kg equals 7 stone and 12.23 pounds.',
    formula: 'Weight in Pounds (lbs) = Weight in Kilograms (kg) * 2.20462262',
    stepByStepMath: [
      'Step 1: Multiply 50 by 2.20462262: 50 * 2.20462262 = 110.231131.',
      'Step 2: Round to two decimal places: 110.23 lbs.',
      'Step 3: Convert fractional pounds to ounces: 0.2311 * 16 = 3.7 ounces.',
      'Step 4: Final combined result: 110 lbs 3.7 oz.'
    ],
    parentToolSlug: 'kg-to-lbs-converter',
    parentToolName: 'Kilograms to Pounds Converter',
    tableHeaders: ['Kilograms (kg)', 'Pounds (lbs)', 'Pounds and Ounces', 'Difference'],
    tableRows: [
      ['48 kg', '105.8219 lbs', '105 lbs 13.1 oz', '-4.41 lbs'],
      ['49 kg', '108.0265 lbs', '108 lbs 0.4 oz', '-2.20 lbs'],
      ['50 kg', '110.2311 lbs', '110 lbs 3.7 oz', 'Exact baseline'],
      ['51 kg', '112.4358 lbs', '112 lbs 7.0 oz', '+2.20 lbs'],
      ['52 kg', '114.6404 lbs', '114 lbs 10.2 oz', '+4.41 lbs']
    ],
    faqs: [
      {
        question: 'What is 50 kg in pounds on luggage scales?',
        answer: '50 kg on luggage scales equals 110.23 pounds. Most airline baggage allowances capped at 50 lbs correspond to 22.68 kg, not 50 kg.'
      }
    ]
  },
  {
    slug: '150-lbs-in-kg',
    title: '150 lbs in Kilograms (kg): Exact Conversion & Formula',
    subtitle: '150 pounds is equal to exactly 68.0389 kilograms. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 150,
    fromUnit: 'lbs',
    toValue: 68.0389,
    toUnit: 'kg',
    resultHeadline: '150 lbs = 68.0389 kg',
    answerCapsule: '150 pounds equals exactly 68.0389 kilograms (approx 68.04 kg). To convert pounds to kilograms, multiply the pound value by the international legal standard 0.45359237, or divide by 2.20462262.',
    formula: 'Weight in Kilograms (kg) = Weight in Pounds (lbs) * 0.45359237',
    stepByStepMath: [
      'Step 1: Use the legal definition established in 1959: 1 lb = 0.45359237 kg.',
      'Step 2: Multiply 150 by 0.45359237: 150 * 0.45359237 = 68.0388555 kg.',
      'Step 3: Round to four decimal places: 68.0389 kg (or 68.04 kg).'
    ],
    parentToolSlug: 'lbs-to-kg-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Grams (g)', 'Difference'],
    tableRows: [
      ['145 lbs', '65.7709 kg', '65,771 g', '-2.27 kg'],
      ['148 lbs', '67.1317 kg', '67,132 g', '-0.91 kg'],
      ['150 lbs', '68.0389 kg', '68,039 g', 'Exact baseline'],
      ['152 lbs', '68.9460 kg', '68,946 g', '+0.91 kg'],
      ['155 lbs', '70.3068 kg', '70,307 g', '+2.27 kg']
    ],
    faqs: [
      {
        question: 'How do you convert 150 lbs to kg mentally?',
        answer: 'Cut 150 in half to get 75, then subtract roughly 10% of that (7.5) to arrive at 67.5 kg. The true value is 68.04 kg.'
      }
    ]
  },
  {
    slug: '160-lbs-in-kg',
    title: '160 lbs in Kilograms (kg): Exact Conversion & Formula',
    subtitle: '160 pounds is equal to exactly 72.5748 kilograms. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 160,
    fromUnit: 'lbs',
    toValue: 72.5748,
    toUnit: 'kg',
    resultHeadline: '160 lbs = 72.5748 kg',
    answerCapsule: '160 pounds equals exactly 72.5748 kilograms (approx 72.57 kg). To convert 160 lbs to kg, multiply 160 by 0.45359237, which yields 72.57 kg.',
    formula: 'Weight in Kilograms (kg) = Weight in Pounds (lbs) * 0.45359237',
    stepByStepMath: [
      'Step 1: Multiply 160 by 0.45359237: 160 * 0.45359237 = 72.5747792 kg.',
      'Step 2: Round to standard two-decimal precision: 72.57 kg.'
    ],
    parentToolSlug: 'lbs-to-kg-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Grams (g)', 'Difference'],
    tableRows: [
      ['158 lbs', '71.6676 kg', '71,668 g', '-0.91 kg'],
      ['159 lbs', '72.1212 kg', '72,121 g', '-0.45 kg'],
      ['160 lbs', '72.5748 kg', '72,575 g', 'Exact baseline'],
      ['161 lbs', '73.0284 kg', '73,028 g', '+0.45 kg'],
      ['162 lbs', '73.4820 kg', '73,482 g', '+0.91 kg']
    ],
    faqs: [
      {
        question: 'What is 160 lbs in kg on medical scales?',
        answer: '160 lbs reads as 72.57 kg on clinical digital scales.'
      }
    ]
  },
  {
    slug: '180-lbs-in-kg',
    title: '180 lbs in Kilograms (kg): Exact Conversion & Formula',
    subtitle: '180 pounds is equal to exactly 81.6466 kilograms. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 180,
    fromUnit: 'lbs',
    toValue: 81.6466,
    toUnit: 'kg',
    resultHeadline: '180 lbs = 81.6466 kg',
    answerCapsule: '180 pounds equals exactly 81.6466 kilograms (approx 81.65 kg). To convert 180 lbs to kg, multiply 180 by the legal constant 0.45359237.',
    formula: 'Weight in Kilograms (kg) = Weight in Pounds (lbs) * 0.45359237',
    stepByStepMath: [
      'Step 1: Multiply 180 by 0.45359237: 180 * 0.45359237 = 81.6466266 kg.',
      'Step 2: Round to two decimal places: 81.65 kg.'
    ],
    parentToolSlug: 'lbs-to-kg-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Grams (g)', 'Difference'],
    tableRows: [
      ['175 lbs', '79.3787 kg', '79,379 g', '-2.27 kg'],
      ['178 lbs', '80.7394 kg', '80,739 g', '-0.91 kg'],
      ['180 lbs', '81.6466 kg', '81,647 g', 'Exact baseline'],
      ['182 lbs', '82.5538 kg', '82,554 g', '+0.91 kg'],
      ['185 lbs', '83.9146 kg', '83,915 g', '+2.27 kg']
    ],
    faqs: [
      {
        question: 'What is 180 lbs in kg for combat sports weight classes?',
        answer: '180 lbs is 81.65 kg, which sits near the light heavyweight limit (81 kg / 178.6 lbs) in amateur boxing and Olympic sports.'
      }
    ]
  },
  {
    slug: '200-lbs-in-kg',
    title: '200 lbs in Kilograms (kg): Exact Conversion & Formula',
    subtitle: '200 pounds is equal to exactly 90.7185 kilograms. Learn the calculation formula, step-by-step math, and view the adjacent conversion table.',
    category: 'Weight & Mass',
    fromValue: 200,
    fromUnit: 'lbs',
    toValue: 90.7185,
    toUnit: 'kg',
    resultHeadline: '200 lbs = 90.7185 kg',
    answerCapsule: '200 pounds equals exactly 90.7185 kilograms (approx 90.72 kg). To calculate 200 lbs in kg, multiply 200 by 0.45359237, which produces 90.7185 kg.',
    formula: 'Weight in Kilograms (kg) = Weight in Pounds (lbs) * 0.45359237',
    stepByStepMath: [
      'Step 1: Multiply 200 by 0.45359237: 200 * 0.45359237 = 90.718474 kg.',
      'Step 2: Round to standard decimal format: 90.72 kg.'
    ],
    parentToolSlug: 'lbs-to-kg-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Grams (g)', 'Difference'],
    tableRows: [
      ['195 lbs', '88.4505 kg', '88,451 g', '-2.27 kg'],
      ['198 lbs', '89.8113 kg', '89,811 g', '-0.91 kg'],
      ['200 lbs', '90.7185 kg', '90,718 g', 'Exact baseline'],
      ['202 lbs', '91.6257 kg', '91,626 g', '+0.91 kg'],
      ['205 lbs', '92.9864 kg', '92,986 g', '+2.27 kg']
    ],
    faqs: [
      {
        question: 'Is 200 lbs close to 90 kg or 100 kg?',
        answer: '200 lbs is 90.72 kg, which is very close to 90 kg and significantly lower than 100 kg (which is 220.46 lbs).'
      }
    ]
  },
  {
    slug: '100-c-in-f',
    title: '100 Celsius in Fahrenheit (°F): Boiling Point Conversion',
    subtitle: '100 degrees Celsius is equal to exactly 212 degrees Fahrenheit. Learn the conversion formula, boiling point properties, and step-by-step math.',
    category: 'Temperature',
    fromValue: 100,
    fromUnit: '°C',
    toValue: 212,
    toUnit: '°F',
    resultHeadline: '100 °C = 212 °F',
    answerCapsule: '100 degrees Celsius equals exactly 212 degrees Fahrenheit (212°F). At standard sea-level atmospheric pressure (1 atm), 100°C / 212°F marks the boiling point of pure water.',
    formula: 'Temperature in Fahrenheit (°F) = (Temperature in Celsius * 9/5) + 32',
    stepByStepMath: [
      'Step 1: Multiply 100 by 9: 100 * 9 = 900.',
      'Step 2: Divide 900 by 5: 900 / 5 = 180.',
      'Step 3: Add 32: 180 + 32 = 212°F.'
    ],
    parentToolSlug: 'temperature-converter',
    parentToolName: 'Temperature Converter',
    tableHeaders: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)', 'Description'],
    tableRows: [
      ['90 °C', '194.0 °F', '363.15 K', 'Hot brewing temperature'],
      ['95 °C', '203.0 °F', '368.15 K', 'Near boiling water'],
      ['100 °C', '212.0 °F', '373.15 K', 'Water boiling point (1 atm)'],
      ['105 °C', '221.0 °F', '378.15 K', 'Pressure cooker baseline'],
      ['110 °C', '230.0 °F', '383.15 K', 'Autoclave sterilization range']
    ],
    faqs: [
      {
        question: 'Why does 100 Celsius equal 212 Fahrenheit?',
        answer: 'The Celsius scale defines freezing at 0 and boiling at 100 (a 100-degree span), while Fahrenheit defines freezing at 32 and boiling at 212 (a 180-degree span). The ratio 180/100 equals 9/5.'
      }
    ]
  },
  {
    slug: '0-c-in-f',
    title: '0 Celsius in Fahrenheit (°F): Freezing Point Conversion',
    subtitle: '0 degrees Celsius is equal to exactly 32 degrees Fahrenheit. Learn the conversion formula, freezing point properties, and step-by-step math.',
    category: 'Temperature',
    fromValue: 0,
    fromUnit: '°C',
    toValue: 32,
    toUnit: '°F',
    resultHeadline: '0 °C = 32 °F',
    answerCapsule: '0 degrees Celsius equals exactly 32 degrees Fahrenheit (32°F). At sea-level air pressure, 0°C / 32°F represents the freezing and melting point of pure water.',
    formula: 'Temperature in Fahrenheit (°F) = (Temperature in Celsius * 9/5) + 32',
    stepByStepMath: [
      'Step 1: Multiply 0 by 9/5: 0 * 1.8 = 0.',
      'Step 2: Add 32: 0 + 32 = 32°F.'
    ],
    parentToolSlug: 'temperature-converter',
    parentToolName: 'Temperature Converter',
    tableHeaders: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)', 'Description'],
    tableRows: [
      ['-5 °C', '23.0 °F', '268.15 K', 'Sub-freezing winter air'],
      ['-2 °C', '28.4 °F', '271.15 K', 'Light frost'],
      ['0 °C', '32.0 °F', '273.15 K', 'Water freezing point'],
      ['2 °C', '35.6 °F', '275.15 K', 'Refrigerator safe temperature'],
      ['5 °C', '41.0 °F', '278.15 K', 'Cool spring day']
    ],
    faqs: [
      {
        question: 'Is 0 degrees Celsius cold?',
        answer: 'Yes. 0 degrees Celsius is the temperature at which water freezes into ice, requiring winter clothing.'
      }
    ]
  },
  {
    slug: '37-c-in-f',
    title: '37 Celsius in Fahrenheit (°F): Normal Body Temperature',
    subtitle: '37 degrees Celsius is equal to exactly 98.6 degrees Fahrenheit. Learn the conversion formula, medical baseline norms, and step-by-step math.',
    category: 'Temperature',
    fromValue: 37,
    fromUnit: '°C',
    toValue: 98.6,
    toUnit: '°F',
    resultHeadline: '37 °C = 98.6 °F',
    answerCapsule: '37 degrees Celsius equals exactly 98.6 degrees Fahrenheit (98.6°F). This temperature was established by Carl Wunderlich in 1868 as the universal standard for human body temperature.',
    formula: 'Temperature in Fahrenheit (°F) = (Temperature in Celsius * 1.8) + 32',
    stepByStepMath: [
      'Step 1: Multiply 37 by 1.8: 37 * 1.8 = 66.6.',
      'Step 2: Add 32: 66.6 + 32 = 98.6°F.'
    ],
    parentToolSlug: 'temperature-converter',
    parentToolName: 'Temperature Converter',
    tableHeaders: ['Celsius (°C)', 'Fahrenheit (°F)', 'Clinical Status'],
    tableRows: [
      ['36.0 °C', '96.8 °F', 'Low normal body temperature'],
      ['36.5 °C', '97.7 °F', 'Typical resting baseline'],
      ['37.0 °C', '98.6 °F', 'Standard normal human body temperature'],
      ['37.5 °C', '99.5 °F', 'Elevated temperature'],
      ['38.0 °C', '100.4 °F', 'Clinical low-grade fever threshold']
    ],
    faqs: [
      {
        question: 'Is 37.2 C considered a fever?',
        answer: '37.2°C (99.0°F) is normal in the afternoon or after physical exercise. Clinical fevers are defined as 38.0°C (100.4°F) or above.'
      }
    ]
  },
  {
    slug: '98-6-f-in-c',
    title: '98.6 Fahrenheit in Celsius (°C): Human Temperature Conversion',
    subtitle: '98.6 degrees Fahrenheit is equal to exactly 37.0 degrees Celsius. Learn the reverse conversion formula and step-by-step math.',
    category: 'Temperature',
    fromValue: 98.6,
    fromUnit: '°F',
    toValue: 37,
    toUnit: '°C',
    resultHeadline: '98.6 °F = 37 °C',
    answerCapsule: '98.6 degrees Fahrenheit equals exactly 37 degrees Celsius (37.0°C). To convert Fahrenheit to Celsius, subtract 32 from 98.6 to get 66.6, then multiply by 5/9 to reach 37.0°C.',
    formula: 'Temperature in Celsius (°C) = (Temperature in Fahrenheit - 32) * 5/9',
    stepByStepMath: [
      'Step 1: Subtract 32 from 98.6: 98.6 - 32 = 66.6.',
      'Step 2: Multiply 66.6 by 5: 66.6 * 5 = 333.',
      'Step 3: Divide 333 by 9: 333 / 9 = 37.0°C.'
    ],
    parentToolSlug: 'temperature-converter',
    parentToolName: 'Temperature Converter',
    tableHeaders: ['Fahrenheit (°F)', 'Celsius (°C)', 'Clinical Status'],
    tableRows: [
      ['97.0 °F', '36.1 °C', 'Morning baseline'],
      ['98.6 °F', '37.0 °C', 'Standard normal reference'],
      ['99.5 °F', '37.5 °C', 'Mild elevation'],
      ['100.4 °F', '38.0 °C', 'Clinical fever threshold']
    ],
    faqs: [
      {
        question: 'What temperature is 98.6 F in Celsius?',
        answer: '98.6°F is exactly 37.0°C.'
      }
    ]
  },
  {
    slug: '20-percent-of-100',
    title: '20 Percent of 100: Exact Formula & Calculation',
    subtitle: '20 percent of 100 is equal to exactly 20. Learn the percentage formula, quick mental math shortcuts, and view the discount table.',
    category: 'Percentages & Finance',
    fromValue: '20% of 100',
    fromUnit: 'percent',
    toValue: 20,
    toUnit: 'value',
    resultHeadline: '20% of 100 = 20',
    answerCapsule: '20 percent of 100 is 20. Because percent literally means per hundred, calculating any percentage of 100 returns that exact number. If you receive a 20% discount on a 100 dollar item, you save 20 dollars and pay 80 dollars.',
    formula: 'Result = (Percentage / 100) * Total Value',
    stepByStepMath: [
      'Step 1: Convert 20% to a decimal: 20 / 100 = 0.20.',
      'Step 2: Multiply 0.20 by 100: 0.20 * 100 = 20.',
      'Step 3: Final answer: 20.'
    ],
    parentToolSlug: 'percentage-calculator',
    parentToolName: 'Percentage Calculator',
    tableHeaders: ['Percentage', 'Calculation', 'Result', 'Discounted Price (from $100)'],
    tableRows: [
      ['10% of 100', '0.10 * 100', '10', '$90.00'],
      ['15% of 100', '0.15 * 100', '15', '$85.00'],
      ['20% of 100', '0.20 * 100', '20', '$80.00'],
      ['25% of 100', '0.25 * 100', '25', '$75.00'],
      ['30% of 100', '0.30 * 100', '30', '$70.00']
    ],
    faqs: [
      {
        question: 'How do you calculate 20 percent of any number quickly?',
        answer: 'Find 10% by shifting the decimal one spot to the left, then double that number. For example, 10% of 80 is 8, so 20% is 16.'
      }
    ]
  },
  {
    slug: '15-percent-of-50',
    title: '15 Percent of 50: Exact Formula & Calculation',
    subtitle: '15 percent of 50 is equal to exactly 7.5. Learn the percentage formula, tipping shortcuts, and step-by-step math.',
    category: 'Percentages & Finance',
    fromValue: '15% of 50',
    fromUnit: 'percent',
    toValue: 7.5,
    toUnit: 'value',
    resultHeadline: '15% of 50 = 7.5',
    answerCapsule: '15 percent of 50 is 7.5. On a 50 dollar bill, a 15% tip equals 7.50 dollars, bringing the grand total to 57.50 dollars. Alternatively, you can calculate 50% of 15, which also equals 7.5.',
    formula: 'Result = (15 / 100) * 50 = 0.15 * 50 = 7.5',
    stepByStepMath: [
      'Step 1: Divide 15 by 100: 15 / 100 = 0.15.',
      'Step 2: Multiply 0.15 by 50: 0.15 * 50 = 7.5.',
      'Step 3: Alternatively, swap: 50% of 15 = half of 15 = 7.5.'
    ],
    parentToolSlug: 'percentage-calculator',
    parentToolName: 'Percentage Calculator',
    tableHeaders: ['Percentage', 'Calculation', 'Result', 'Tip on $50 Bill'],
    tableRows: [
      ['10% of 50', '0.10 * 50', '5.0', '$55.00 Total'],
      ['15% of 50', '0.15 * 50', '7.5', '$57.50 Total'],
      ['18% of 50', '0.18 * 50', '9.0', '$59.00 Total'],
      ['20% of 50', '0.20 * 50', '10.0', '$60.00 Total']
    ],
    faqs: [
      {
        question: 'Why does 15% of 50 equal 50% of 15?',
        answer: 'Percentages are reversible because multiplication is commutative: x% of y equals (x * y) / 100, which is identical to (y * x) / 100.'
      }
    ]
  },
  {
    slug: '5-feet-8-inches-in-cm',
    title: '5 Feet 8 Inches in cm: Exact Height Conversion',
    subtitle: '5 feet 8 inches is equal to exactly 172.72 centimeters. Learn the height conversion formula, step-by-step math, and view the comparison chart.',
    category: 'Length & Height',
    fromValue: '5 ft 8 in',
    fromUnit: 'ft/in',
    toValue: 172.72,
    toUnit: 'cm',
    resultHeadline: '5 ft 8 in = 172.72 cm',
    answerCapsule: '5 feet 8 inches equals exactly 172.72 centimeters (approx 173 cm). In meters, 5 ft 8 in is 1.7272 meters. To convert, multiply total inches (68 inches) by the international standard 2.54 centimeters per inch.',
    formula: 'Height in cm = (Feet * 12 + Inches) * 2.54',
    stepByStepMath: [
      'Step 1: Convert feet to inches: 5 feet * 12 inches/foot = 60 inches.',
      'Step 2: Add remaining inches: 60 + 8 = 68 inches.',
      'Step 3: Multiply by 2.54 cm per inch: 68 * 2.54 = 172.72 cm.'
    ],
    parentToolSlug: 'height-converter',
    parentToolName: 'Height Converter',
    tableHeaders: ['Feet and Inches', 'Total Inches', 'Centimeters (cm)', 'Meters (m)'],
    tableRows: [
      ['5 ft 6 in', '66 in', '167.64 cm', '1.68 m'],
      ['5 ft 7 in', '67 in', '170.18 cm', '1.70 m'],
      ['5 ft 8 in', '68 in', '172.72 cm', '1.73 m'],
      ['5 ft 9 in', '69 in', '175.26 cm', '1.75 m'],
      ['5 ft 10 in', '70 in', '177.80 cm', '1.78 m']
    ],
    faqs: [
      {
        question: 'Is 5 ft 8 considered average height?',
        answer: 'In the United States, 5 feet 8 inches is close to the average adult male height (5 ft 9 in) and above the average adult female height (5 ft 4 in).'
      }
    ]
  },
  {
    slug: '6-feet-in-cm',
    title: '6 Feet in cm: Exact Height Conversion & Formula',
    subtitle: '6 feet is equal to exactly 182.88 centimeters. Learn the height conversion formula, step-by-step math, and view the comparison chart.',
    category: 'Length & Height',
    fromValue: '6 ft',
    fromUnit: 'ft',
    toValue: 182.88,
    toUnit: 'cm',
    resultHeadline: '6 ft = 182.88 cm',
    answerCapsule: '6 feet equals exactly 182.88 centimeters (approx 183 cm), or 1.8288 meters. To calculate 6 feet in centimeters, multiply 72 inches by 2.54.',
    formula: 'Height in cm = (6 * 12) * 2.54 = 72 * 2.54 = 182.88 cm',
    stepByStepMath: [
      'Step 1: Convert feet to inches: 6 * 12 = 72 inches.',
      'Step 2: Multiply by 2.54: 72 * 2.54 = 182.88 cm.'
    ],
    parentToolSlug: 'height-converter',
    parentToolName: 'Height Converter',
    tableHeaders: ['Feet and Inches', 'Total Inches', 'Centimeters (cm)', 'Meters (m)'],
    tableRows: [
      ['5 ft 11 in', '71 in', '180.34 cm', '1.80 m'],
      ['6 ft 0 in', '72 in', '182.88 cm', '1.83 m'],
      ['6 ft 1 in', '73 in', '185.42 cm', '1.85 m'],
      ['6 ft 2 in', '74 in', '187.96 cm', '1.88 m']
    ],
    faqs: [
      {
        question: 'Is 6 feet tall in Europe?',
        answer: 'Yes. 6 feet equals 183 cm, which is taller than average across most European nations where the average male height is between 178 cm and 180 cm.'
      }
    ]
  },
  {
    slug: '10-km-in-miles',
    title: '10 km in Miles: Exact Distance Conversion & Formula',
    subtitle: '10 kilometers is equal to exactly 6.21371 miles. Learn the conversion formula, standard 10K race pace calculations, and view the comparison chart.',
    category: 'Distance & Running',
    fromValue: 10,
    fromUnit: 'km',
    toValue: 6.21371,
    toUnit: 'miles',
    resultHeadline: '10 km = 6.21371 miles',
    answerCapsule: '10 kilometers equals exactly 6.21371 miles (commonly rounded to 6.2 miles for road races and running events). To convert 10 km to miles, multiply 10 by the standard factor 0.621371, or divide 10 by 1.609344.',
    formula: 'Miles = Kilometers * 0.62137119',
    stepByStepMath: [
      'Step 1: Identify the standard mile conversion ratio: 1 km = 0.621371 miles.',
      'Step 2: Multiply 10 by 0.621371: 10 * 0.621371 = 6.21371 miles.',
      'Step 3: Round for everyday road running: 6.21 miles.'
    ],
    parentToolSlug: 'miles-to-kilometers-converter',
    parentToolName: 'Miles to Kilometers Converter',
    tableHeaders: ['Kilometers (km)', 'Miles (mi)', 'Standard Race Name', 'Difference'],
    tableRows: [
      ['5 km', '3.1068 mi', '5K Run', '-3.11 mi'],
      ['10 km', '6.2137 mi', '10K Race', 'Exact baseline'],
      ['15 km', '9.3205 mi', '15K Run', '+3.11 mi'],
      ['21.097 km', '13.1094 mi', 'Half Marathon', '+6.90 mi'],
      ['42.195 km', '26.2188 mi', 'Full Marathon', '+20.01 mi']
    ],
    faqs: [
      {
        question: 'How long does it take to walk or run 10 km in miles?',
        answer: 'An average runner completes a 10 km (6.21 mile) race in 50 to 65 minutes. A brisk walker completes 10 km in roughly 90 to 120 minutes.'
      },
      {
        question: 'What is the quick mental shortcut for km to miles?',
        answer: 'Multiply the kilometers by 6, then drop the last digit. For 10 km: 10 * 6 = 60, giving approximately 6.0 to 6.2 miles.'
      }
    ]
  },
  {
    slug: '5-miles-in-km',
    title: '5 Miles in km: Exact Road Distance & Formula',
    subtitle: '5 miles is equal to exactly 8.04672 kilometers. Learn the distance conversion formula, step-by-step math, and view the comparison chart.',
    category: 'Distance & Running',
    fromValue: 5,
    fromUnit: 'miles',
    toValue: 8.04672,
    toUnit: 'km',
    resultHeadline: '5 miles = 8.04672 km',
    answerCapsule: '5 miles equals exactly 8.04672 kilometers (approx 8.05 km). To convert 5 miles to kilometers, multiply 5 by the international standard conversion factor 1.609344.',
    formula: 'Kilometers = Miles * 1.609344',
    stepByStepMath: [
      'Step 1: Use the international mile conversion constant: 1 mile = 1.609344 km.',
      'Step 2: Multiply 5 by 1.609344: 5 * 1.609344 = 8.04672 km.',
      'Step 3: Round for road travel: 8.05 km.'
    ],
    parentToolSlug: 'miles-to-kilometers-converter',
    parentToolName: 'Miles to Kilometers Converter',
    tableHeaders: ['Miles (mi)', 'Kilometers (km)', 'Meters (m)', 'Walking Time (avg)'],
    tableRows: [
      ['3 mi', '4.8280 km', '4,828 m', '45-60 min'],
      ['4 mi', '6.4374 km', '6,437 m', '60-80 min'],
      ['5 mi', '8.0467 km', '8,047 m', '75-100 min'],
      ['6 mi', '9.6560 km', '9,656 m', '90-120 min']
    ],
    faqs: [
      {
        question: 'How many steps is 5 miles in km?',
        answer: '5 miles (8.05 km) equals approximately 10,000 to 11,500 steps for an average adult stride of 2.2 to 2.5 feet.'
      }
    ]
  },
  {
    slug: '100-celsius-in-fahrenheit',
    title: '100 Celsius in Fahrenheit: Boiling Point & Conversion',
    subtitle: '100 degrees Celsius is equal to exactly 212 degrees Fahrenheit. Learn the temperature conversion formula, boiling point physics, and quick calculation tricks.',
    category: 'Temperature',
    fromValue: 100,
    fromUnit: '°C',
    toValue: 212,
    toUnit: '°F',
    resultHeadline: '100 °C = 212 °F',
    answerCapsule: '100 degrees Celsius equals exactly 212 degrees Fahrenheit at standard sea-level atmospheric pressure (1 atm). This represents the boiling point of pure water. To calculate, multiply 100 by 9/5 (1.8) and add 32.',
    formula: '°F = (°C * 9/5) + 32 = (100 * 1.8) + 32 = 212 °F',
    stepByStepMath: [
      'Step 1: Multiply Celsius by 9/5 (1.8): 100 * 1.8 = 180.',
      'Step 2: Add 32 offset: 180 + 32 = 212.',
      'Step 3: Result: 100 °C = 212 °F exactly.'
    ],
    parentToolSlug: 'fahrenheit-to-celsius-converter',
    parentToolName: 'Fahrenheit to Celsius Converter',
    tableHeaders: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)', 'Physical State / Milestone'],
    tableRows: [
      ['90 °C', '194 °F', '363.15 K', 'Hot tea brewing temperature'],
      ['95 °C', '203 °F', '368.15 K', 'French press coffee brewing'],
      ['100 °C', '212 °F', '373.15 K', 'Water boiling point (sea level)'],
      ['105 °C', '221 °F', '378.15 K', 'Pressure cooker interior']
    ],
    faqs: [
      {
        question: 'Does water always boil at 100 Celsius and 212 Fahrenheit?',
        answer: 'Water boils at 100 °C (212 °F) at sea level. At higher altitudes, atmospheric pressure drops, causing water to boil at lower temperatures (for example, 95 °C in Denver, Colorado).'
      }
    ]
  },
  {
    slug: '0-celsius-in-fahrenheit',
    title: '0 Celsius in Fahrenheit: Freezing Point & Formula',
    subtitle: '0 degrees Celsius is equal to exactly 32 degrees Fahrenheit. Learn the temperature conversion formula, freezing point facts, and view adjacent temperatures.',
    category: 'Temperature',
    fromValue: 0,
    fromUnit: '°C',
    toValue: 32,
    toUnit: '°F',
    resultHeadline: '0 °C = 32 °F',
    answerCapsule: '0 degrees Celsius equals exactly 32 degrees Fahrenheit. This temperature marks the freezing point of water at standard atmospheric pressure. In Kelvin, 0 °C is 273.15 K.',
    formula: '°F = (0 * 9/5) + 32 = 0 + 32 = 32 °F',
    stepByStepMath: [
      'Step 1: Multiply 0 by 1.8: 0 * 1.8 = 0.',
      'Step 2: Add 32: 0 + 32 = 32.',
      'Step 3: Result: 0 °C = 32 °F.'
    ],
    parentToolSlug: 'fahrenheit-to-celsius-converter',
    parentToolName: 'Fahrenheit to Celsius Converter',
    tableHeaders: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)', 'Description'],
    tableRows: [
      ['-5 °C', '23 °F', '268.15 K', 'Moderate freeze'],
      ['-2 °C', '28.4 °F', '271.15 K', 'Light frost'],
      ['0 °C', '32 °F', '273.15 K', 'Water freezing point'],
      ['2 °C', '35.6 °F', '275.15 K', 'Cold refrigeration'],
      ['5 °C', '41 °F', '278.15 K', 'Chilly autumn morning']
    ],
    faqs: [
      {
        question: 'Is 0 Celsius warm or cold?',
        answer: '0 °C is freezing cold. It is the temperature where liquid water turns to solid ice and frost forms on roadways.'
      }
    ]
  },
  {
    slug: '98-6-fahrenheit-in-celsius',
    title: '98.6 Fahrenheit in Celsius: Normal Body Temp Conversion',
    subtitle: '98.6 degrees Fahrenheit is equal to exactly 37.0 degrees Celsius. Learn the body temperature conversion formula and medical fever benchmarks.',
    category: 'Temperature',
    fromValue: 98.6,
    fromUnit: '°F',
    toValue: 37.0,
    toUnit: '°C',
    resultHeadline: '98.6 °F = 37.0 °C',
    answerCapsule: '98.6 degrees Fahrenheit equals exactly 37.0 degrees Celsius (37 °C). This is widely recognized as the traditional standard human body temperature. A medical fever in adults is typically defined as 100.4 °F (38.0 °C) or higher.',
    formula: '°C = (98.6 - 32) * 5/9 = 66.6 * 5/9 = 37.0 °C',
    stepByStepMath: [
      'Step 1: Subtract 32 from 98.6: 98.6 - 32 = 66.6.',
      'Step 2: Multiply 66.6 by 5: 66.6 * 5 = 333.',
      'Step 3: Divide 333 by 9: 333 / 9 = 37.0 °C exactly.'
    ],
    parentToolSlug: 'fahrenheit-to-celsius-converter',
    parentToolName: 'Fahrenheit to Celsius Converter',
    tableHeaders: ['Fahrenheit (°F)', 'Celsius (°C)', 'Clinical Assessment'],
    tableRows: [
      ['97.0 °F', '36.1 °C', 'Normal low body temperature'],
      ['98.6 °F', '37.0 °C', 'Standard baseline body temperature'],
      ['99.5 °F', '37.5 °C', 'Elevated body temperature'],
      ['100.4 °F', '38.0 °C', 'Official clinical fever threshold'],
      ['102.0 °F', '38.9 °C', 'High fever']
    ],
    faqs: [
      {
        question: 'What is a fever in Celsius?',
        answer: 'A fever is medically diagnosed when body temperature reaches 38.0 °C (100.4 °F) or above.'
      }
    ]
  },
  {
    slug: '1-gallon-in-liters',
    title: '1 Gallon in Liters: Exact US & Imperial Volume',
    subtitle: '1 US liquid gallon equals 3.78541 liters, while 1 UK Imperial gallon equals 4.54609 liters. Learn both formulas, fuel conversions, and kitchen ratios.',
    category: 'Volume & Capacity',
    fromValue: 1,
    fromUnit: 'gal',
    toValue: 3.78541,
    toUnit: 'L',
    resultHeadline: '1 US Gallon = 3.78541 Liters',
    answerCapsule: '1 US liquid gallon equals exactly 3.785411784 liters (approx 3.79 L). If you are using the British Imperial gallon, 1 imperial gallon equals 4.54609 liters. To convert US gallons to liters, multiply by 3.78541.',
    formula: 'Liters = US Gallons * 3.785411784',
    stepByStepMath: [
      'Step 1: Confirm gallon standard (US Liquid vs UK Imperial).',
      'Step 2: Multiply US Gallon by 3.78541: 1 * 3.78541 = 3.78541 L.',
      'Step 3: Round for everyday liquids: 3.79 Liters.'
    ],
    parentToolSlug: 'gallons-to-liters-converter',
    parentToolName: 'Gallons to Liters Converter',
    tableHeaders: ['US Gallons (gal)', 'Liters (L)', 'Quarts (qt)', 'Fluid Ounces (fl oz)'],
    tableRows: [
      ['1 gal', '3.7854 L', '4 qt', '128 fl oz'],
      ['2 gal', '7.5708 L', '8 qt', '256 fl oz'],
      ['5 gal', '18.9271 L', '20 qt', '640 fl oz'],
      ['10 gal', '37.8541 L', '40 qt', '1,280 fl oz']
    ],
    faqs: [
      {
        question: 'Why is a UK gallon larger than a US gallon?',
        answer: 'In 1824, Britain redefined the Imperial gallon based on the volume of 10 pounds of distilled water (4.546 L), while the US retained the older Queen Anne wine gallon of 231 cubic inches (3.785 L).'
      }
    ]
  },
  {
    slug: '1-cup-in-tablespoons',
    title: '1 Cup in Tablespoons: Kitchen Measurement Conversion',
    subtitle: '1 US cup is equal to exactly 16 tablespoons. Learn the quick kitchen calculation formula, butter stick equivalents, and view the culinary volume chart.',
    category: 'Cooking & Kitchen',
    fromValue: 1,
    fromUnit: 'cup',
    toValue: 16,
    toUnit: 'tbsp',
    resultHeadline: '1 Cup = 16 Tablespoons',
    answerCapsule: '1 US cup equals exactly 16 tablespoons (tbsp). In fluid ounces, 1 cup equals 8 fluid ounces or 48 teaspoons. If you are baking with butter, 1 cup equals 2 standard sticks (16 tbsp).',
    formula: 'Tablespoons = Cups * 16',
    stepByStepMath: [
      'Step 1: Use the standard culinary ratio: 1 cup = 16 tablespoons.',
      'Step 2: Multiply cups by 16: 1 * 16 = 16 tbsp.',
      'Step 3: In butter terms: 16 tbsp = 2 sticks of butter (8 oz).'
    ],
    parentToolSlug: 'cups-to-tablespoons-converter',
    parentToolName: 'Cups to Tablespoons Converter',
    tableHeaders: ['Cups', 'Tablespoons (tbsp)', 'Fluid Ounces (fl oz)', 'Butter Sticks'],
    tableRows: [
      ['1/4 cup', '4 tbsp', '2 fl oz', '1/2 stick'],
      ['1/3 cup', '5.33 tbsp (5 tbsp + 1 tsp)', '2.67 fl oz', '2/3 stick'],
      ['1/2 cup', '8 tbsp', '4 fl oz', '1 stick'],
      ['3/4 cup', '12 tbsp', '6 fl oz', '1.5 sticks'],
      ['1 cup', '16 tbsp', '8 fl oz', '2 sticks']
    ],
    faqs: [
      {
        question: 'How many tablespoons are in half a cup?',
        answer: 'There are exactly 8 tablespoons in 1/2 cup.'
      }
    ]
  },
  {
    slug: '150-lbs-in-kg',
    title: '150 lbs in kg: Exact Weight Conversion & Formula',
    subtitle: '150 pounds is equal to exactly 68.0389 kilograms. Learn the body weight conversion formula, step-by-step math, and adjacent weight charts.',
    category: 'Weight & Mass',
    fromValue: 150,
    fromUnit: 'lbs',
    toValue: 68.0389,
    toUnit: 'kg',
    resultHeadline: '150 lbs = 68.0389 kg',
    answerCapsule: '150 pounds equals exactly 68.0389 kilograms (approx 68.04 kg). To convert 150 lbs to kg, divide 150 by 2.20462262, or multiply 150 by 0.45359237. In stones, 150 lbs is 10 stone and 10 pounds.',
    formula: 'Kilograms = Pounds / 2.20462262 = 150 * 0.45359237',
    stepByStepMath: [
      'Step 1: Identify the standard pound to kg factor: 1 lb = 0.45359237 kg.',
      'Step 2: Multiply 150 by 0.45359237: 150 * 0.45359237 = 68.0388555 kg.',
      'Step 3: Round to four decimal places: 68.0389 kg.'
    ],
    parentToolSlug: 'pounds-to-kilograms-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Stones & lbs', 'Difference'],
    tableRows: [
      ['145 lbs', '65.7709 kg', '10 st 5 lbs', '-5 lbs'],
      ['150 lbs', '68.0389 kg', '10 st 10 lbs', 'Exact baseline'],
      ['155 lbs', '70.3068 kg', '11 st 1 lb', '+5 lbs'],
      ['160 lbs', '72.5748 kg', '11 st 6 lbs', '+10 lbs']
    ],
    faqs: [
      {
        question: 'How to convert 150 lbs to kg in your head?',
        answer: 'Divide 150 in half to get 75, then subtract 10% of 75 (which is 7.5). 75 minus 7.5 equals 67.5 kg, very close to the exact 68.04 kg.'
      }
    ]
  },
  {
    slug: '200-lbs-in-kg',
    title: '200 lbs in kg: Exact Weight Conversion & Formula',
    subtitle: '200 pounds is equal to exactly 90.7185 kilograms. Learn the body weight conversion formula, step-by-step math, and adjacent weight charts.',
    category: 'Weight & Mass',
    fromValue: 200,
    fromUnit: 'lbs',
    toValue: 90.7185,
    toUnit: 'kg',
    resultHeadline: '200 lbs = 90.7185 kg',
    answerCapsule: '200 pounds equals exactly 90.7185 kilograms (approx 90.72 kg). To convert 200 lbs to kg, multiply 200 by 0.45359237. In British stones, 200 lbs equals 14 stone and 4 pounds.',
    formula: 'Kilograms = 200 * 0.45359237 = 90.718474 kg',
    stepByStepMath: [
      'Step 1: Take the international conversion constant: 1 lb = 0.45359237 kg.',
      'Step 2: Multiply 200 by 0.45359237: 200 * 0.45359237 = 90.718474.',
      'Step 3: Round to four decimal places: 90.7185 kg.'
    ],
    parentToolSlug: 'pounds-to-kilograms-converter',
    parentToolName: 'Pounds to Kilograms Converter',
    tableHeaders: ['Pounds (lbs)', 'Kilograms (kg)', 'Stones & lbs', 'Difference'],
    tableRows: [
      ['190 lbs', '86.1826 kg', '13 st 8 lbs', '-10 lbs'],
      ['195 lbs', '88.4505 kg', '13 st 13 lbs', '-5 lbs'],
      ['200 lbs', '90.7185 kg', '14 st 4 lbs', 'Exact baseline'],
      ['205 lbs', '92.9864 kg', '14 st 9 lbs', '+5 lbs'],
      ['210 lbs', '95.2544 kg', '15 st 0 lbs', '+10 lbs']
    ],
    faqs: [
      {
        question: 'What is 200 lbs in stone and pounds?',
        answer: '200 pounds is equal to 14 stone and 4 pounds.'
      }
    ]
  },
  {
    slug: '100-grams-in-ounces',
    title: '100 Grams in Ounces: Exact Kitchen & Mass Conversion',
    subtitle: '100 grams is equal to exactly 3.5274 ounces. Learn the culinary weight conversion formula, step-by-step math, and adjacent cooking measurements.',
    category: 'Weight & Mass',
    fromValue: 100,
    fromUnit: 'g',
    toValue: 3.5274,
    toUnit: 'oz',
    resultHeadline: '100 g = 3.5274 oz',
    answerCapsule: '100 grams equals exactly 3.527396195 ounces (approx 3.53 oz). To convert 100 grams to ounces, divide 100 by 28.349523, or multiply 100 by 0.03527396.',
    formula: 'Ounces = Grams / 28.349523125',
    stepByStepMath: [
      'Step 1: Identify conversion factor: 1 oz = 28.349523 grams.',
      'Step 2: Divide 100 by 28.349523: 100 / 28.349523 = 3.527396 oz.',
      'Step 3: Round to four decimal places: 3.5274 oz.'
    ],
    parentToolSlug: 'ounces-to-grams-converter',
    parentToolName: 'Ounces to Grams Converter',
    tableHeaders: ['Grams (g)', 'Ounces (oz)', 'Pounds (lbs)', 'Common Recipe Item'],
    tableRows: [
      ['50 g', '1.7637 oz', '0.1102 lbs', 'Standard chocolate square'],
      ['100 g', '3.5274 oz', '0.2205 lbs', 'Medium apple or cup of flour'],
      ['150 g', '5.2911 oz', '0.3307 lbs', 'Can of tuna (drained)'],
      ['200 g', '7.0548 oz', '0.4409 lbs', 'Cup of granulated sugar'],
      ['250 g', '8.8185 oz', '0.5512 lbs', 'Block of European butter']
    ],
    faqs: [
      {
        question: 'How many ounces is a 100g bar of chocolate?',
        answer: 'A 100g bar of chocolate weighs approximately 3.53 ounces.'
      }
    ]
  },
  {
    slug: '60-mph-in-kmh',
    title: '60 mph in km/h: Speed Limit & Highway Conversion',
    subtitle: '60 miles per hour is equal to exactly 96.5606 kilometers per hour. Learn the driving velocity formula, highway speed equivalents, and view the comparison chart.',
    category: 'Speed & Velocity',
    fromValue: 60,
    fromUnit: 'mph',
    toValue: 96.5606,
    toUnit: 'km/h',
    resultHeadline: '60 mph = 96.5606 km/h',
    answerCapsule: '60 miles per hour equals exactly 96.56064 kilometers per hour (approx 96.6 km/h). In meters per second, 60 mph is 26.82 m/s. To calculate, multiply 60 by 1.609344.',
    formula: 'km/h = mph * 1.609344 = 60 * 1.609344 = 96.56064',
    stepByStepMath: [
      'Step 1: Take the international speed constant: 1 mph = 1.609344 km/h.',
      'Step 2: Multiply 60 by 1.609344: 60 * 1.609344 = 96.56064 km/h.',
      'Step 3: Round for speedometer reading: 96.6 km/h.'
    ],
    parentToolSlug: 'speed-converter',
    parentToolName: 'Speed Converter',
    tableHeaders: ['Miles per Hour (mph)', 'Kilometers per Hour (km/h)', 'Meters per Second (m/s)', 'Highway Context'],
    tableRows: [
      ['50 mph', '80.4672 km/h', '22.35 m/s', 'Rural secondary roads'],
      ['55 mph', '88.5139 km/h', '24.59 m/s', 'Standard US highway limit'],
      ['60 mph', '96.5606 km/h', '26.82 m/s', 'Expressway speed'],
      ['65 mph', '104.6074 km/h', '29.06 m/s', 'Interstate speed limit'],
      ['70 mph', '112.6541 km/h', '31.29 m/s', 'Fast Interstate corridor']
    ],
    faqs: [
      {
        question: 'What is 60 mph on a European speedometer?',
        answer: 'On a European speedometer, 60 mph corresponds to roughly 97 km/h, usually rounded to the 100 km/h highway speed marker.'
      }
    ]
  },
  {
    slug: '100-kmh-in-mph',
    title: '100 km/h in mph: Speed Limit & Highway Conversion',
    subtitle: '100 kilometers per hour is equal to exactly 62.1371 miles per hour. Learn the speed conversion formula, European highway comparisons, and view the velocity chart.',
    category: 'Speed & Velocity',
    fromValue: 100,
    fromUnit: 'km/h',
    toValue: 62.1371,
    toUnit: 'mph',
    resultHeadline: '100 km/h = 62.1371 mph',
    answerCapsule: '100 kilometers per hour equals exactly 62.137119 miles per hour (approx 62.1 mph). 100 km/h is the standard national speed limit on highways across Canada, Australia, and parts of Europe. To calculate, multiply 100 by 0.621371.',
    formula: 'mph = km/h * 0.62137119 = 100 * 0.62137119 = 62.1371',
    stepByStepMath: [
      'Step 1: Identify standard speed multiplier: 1 km/h = 0.621371 mph.',
      'Step 2: Multiply 100 by 0.621371: 100 * 0.621371 = 62.1371 mph.',
      'Step 3: Round for vehicle driving: 62.1 mph.'
    ],
    parentToolSlug: 'speed-converter',
    parentToolName: 'Speed Converter',
    tableHeaders: ['Kilometers per Hour (km/h)', 'Miles per Hour (mph)', 'Meters per Second (m/s)', 'Road Type'],
    tableRows: [
      ['80 km/h', '49.7097 mph', '22.22 m/s', 'Single-lane country road'],
      ['90 km/h', '55.9234 mph', '25.00 m/s', 'Regional highway'],
      ['100 km/h', '62.1371 mph', '27.78 m/s', 'Standard international highway'],
      ['110 km/h', '68.3508 mph', '30.56 m/s', 'High-speed motorway'],
      ['120 km/h', '74.5645 mph', '33.33 m/s', 'Express tollway']
    ],
    faqs: [
      {
        question: 'Is 100 km/h fast for a car?',
        answer: '100 km/h (62.1 mph) is standard cruising speed on modern motorways and dual-carriageway highways worldwide.'
      }
    ]
  },
  {
    slug: 'hex-ffffff-in-rgb',
    title: '#FFFFFF in RGB: Exact Color Code Conversion',
    subtitle: 'Hex color #FFFFFF is equal to rgb(255, 255, 255). Learn the hexadecimal to decimal conversion formula, CSS syntax, and color properties.',
    category: 'Developer & Color',
    fromValue: '#FFFFFF',
    fromUnit: 'HEX',
    toValue: 'rgb(255, 255, 255)',
    toUnit: 'RGB',
    resultHeadline: '#FFFFFF = rgb(255, 255, 255)',
    answerCapsule: 'Hex code #FFFFFF corresponds to rgb(255, 255, 255) in the standard sRGB color space. In HSL, it represents hsl(0, 0%, 100%). It represents pure white light where all three red, green, and blue primary color channels are set to maximum intensity.',
    formula: 'Red: 0xFF = 255, Green: 0xFF = 255, Blue: 0xFF = 255',
    stepByStepMath: [
      'Step 1: Separate the hex pairs: R = FF, G = FF, B = FF.',
      'Step 2: Convert FF from base-16 to base-10: (15 * 16) + 15 = 240 + 15 = 255.',
      'Step 3: Combine channels into CSS syntax: rgb(255, 255, 255).'
    ],
    parentToolSlug: 'hex-to-rgb-converter',
    parentToolName: 'Hex to RGB Converter',
    tableHeaders: ['Hex Code', 'RGB Syntax', 'HSL Syntax', 'Color Name'],
    tableRows: [
      ['#FFFFFF', 'rgb(255, 255, 255)', 'hsl(0, 0%, 100%)', 'Pure White'],
      ['#F8FAFC', 'rgb(248, 250, 252)', 'hsl(210, 40%, 98%)', 'Slate 50 (Off-White)'],
      ['#F3F4F6', 'rgb(243, 244, 246)', 'hsl(210, 14%, 96%)', 'Gray 100'],
      ['#E5E7EB', 'rgb(229, 231, 235)', 'hsl(218, 11%, 91%)', 'Gray 200']
    ],
    faqs: [
      {
        question: 'What is short hex for #FFFFFF?',
        answer: 'The 3-digit shorthand in CSS for #FFFFFF is #FFF.'
      }
    ]
  },
  {
    slug: 'hex-000000-in-rgb',
    title: '#000000 in RGB: Exact Black Color Code Conversion',
    subtitle: 'Hex color #000000 is equal to rgb(0, 0, 0). Learn the hexadecimal to decimal conversion formula, CSS syntax, and dark mode palette values.',
    category: 'Developer & Color',
    fromValue: '#000000',
    fromUnit: 'HEX',
    toValue: 'rgb(0, 0, 0)',
    toUnit: 'RGB',
    resultHeadline: '#000000 = rgb(0, 0, 0)',
    answerCapsule: 'Hex code #000000 corresponds to rgb(0, 0, 0) in the standard sRGB color model. In HSL, it is hsl(0, 0%, 0%). It represents true black, where red, green, and blue light emitters are completely turned off (0% luminance).',
    formula: 'Red: 0x00 = 0, Green: 0x00 = 0, Blue: 0x00 = 0',
    stepByStepMath: [
      'Step 1: Extract the two-digit hex pairs: R = 00, G = 00, B = 00.',
      'Step 2: Convert base-16 to base-10: (0 * 16) + 0 = 0.',
      'Step 3: Combine channels: rgb(0, 0, 0).'
    ],
    parentToolSlug: 'hex-to-rgb-converter',
    parentToolName: 'Hex to RGB Converter',
    tableHeaders: ['Hex Code', 'RGB Syntax', 'HSL Syntax', 'Color Name'],
    tableRows: [
      ['#000000', 'rgb(0, 0, 0)', 'hsl(0, 0%, 0%)', 'True Black'],
      ['#09090B', 'rgb(9, 9, 11)', 'hsl(240, 10%, 4%)', 'Zinc 950 (Dark Theme UI)'],
      ['#111827', 'rgb(17, 24, 39)', 'hsl(222, 47%, 11%)', 'Gray 900'],
      ['#18181B', 'rgb(24, 24, 27)', 'hsl(240, 6%, 10%)', 'Zinc 900']
    ],
    faqs: [
      {
        question: 'What is 3-digit shorthand for #000000?',
        answer: 'The valid CSS shorthand is #000.'
      }
    ]
  },
  {
    slug: '1-gb-in-mb',
    title: '1 GB in MB: Exact Data Storage Conversion (Decimal vs Binary)',
    subtitle: '1 Gigabyte (GB) equals 1,000 Megabytes in decimal (SI), or 1,024 Megabytes in binary (GiB). Learn both standards, disk space differences, and formulas.',
    category: 'Data & Storage',
    fromValue: 1,
    fromUnit: 'GB',
    toValue: 1000,
    toUnit: 'MB',
    resultHeadline: '1 GB = 1,000 MB (SI) / 1,024 MB (Binary)',
    answerCapsule: '1 Gigabyte (GB) equals exactly 1,000 Megabytes (MB) under the international SI decimal standard (used by hard drive manufacturers and networking). In computer operating systems (RAM and Windows binary), 1 Gibibyte (GiB) equals 1,024 Mebibytes (MiB).',
    formula: 'Decimal: 1 GB = 1,000 MB (10^9 bytes) | Binary: 1 GiB = 1,024 MiB (2^30 bytes)',
    stepByStepMath: [
      'Step 1: Check standard (SI decimal vs Binary memory).',
      'Step 2: Decimal calculation (Storage/ISP): 1 * 1,000 = 1,000 MB.',
      'Step 3: Binary calculation (RAM/Windows): 1 * 1,024 = 1,024 MiB.',
      'Step 4: Understand why a 1,000 GB drive shows as 931 GB in Windows.'
    ],
    parentToolSlug: 'data-storage-converter',
    parentToolName: 'Data Storage Converter',
    tableHeaders: ['Gigabytes (GB)', 'Decimal Megabytes (MB)', 'Binary Megabytes (MiB)', 'Equivalent Storage'],
    tableRows: [
      ['0.5 GB', '500 MB', '512 MiB', 'Approx 150 MP3 songs'],
      ['1 GB', '1,000 MB', '1,024 MiB', 'Approx 300 photos or 1 hour SD video'],
      ['2 GB', '2,000 MB', '2,048 MiB', 'Approx 1 full-length movie'],
      ['4 GB', '4,000 MB', '4,096 MiB', 'Minimum modern OS RAM requirement'],
      ['8 GB', '8,000 MB', '8,192 MiB', 'Standard laptop RAM']
    ],
    faqs: [
      {
        question: 'Why does Windows report less storage than the drive packaging?',
        answer: 'Hard drive manufacturers sell drives measured in decimal gigabytes (1 GB = 1,000,000,000 bytes), while Windows computes storage in binary gibibytes (1 GiB = 1,073,741,824 bytes), resulting in an apparent 7% difference.'
      }
    ]
  }
]

export function getAllConversions(): ConversionItem[] {
  const seen = new Set<string>()
  return CONVERSIONS_DATA.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

export function getConversionBySlug(slug: string): ConversionItem | undefined {
  return CONVERSIONS_DATA.find(c => c.slug === slug)
}
