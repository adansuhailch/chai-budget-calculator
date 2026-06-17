'use client'

import { useEffect, useRef, useState } from 'react'

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  prefix?: string
  icon: string
  highlight?: boolean
  decimals?: number
}

function useAnimatedCount(target: number, decimals = 0) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const fromRef = useRef(0)
  const duration = 600

  useEffect(() => {
    const from = fromRef.current
    const to = target

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startRef.current = null

    function step(timestamp: number) {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = from + (to - from) * eased
      setDisplay(current)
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
  }, [target])

  return decimals > 0 ? display.toFixed(decimals) : Math.floor(display).toLocaleString('en-PK')
}

export function StatCard({ label, value, suffix = '', prefix = '', icon, highlight, decimals = 0 }: StatCardProps) {
  const animated = useAnimatedCount(value, decimals)

  return (
    <div
      className={`relative flex flex-col items-center gap-2 rounded-2xl px-5 py-5 text-center transition-all duration-300 ${
        highlight
          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-[1.03]'
          : 'bg-card text-card-foreground border border-border shadow-sm'
      }`}
    >
      <span className="text-2xl leading-none" aria-hidden="true">{icon}</span>
      <div
        className={`font-heading text-3xl font-bold leading-none tracking-tight ${
          highlight ? 'text-primary-foreground' : 'text-foreground'
        }`}
        aria-live="polite"
        aria-atomic="true"
      >
        {prefix}{animated}{suffix}
      </div>
      <p
        className={`text-xs font-medium leading-tight ${
          highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'
        }`}
      >
        {label}
      </p>
    </div>
  )
}
