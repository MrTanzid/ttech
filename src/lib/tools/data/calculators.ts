import { ToolItem } from '../types'

export const CALCULATOR_TOOLS: ToolItem[] = [
  // Basic and Everyday Calculators
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: 'percentage-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Calculate percentages, percentage increase or decrease, and find what percent one number is of another.',
    longDescription: 'The Percentage Calculator is an essential everyday tool for calculating tips, markups, discounts, tax rates, test scores, and financial adjustments. Compute values instantly with step-by-step arithmetic explanations.',
    keywords: ['percentage calculator', 'percent calculator', 'calculate percentage online', 'percentage increase', 'percentage decrease', 'ratio', 'fraction to percent', 'free percentage calculator'],
    engine: 'calculator',
    subType: 'percentage',
    relatedSlugs: ['average-calculator', 'discount-calculator', 'sales-tax-calculator', 'ratio-calculator'],
    formula: 'P = (Value / Total) * 100 or Amount = Total * (Percentage / 100)',
    howToUse: [
      'Choose the calculation mode (What is X% of Y, X is what % of Y, or % Change).',
      'Enter the numerical values into the input fields.',
      'View the real-time calculated percentage and detailed formula breakdown.',
      'Copy the calculated answer with one click.'
    ],
    examples: [
      { title: 'Percentage of a Number', input: '15% of $80.00', output: '$12.00', explanation: '80 * 0.15 = 12' },
      { title: 'Percentage Increase', input: 'From 50 to 75', output: '+50%', explanation: '((75 - 50) / 50) * 100 = 50%' }
    ],
    faqs: [
      { question: 'How do I calculate a percentage increase or decrease?', answer: 'Subtract the original value from the new value, divide the difference by the original value, and multiply by 100.' },
      { question: 'How do you find what percent one number is of another?', answer: 'Divide the part (numerator) by the whole total (denominator) and multiply by 100. For example, 25 out of 200 is (25 / 200) * 100 = 12.5%.' },
      { question: 'What is the difference between percentage change and percentage points?', answer: 'Percentage change measures the relative proportion of change from a starting baseline. Percentage points represent the arithmetic difference between two percentage values.' },
      { question: 'Is this calculator free and private?', answer: 'Yes, all calculations run locally in your browser with zero data sent to external servers.' }
    ],
    popularity: 98,
    isFeatured: true
  },
  {
    id: 'average-calculator',
    name: 'Average Calculator',
    slug: 'average-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'education'],
    description: 'Calculate the arithmetic mean, median, mode, range, and sum of any series of numbers.',
    longDescription: 'Quickly find the average (arithmetic mean), median, mode, geometric mean, and total count for any list of comma- or space-separated numbers.',
    keywords: ['average', 'mean', 'median', 'mode', 'sum', 'math', 'statistics'],
    engine: 'calculator',
    subType: 'average',
    relatedSlugs: ['percentage-calculator', 'standard-deviation-calculator', 'mean-median-and-mode-calculator'],
    formula: 'Mean = Sum of elements / Total count',
    howToUse: ['Enter numbers separated by commas, spaces, or newlines.', 'Review the computed Mean, Median, Mode, Range, and Sum.', 'Copy the statistics to your clipboard.'],
    popularity: 85
  },
  {
    id: 'fraction-calculator',
    name: 'Fraction Calculator',
    slug: 'fraction-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'education'],
    description: 'Add, subtract, multiply, and divide fractions and mixed numbers with step-by-step reduction.',
    longDescription: 'Easily solve fraction arithmetic including addition, subtraction, multiplication, and division. Simplifies fractions to their lowest terms and displays equivalent decimals.',
    keywords: ['fraction', 'mixed fraction', 'math', 'simplify fraction', 'numerator', 'denominator'],
    engine: 'calculator',
    subType: 'fraction',
    relatedSlugs: ['decimal-calculator', 'ratio-calculator', 'percentage-calculator'],
    popularity: 80
  },
  {
    id: 'ratio-calculator',
    name: 'Ratio Calculator',
    slug: 'ratio-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Simplify ratios, scale proportions up or down, and solve for missing ratio terms (A:B = C:D).',
    longDescription: 'Solve proportional problems for cooking recipes, screen aspect ratios, photography, scale models, and business margins.',
    keywords: ['ratio', 'proportion', 'scale ratio', 'aspect ratio', 'simplify ratio'],
    engine: 'calculator',
    subType: 'ratio',
    relatedSlugs: ['fraction-calculator', 'percentage-calculator', 'recipe-scaler'],
    popularity: 76
  },
  {
    id: 'decimal-calculator',
    name: 'Decimal Calculator',
    slug: 'decimal-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'education'],
    description: 'Perform precise decimal operations with rounding options and fraction conversions.',
    longDescription: 'Calculate decimal addition, subtraction, multiplication, and division without floating point precision errors.',
    keywords: ['decimal', 'floating point', 'rounding', 'precision math'],
    engine: 'calculator',
    subType: 'decimal',
    relatedSlugs: ['fraction-calculator', 'rounding-calculator', 'standard-calculator'],
    popularity: 70
  },
  {
    id: 'scientific-calculator',
    name: 'Scientific Calculator',
    slug: 'scientific-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'education'],
    description: 'Advanced scientific calculator with trigonometry, logarithms, powers, roots, and constants.',
    longDescription: 'A complete scientific calculator supporting sin, cos, tan, log, ln, square root, exponentiation, factorials, radians, and degrees.',
    keywords: ['scientific calculator', 'trigonometry', 'logarithm', 'sine', 'cosine', 'powers', 'roots'],
    engine: 'calculator',
    subType: 'scientific',
    relatedSlugs: ['standard-calculator', 'square-root-calculator', 'equation-solver'],
    popularity: 92,
    isFeatured: true
  },
  {
    id: 'standard-calculator',
    name: 'Standard Calculator',
    slug: 'standard-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'A clean, responsive basic calculator for everyday addition, subtraction, multiplication, and division.',
    longDescription: 'Fast, full-featured on-screen desk calculator with memory buttons (M+, M-, MR, MC), history log, and keyboard input support.',
    keywords: ['calculator', 'basic calculator', 'math', 'standard calculator'],
    engine: 'calculator',
    subType: 'standard',
    relatedSlugs: ['scientific-calculator', 'percentage-calculator', 'rounding-calculator'],
    popularity: 90
  },
  {
    id: 'rounding-calculator',
    name: 'Rounding Calculator',
    slug: 'rounding-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators'],
    description: 'Round numbers to the nearest tenth, hundredth, thousandth, integer, or significant figures.',
    longDescription: 'Round any decimal up, down, or half-even (banker rounding) to specified decimal places or significant figures.',
    keywords: ['round number', 'rounding', 'decimal places', 'significant figures'],
    engine: 'calculator',
    subType: 'rounding',
    relatedSlugs: ['decimal-calculator', 'percentage-calculator'],
    popularity: 65
  },
  {
    id: 'random-number-generator',
    name: 'Random Number Generator',
    slug: 'random-number-generator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'generators'],
    description: 'Generate customizable random numbers, integers, and sequences with min/max bounds and no duplicates.',
    longDescription: 'Create cryptographically strong random numbers within custom ranges for raffles, sampling, lotteries, and games.',
    keywords: ['random number', 'rng', 'random integer', 'dice roll', 'random generator'],
    engine: 'generator',
    subType: 'random-number',
    relatedSlugs: ['lottery-number-generator', 'secure-random-number-generator', 'password-generator'],
    popularity: 94
  },
  {
    id: 'square-root-calculator',
    name: 'Square Root Calculator',
    slug: 'square-root-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'education'],
    description: 'Calculate the square root, cube root, and nth root of any positive number with decimal precision.',
    longDescription: 'Quickly find principal square roots, simplified radicals, and higher-order roots with instant calculations.',
    keywords: ['square root', 'cube root', 'radical', 'nth root', 'math'],
    engine: 'calculator',
    subType: 'square-root',
    relatedSlugs: ['scientific-calculator', 'standard-calculator'],
    popularity: 74
  },

  // Money and Finance Calculators
  {
    id: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    slug: 'mortgage-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Calculate monthly mortgage payments (PITI) including principal, interest, property taxes, and home insurance.',
    longDescription: 'Estimate your monthly mortgage payments, total interest paid, and full amortization schedule based on home price, down payment, loan term, and interest rate.',
    keywords: ['mortgage', 'home loan', 'monthly payment', 'amortization', 'interest rate', 'PITI', 'real estate'],
    engine: 'calculator',
    subType: 'mortgage',
    relatedSlugs: ['loan-calculator', 'auto-loan-calculator', 'compound-interest-calculator', 'rent-affordability-calculator'],
    formula: 'M = P * [r(1+r)^n] / [(1+r)^n - 1]',
    howToUse: [
      'Enter the purchase price of the home.',
      'Specify your down payment amount or percentage.',
      'Set the loan term in years (e.g. 15 or 30 years) and the annual interest rate.',
      'Optionally include annual property tax, homeowner insurance, and HOA fees.',
      'Inspect the monthly payment breakdown and total interest costs.'
    ],
    popularity: 99,
    isFeatured: true
  },
  {
    id: 'loan-calculator',
    name: 'Loan Calculator',
    slug: 'loan-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Compute monthly loan payments, total payoff cost, and interest for personal, business, or student loans.',
    longDescription: 'Calculate fixed-rate loan amortization, monthly installment amount, and interest savings from extra payments.',
    keywords: ['loan calculator', 'personal loan', 'emi calculator', 'monthly payment', 'interest payoff'],
    engine: 'calculator',
    subType: 'loan',
    relatedSlugs: ['mortgage-calculator', 'auto-loan-calculator', 'debt-payoff-calculator'],
    popularity: 91
  },
  {
    id: 'auto-loan-calculator',
    name: 'Auto Loan Calculator',
    slug: 'auto-loan-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Estimate monthly car payments, total loan cost, vehicle sales tax, and trade-in value impact.',
    longDescription: 'Determine car financing affordability with trade-in value, vehicle price, state sales tax, dealer fees, and loan duration.',
    keywords: ['auto loan', 'car payment', 'car loan calculator', 'vehicle financing'],
    engine: 'calculator',
    subType: 'auto-loan',
    relatedSlugs: ['loan-calculator', 'sales-tax-calculator', 'mortgage-calculator'],
    popularity: 88
  },
  {
    id: 'interest-calculator',
    name: 'Interest Calculator',
    slug: 'interest-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Calculate simple and annual interest accrued on personal loans, deposits, and promissory notes.',
    longDescription: 'Compute simple interest using I = P * r * t with detailed comparisons against compounding frequencies.',
    keywords: ['interest calculator', 'simple interest', 'interest rate', 'finance'],
    engine: 'calculator',
    subType: 'interest',
    relatedSlugs: ['compound-interest-calculator', 'savings-calculator', 'loan-calculator'],
    popularity: 83
  },
  {
    id: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    slug: 'compound-interest-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Simulate long-term investment growth with monthly contributions and annual compound interest.',
    longDescription: 'See how your wealth grows over time with compound interest. Supports daily, monthly, quarterly, and annual compounding with recurring deposits.',
    keywords: ['compound interest', 'investment calculator', 'APY', 'savings growth', 'wealth builder'],
    engine: 'calculator',
    subType: 'compound-interest',
    relatedSlugs: ['savings-calculator', 'retirement-calculator', 'interest-calculator'],
    formula: 'A = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]',
    popularity: 96,
    isFeatured: true
  },
  {
    id: 'savings-calculator',
    name: 'Savings Calculator',
    slug: 'savings-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Determine how much to save monthly to reach your financial goals by a specific target date.',
    longDescription: 'Calculate target savings balances, emergency funds, or vacation funds with recurring deposits and APY yields.',
    keywords: ['savings goal', 'savings calculator', 'emergency fund', 'target savings'],
    engine: 'calculator',
    subType: 'savings',
    relatedSlugs: ['compound-interest-calculator', 'budget-calculator', 'retirement-calculator'],
    popularity: 85
  },
  {
    id: 'budget-calculator',
    name: 'Budget Calculator',
    slug: 'budget-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Allocate your monthly take-home income using the popular 50/30/20 budgeting rule.',
    longDescription: 'Break down your monthly net income into 50% Needs, 30% Wants, and 20% Savings/Debt to optimize personal finances.',
    keywords: ['50 30 20 budget', 'budget calculator', 'personal finance', 'monthly spending'],
    engine: 'calculator',
    subType: 'budget',
    relatedSlugs: ['paycheck-calculator', 'household-budget-planner', 'savings-calculator'],
    popularity: 84
  },
  {
    id: 'debt-payoff-calculator',
    name: 'Debt Payoff Calculator',
    slug: 'debt-payoff-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Compare Debt Snowball vs Debt Avalanche payoff timelines to eliminate credit cards and loans fast.',
    longDescription: 'Discover how soon you can be debt-free by applying extra monthly payments towards your highest interest or smallest balance debts.',
    keywords: ['debt payoff', 'debt avalanche', 'debt snowball', 'credit card payoff'],
    engine: 'calculator',
    subType: 'debt-payoff',
    relatedSlugs: ['loan-calculator', 'budget-calculator', 'compound-interest-calculator'],
    popularity: 87
  },
  {
    id: 'sales-tax-calculator',
    name: 'Sales Tax Calculator',
    slug: 'sales-tax-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Calculate total purchase price with sales tax or calculate the pre-tax amount from a receipt total.',
    longDescription: 'Easily calculate sales tax amounts in US states and cities, or reverse-calculate original prices before tax.',
    keywords: ['sales tax', 'tax calculator', 'state tax', 'VAT', 'purchase price'],
    engine: 'calculator',
    subType: 'sales-tax',
    relatedSlugs: ['discount-calculator', 'tip-calculator', 'percentage-calculator'],
    popularity: 92
  },
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    slug: 'discount-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Find sale prices after percent-off discounts, dollar coupons, and combined clearance markdowns.',
    longDescription: 'Calculate the final price and total savings on store discounts, Black Friday sales, and double coupon promos.',
    keywords: ['discount calculator', 'sale price', 'percent off', 'coupon', 'savings'],
    engine: 'calculator',
    subType: 'discount',
    relatedSlugs: ['sales-tax-calculator', 'percentage-calculator', 'tip-calculator'],
    popularity: 89
  },
  {
    id: 'tip-calculator',
    name: 'Tip Calculator',
    slug: 'tip-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Calculate restaurant tips, service gratuity, and split the bill evenly between multiple guests.',
    longDescription: 'Quickly compute 15%, 18%, 20%, or custom tip percentages with instant bill splitting and rounding options. Calculate tips on pre-tax or post-tax totals with zero server uploads.',
    keywords: ['tip calculator', 'gratuity calculator', 'split bill calculator', 'restaurant tip percentage', 'calculate tip per person', 'tipping etiquette guide'],
    engine: 'calculator',
    subType: 'tip',
    relatedSlugs: ['split-bill-calculator', 'discount-calculator', 'sales-tax-calculator', 'percentage-calculator'],
    popularity: 97,
    isFeatured: true,
    formula: 'Tip Total = Bill Amount * (Tip Rate / 100) | Final Check = Bill Amount + Tip Total | Per Person Share = Final Check / Guest Count',
    howToUse: [
      'Enter your food and beverage bill subtotal.',
      'Select a standard tip percentage (15%, 18%, 20%, 25%) or type a custom gratuity rate.',
      'Specify the number of diners sharing the bill to compute equal per-person payment amounts.',
      'Review the itemized summary showing the tip amount, final total, and cost per diner.',
      'Click Share or Copy to send payment details to your dining party.'
    ],
    faqs: [
      {
        question: 'What is the customary tip percentage at sit-down restaurants?',
        answer: 'In the United States, 15% is standard for adequate service, 18% for good service, and 20% or more for attentive, high-quality dining.'
      },
      {
        question: 'Should you calculate tips before or after sales tax?',
        answer: 'Etiquette experts and the National Restaurant Association recommend calculating tips on the pre-tax food and beverage subtotal so you do not pay a gratuity on state and local taxes.'
      },
      {
        question: 'What should you do if auto-gratuity is already on the receipt?',
        answer: 'Check your itemized bill for service fees or automatic gratuity (commonly 18% for groups of 6 or more). If included, you do not need to add an extra tip unless service was exceptional.'
      },
      {
        question: 'How much should you tip for food delivery and takeout?',
        answer: 'For food delivery, tip 15% to 20% with a $3 to $5 minimum for inclement weather or long distances. For counter takeout, 10% is customary for packaging.'
      },
      {
        question: 'Is this tip calculator private?',
        answer: 'Yes. All math runs 100% locally in your browser memory with zero network transfers.'
      }
    ],
    examples: [
      {
        title: 'Dinner for Two with 20% Gratuity',
        input: 'Bill: $65.00 | Tip: 20% | Guests: 2',
        output: 'Tip: $13.00 | Total: $78.00 | Per Person: $39.00',
        explanation: '$65.00 multiplied by 0.20 equals $13.00 tip. Total bill of $78.00 split equally between 2 guests equals $39.00 each.'
      }
    ]
  },
  {
    id: 'paycheck-calculator',
    name: 'US Take-Home Paycheck Calculator',
    slug: 'paycheck-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Calculate net US take-home pay with 2024 and 2025 federal tax brackets, FICA taxes, state withholding, and 401k.',
    longDescription: 'Calculate your exact net take-home paycheck across federal income tax brackets, FICA Social Security and Medicare withholding, state income tax, and pre-tax deductions for weekly, biweekly, semimonthly, and monthly pay frequencies.',
    keywords: [
      'us paycheck calculator',
      'take home pay calculator',
      'net pay calculator',
      'salary take home pay',
      'federal tax withholding calculator',
      'fica calculator',
      'biweekly paycheck calculator',
      'hourly to take home pay'
    ],
    engine: 'calculator',
    subType: 'paycheck',
    relatedSlugs: ['hourly-to-salary-calculator', 'overtime-pay-calculator', 'compound-interest-calculator', 'household-budget-planner'],
    formula: 'Net Pay = Gross Income - Federal Tax - FICA (6.2% SS + 1.45% Medicare) - State Tax - Pre-Tax Deductions',
    howToUse: [
      'Enter your gross annual salary or hourly wage with standard working hours per week.',
      'Select your pay frequency (Weekly, Bi-Weekly 26x, Semi-Monthly 24x, or Monthly).',
      'Choose your tax filing status (Single, Married Filing Jointly, or Head of Household).',
      'Select your US state to apply state income tax rates or choose 0% for tax-free states.',
      'Input optional pre-tax deductions like 401(k) contributions or health insurance premiums.',
      'Review your estimated net paycheck, tax breakdown progress bar, and annualized deductions.'
    ],
    examples: [
      {
        title: 'Single Earner in Texas ($75,000 Annual Salary)',
        input: '$75,000 / year, Single, Texas (0% State Tax), Biweekly Pay',
        output: '$2,328.85 Net Biweekly ($60,550.00 Annual Take-Home)',
        explanation: 'Gross ($75k) minus Federal Tax (~$8,712) minus FICA ($5,738) equals $60,550 net annual pay divided by 26 biweekly paychecks.'
      },
      {
        title: 'Hourly Worker ($30/hour, 40 hours/week, Single)',
        input: '$30.00 / hour, 40 hrs / week ($62,400 Gross), Biweekly Pay',
        output: '$1,972.15 Net Biweekly ($51,276.00 Annual Take-Home)',
        explanation: '$62,400 annual gross minus standard deductions, federal brackets, and 7.65% FICA withholding.'
      }
    ],
    faqs: [
      {
        question: 'How is net take-home pay calculated in the United States?',
        answer: 'Take-home pay starts with gross wages and subtracts pre-tax deductions (like 401k and HSA), federal income tax withholding based on IRS brackets, FICA taxes (6.2% Social Security up to wage caps and 1.45% Medicare), and applicable state and local income taxes.'
      },
      {
        question: 'What is FICA tax and how much is deducted from my paycheck?',
        answer: 'FICA (Federal Insurance Contributions Act) consists of two mandatory taxes: 6.2% for Social Security (capped at $168,600 for 2024 and $176,100 for 2025) and 1.45% for Medicare (with an additional 0.9% surtax on income over $200,000 for single filers).'
      },
      {
        question: 'Which US states do not have state income tax on earned wages?',
        answer: 'Nine US states have zero state income tax on earned wages: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming.'
      },
      {
        question: 'What is the difference between biweekly and semimonthly paychecks?',
        answer: 'Biweekly workers are paid every two weeks resulting in 26 paychecks per year (two months have three paychecks). Semimonthly workers are paid twice per month (usually on the 15th and last day), resulting in exactly 24 paychecks per year.'
      }
    ],
    popularity: 99,
    isFeatured: true
  },
  {
    id: 'hourly-to-salary-calculator',
    name: 'Hourly to Salary Calculator',
    slug: 'hourly-to-salary-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Convert hourly wage to annual salary, monthly earnings, bi-weekly pay, and daily income.',
    longDescription: 'Calculate full-time annual compensation from an hourly wage assuming standard 40-hour work weeks and paid holidays.',
    keywords: ['hourly to salary', 'wage converter', 'annual salary', 'pay rate', 'compensation'],
    engine: 'calculator',
    subType: 'hourly-salary',
    relatedSlugs: ['paycheck-calculator', 'freelance-rate-calculator', 'work-hours-calculator'],
    popularity: 91
  },
  {
    id: 'inflation-calculator',
    name: 'Inflation Calculator',
    slug: 'inflation-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Calculate the purchasing power of the US Dollar across historical years based on CPI index changes.',
    longDescription: 'Determine how inflation erodes cash purchasing power and find the equivalent value of dollars across different decades.',
    keywords: ['inflation calculator', 'cpi', 'purchasing power', 'dollar value', 'historical inflation'],
    engine: 'calculator',
    subType: 'inflation',
    relatedSlugs: ['retirement-calculator', 'compound-interest-calculator'],
    popularity: 82
  },
  {
    id: 'retirement-calculator',
    name: 'Retirement Calculator',
    slug: 'retirement-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work'],
    description: 'Plan your retirement savings nest egg, estimated monthly retirement income, and 4% safe withdrawal rate.',
    longDescription: 'Calculate how much you need to save for retirement based on current age, target retirement age, expected return, and annual spending.',
    keywords: ['retirement calculator', '401k', 'nest egg', 'fire calculator', 'pension', 'ira'],
    engine: 'calculator',
    subType: 'retirement',
    relatedSlugs: ['compound-interest-calculator', 'savings-calculator', 'budget-calculator'],
    popularity: 89
  },
  {
    id: 'how-long-will-my-money-last-calculator',
    name: 'How Long Will My Money Last Calculator',
    slug: 'how-long-will-my-money-last-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'business-work', 'everyday-life'],
    description: 'Calculate how many years and months your savings or retirement nest egg will last based on monthly withdrawals, ROI, and inflation.',
    longDescription: 'Determine your portfolio longevity and retirement drawdown timeline. Enter your starting balance, monthly withdrawal rate, expected investment return, and inflation to view exact depletion schedules and safe withdrawal comparisons.',
    keywords: [
      'how long will my money last calculator',
      'savings depletion calculator',
      'retirement drawdown calculator',
      'how long will savings last',
      'nest egg calculator',
      'portfolio longevity calculator',
      'safe withdrawal rate calculator'
    ],
    engine: 'calculator',
    subType: 'money-longevity',
    relatedSlugs: ['retirement-calculator', 'savings-calculator', 'compound-interest-calculator', 'inflation-calculator'],
    popularity: 95,
    formula: 'NPER(r/12, -Withdrawal, PresentValue, 0) adjusted for monthly real return (r - i)',
    howToUse: [
      'Enter your total current savings balance or retirement nest egg.',
      'Input your planned monthly withdrawal amount.',
      'Specify your expected annual investment return rate (ROI) and expected inflation rate.',
      'Toggle inflation-adjusted spending if you plan to increase withdrawals each year to match inflation.',
      'Examine the exact duration in years and months your funds will last alongside the year-by-year amortization schedule.'
    ]
  },

  // Health and Fitness Calculators
  {
    id: 'bmi-calculator',
    name: 'BMI Calculator',
    slug: 'bmi-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate Body Mass Index (BMI) using US Customary (lbs, ft/in) or Metric units with CDC classification ranges.',
    longDescription: 'Quickly find your Body Mass Index (BMI), healthy weight ranges, and category (Underweight, Normal, Overweight, Obese) using verified CDC formulas.',
    keywords: ['bmi calculator', 'body mass index', 'healthy weight', 'height weight chart'],
    engine: 'calculator',
    subType: 'bmi',
    relatedSlugs: ['ideal-weight-calculator', 'calorie-calculator', 'body-fat-calculator', 'bmr-calculator'],
    formula: 'US: BMI = 703 * (weight_lbs / height_inches^2) | Metric: weight_kg / height_m^2',
    howToUse: [
      'Select US Units (lbs, feet, inches) or Metric Units (kg, cm).',
      'Enter your height and weight.',
      'View your BMI score and CDC weight category bracket.',
      'Inspect recommended healthy weight ranges for your height.'
    ],
    popularity: 98,
    isFeatured: true
  },
  {
    id: 'calorie-calculator',
    name: 'Calorie Calculator',
    slug: 'calorie-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate daily calorie needs to maintain, lose, or gain weight based on activity level and goals.',
    longDescription: 'Estimate your maintenance calories and daily deficit for steady 1 lb/week or 2 lb/week fat loss.',
    keywords: ['calorie calculator', 'daily calories', 'weight loss calories', 'macro calculator'],
    engine: 'calculator',
    subType: 'calorie',
    relatedSlugs: ['bmr-calculator', 'tdee-calculator', 'bmi-calculator', 'water-intake-calculator'],
    popularity: 94
  },
  {
    id: 'bmr-calculator',
    name: 'BMR Calculator',
    slug: 'bmr-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate Basal Metabolic Rate using the Mifflin-St Jeor formula to determine baseline energy burn at rest.',
    longDescription: 'Determine the exact number of calories your body burns at complete rest to maintain vital organ functions.',
    keywords: ['bmr calculator', 'basal metabolic rate', 'mifflin st jeor', 'metabolism'],
    engine: 'calculator',
    subType: 'bmr',
    relatedSlugs: ['tdee-calculator', 'calorie-calculator', 'bmi-calculator'],
    popularity: 88
  },
  {
    id: 'tdee-calculator',
    name: 'TDEE Calculator',
    slug: 'tdee-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate Total Daily Energy Expenditure (TDEE) based on your exercise routine and lifestyle activity.',
    longDescription: 'Find your exact total daily calorie burn factoring in sedentary, light, moderate, or heavy athletic routines.',
    keywords: ['tdee calculator', 'total daily energy expenditure', 'maintenance calories', 'fitness'],
    engine: 'calculator',
    subType: 'tdee',
    relatedSlugs: ['bmr-calculator', 'calorie-calculator', 'pace-calculator'],
    popularity: 90
  },
  {
    id: 'ideal-weight-calculator',
    name: 'Ideal Weight Calculator',
    slug: 'ideal-weight-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Determine your ideal body weight range based on the Devine, Robinson, Miller, and Hamwi medical formulas.',
    longDescription: 'Compare established medical equations for ideal body weight based on biological sex and height.',
    keywords: ['ideal weight', 'healthy weight range', 'hamwi formula', 'devine formula'],
    engine: 'calculator',
    subType: 'ideal-weight',
    relatedSlugs: ['bmi-calculator', 'body-fat-calculator', 'calorie-calculator'],
    popularity: 83
  },
  {
    id: 'body-fat-calculator',
    name: 'Body Fat Calculator',
    slug: 'body-fat-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Estimate body fat percentage using the U.S. Navy circumference method with tape measurements.',
    longDescription: 'Calculate body fat percentage and lean muscle mass using neck, waist, and hip circumference measurements.',
    keywords: ['body fat calculator', 'navy body fat', 'fat percentage', 'lean mass'],
    engine: 'calculator',
    subType: 'body-fat',
    relatedSlugs: ['bmi-calculator', 'ideal-weight-calculator', 'tdee-calculator'],
    popularity: 86
  },
  {
    id: 'pace-calculator',
    name: 'Pace Calculator',
    slug: 'pace-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate running pace per mile or kilometer for 5K, 10K, half marathon, and marathon race goals.',
    longDescription: 'Convert between running speed (mph/kph) and pace (minutes per mile/km) to pace your race workouts perfectly.',
    keywords: ['pace calculator', 'running pace', 'marathon pace', 'mile time', '5k pace'],
    engine: 'calculator',
    subType: 'pace',
    relatedSlugs: ['running-time-calculator', 'speed-converter', 'tdee-calculator'],
    popularity: 87
  },
  {
    id: 'running-time-calculator',
    name: 'Running Time Calculator',
    slug: 'running-time-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Predict race finish times for 5K, 10K, Half-Marathon, and 26.2 Marathon using Cameron or Riegel formulas.',
    longDescription: 'Forecast finish times for major running race distances based on your recent training times.',
    keywords: ['running time', 'race predictor', 'marathon finish time', 'running calculator'],
    engine: 'calculator',
    subType: 'running-time',
    relatedSlugs: ['pace-calculator', 'time-calculator'],
    popularity: 79
  },
  {
    id: 'water-intake-calculator',
    name: 'Water Intake Calculator',
    slug: 'water-intake-calculator',
    primaryCategory: 'calculators',
    categories: ['calculators', 'everyday-life'],
    description: 'Calculate recommended daily water intake in ounces, cups, and liters based on body weight and activity.',
    longDescription: 'Determine your optimal daily hydration target based on weight, workout duration, and environmental climate.',
    keywords: ['water intake', 'hydration calculator', 'daily water', 'ounces of water'],
    engine: 'calculator',
    subType: 'water-intake',
    relatedSlugs: ['calorie-calculator', 'bmi-calculator', 'cups-to-tablespoons-converter'],
    popularity: 82
  }
]

