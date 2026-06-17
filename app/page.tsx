import { ChaiCalculator } from '@/components/chai-calculator'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Warm textured top bar */}
      <div className="h-1.5 w-full bg-primary" aria-hidden="true" />
      <ChaiCalculator />
    </main>
  )
}
