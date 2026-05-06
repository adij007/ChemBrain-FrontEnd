export function Header() {
  return (
    <header className="border-b border-border px-4 py-4 sm:px-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
        <h1 className="font-mono text-sm uppercase tracking-widest text-primary">
          Drug Repurposing Intelligence Engine
        </h1>
        <span className="font-mono text-xs text-secondary">
          614,000 drug-target pairs - 2.6M binding measurements
        </span>
      </div>
    </header>
  )
}
