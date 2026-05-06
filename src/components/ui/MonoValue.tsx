export function MonoValue({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-mono text-sm text-primary ${className}`}>{children}</span>
}
