'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { TeaCup } from './tea-cup'
import { StatCard } from './stat-card'
import { ShareFooter } from './share-footer'

const CHAI_PRICE = 80 // Rs. per cup
const WORK_HOURS_PER_DAY = 8
const WORK_DAYS_PER_MONTH = 22

type InputMode = 'monthly' | 'hourly'

function getMilkTeaMessage(cups: number): string {
  if (cups === 0) return 'Enter your salary above to find out!'
  if (cups < 50) return 'Bhai, thodi aur mehnat karo!'
  if (cups < 200) return 'Decent hai, par improve kar saktay ho.'
  if (cups < 500) return 'Acha chal raha hai! Chai pi saktay ho.'
  if (cups < 1000) return 'Mashallah! Chai ki kami nahi hogi.'
  if (cups < 5000) return 'Wah bhai wah! Pura mohalla pila do!'
  return 'Billionaire-level chai consumption. Chai badhao!'
}

export function ChaiCalculator() {
  const [inputValue, setInputValue] = useState('')
  const [mode, setMode] = useState<InputMode>('monthly')

  const salary = useMemo(() => {
    const raw = parseFloat(inputValue.replace(/,/g, ''))
    return isNaN(raw) || raw < 0 ? 0 : raw
  }, [inputValue])

  const monthlySalary = useMemo(() => {
    if (mode === 'monthly') return salary
    return salary * WORK_HOURS_PER_DAY * WORK_DAYS_PER_MONTH
  }, [salary, mode])

  const cupsPerMonth = Math.floor(monthlySalary / CHAI_PRICE)
  const cupsPerDay = monthlySalary > 0 ? monthlySalary / 30 / CHAI_PRICE : 0
  const cupsPerYear = cupsPerMonth * 12
  const cupsPerHour =
    mode === 'hourly' ? salary / CHAI_PRICE : monthlySalary / (WORK_HOURS_PER_DAY * WORK_DAYS_PER_MONTH) / CHAI_PRICE

  // Speed 0–1: logarithmic mapping so small values still animate
  const spinSpeed = cupsPerMonth > 0 ? Math.min(1, Math.log10(cupsPerMonth + 1) / 4) : 0

  function handleInput(val: string) {
    // Allow digits and commas only
    const cleaned = val.replace(/[^0-9.,]/g, '')
    setInputValue(cleaned)
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 px-4 py-8 sm:py-12">
      {/* Header */}
      <header className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-widest"
            style={{ background: '#8B4513', color: '#FDF6EC' }}
            aria-hidden="true"
          >
            The Real Budget
          </span>
        </div>
        <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          ChaiBudget
        </h1>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Salary to{' '}
          <span className="font-semibold text-accent">Tapal Dhabba Chai</span>{' '}
          calculator — because this is the only metric that matters.
        </p>
      </header>

      {/* Animated Tea Cup */}
      <div
        className="relative flex flex-col items-center"
        aria-hidden="true"
        style={{ animation: cupsPerMonth > 0 ? 'float 3s ease-in-out infinite' : 'none' }}
      >
        <TeaCup speed={spinSpeed} size={130} />
        <p className="mt-2 text-center text-sm font-medium text-muted-foreground">
          {getMilkTeaMessage(cupsPerMonth)}
        </p>
      </div>

      {/* Input section */}
      <section className="w-full rounded-2xl border border-border bg-card p-5 shadow-sm" aria-label="Salary input">
        {/* Mode toggle */}
        <div className="mb-4 flex rounded-xl border border-border bg-muted p-1" role="group" aria-label="Salary type">
          {(['monthly', 'hourly'] as InputMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200"
              style={
                mode === m
                  ? { background: '#8B4513', color: '#FDF6EC', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }
                  : { color: '#7A5C3A' }
              }
              aria-pressed={mode === m}
            >
              {m === 'monthly' ? 'Monthly Salary' : 'Hourly Rate'}
            </button>
          ))}
        </div>

        <label htmlFor="salary-input" className="mb-1.5 block text-sm font-semibold text-foreground">
          {mode === 'monthly' ? 'Enter your monthly salary (PKR)' : 'Enter your hourly rate (PKR)'}
        </label>
        <div className="relative">
          <span
            className="absolute inset-y-0 left-4 flex items-center text-base font-bold text-muted-foreground"
            aria-hidden="true"
          >
            Rs.
          </span>
          <input
            id="salary-input"
            type="text"
            inputMode="decimal"
            placeholder={mode === 'monthly' ? '50,000' : '500'}
            value={inputValue}
            onChange={(e) => handleInput(e.target.value)}
            className="w-full rounded-xl border border-input bg-background py-3.5 pl-12 pr-4 text-xl font-bold text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            aria-label={mode === 'monthly' ? 'Monthly salary in Pakistani Rupees' : 'Hourly rate in Pakistani Rupees'}
          />
        </div>

        {mode === 'hourly' && monthlySalary > 0 && (
          <p className="mt-2 text-center text-xs text-muted-foreground">
            ≈ Rs. {monthlySalary.toLocaleString('en-PK')} / month
            <span className="ml-1 opacity-60">({WORK_HOURS_PER_DAY}h × {WORK_DAYS_PER_MONTH} days)</span>
          </p>
        )}
      </section>

      {/* Stats Grid */}
      <section className="w-full" aria-label="Chai calculation results">
        <h2 className="sr-only">Your Chai Equivalents</h2>

        {/* Main counter */}
        <div className="mb-4 flex flex-col items-center rounded-2xl p-6 text-center shadow-md" style={{ background: '#8B4513', border: '2px solid #6B3410', boxShadow: '0 6px 24px rgba(139,69,19,0.25)' }}>
          <p className="mb-1 text-sm font-semibold uppercase tracking-widest" style={{ color: 'rgba(253,246,236,0.7)' }}>
            Cups per Month
          </p>
          <div
            className="font-heading text-6xl font-bold leading-none tracking-tight sm:text-7xl"
            style={{ color: '#FDF6EC' }}
            aria-live="polite"
            aria-atomic="true"
            aria-label={`${cupsPerMonth.toLocaleString('en-PK')} cups of chai per month`}
          >
            <AnimatedNumber value={cupsPerMonth} />
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(253,246,236,0.65)' }} aria-hidden="true">
              <path d="M17 8h1a4 4 0 010 8h-1"/><path d="M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>
            </svg>
            <span className="text-xs" style={{ color: 'rgba(253,246,236,0.7)' }}>
              Tapal Dhabba Chai @ Rs. {CHAI_PRICE}/cup
            </span>
          </div>
        </div>

        {/* Sub-stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard
            label="Cups per Day"
            value={cupsPerDay}
            icon="🫖"
            decimals={1}
          />
          <StatCard
            label="Cups per Year"
            value={cupsPerYear}
            icon="📅"
          />
          <StatCard
            label="Per Hour"
            value={cupsPerHour}
            icon="⏰"
            decimals={2}
          />
          <StatCard
            label="Tapal Budget"
            value={cupsPerMonth * CHAI_PRICE}
            prefix="Rs. "
            icon="💰"
          />
        </div>
      </section>

      {/* Fun fact */}
      {cupsPerMonth > 0 && (
        <div className="w-full rounded-2xl border border-border bg-muted/50 px-5 py-4 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-accent">Fun fact:</span> To finish all your monthly chai, you would need to drink{' '}
            <span className="font-bold text-foreground">
              {cupsPerDay.toFixed(1)} cups every day
            </span>{' '}
            — including weekends, Eid, and when you are sick.
          </p>
        </div>
      )}

      {/* Share footer */}
      <ShareFooter cups={cupsPerMonth} salary={monthlySalary} />

      <p className="text-center text-xs text-muted-foreground/60">
        Prices based on average Tapal Dhabba Chai market rate · Not financial advice
      </p>
    </div>
  )
}

// Inline animated number (no extra file)
function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef<number | null>(null)
  const fromRef = useRef(0)

  useEffect(() => {
    const from = fromRef.current
    const to = value
    let start: number | null = null
    const duration = 700

    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    function step(ts: number) {
      if (!start) start = ts
      const elapsed = ts - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(from + (to - from) * eased))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        fromRef.current = to
      }
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value])

  return <>{display.toLocaleString('en-PK')}</>
}
