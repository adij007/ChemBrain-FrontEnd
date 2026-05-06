import { MonoValue } from '../ui/MonoValue'

export function ScoreCell({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(1, value))

  return (
    <div className="min-w-28 space-y-1">
      <MonoValue>{value.toFixed(2)}</MonoValue>
      <div className="h-1.5 border border-border bg-background">
        <div className="h-full bg-accent" style={{ width: `${clamped * 100}%` }} />
      </div>
    </div>
  )
}
