export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center border border-border py-20 text-secondary">
      <p className="text-center font-mono text-sm">{message}</p>
    </div>
  )
}
