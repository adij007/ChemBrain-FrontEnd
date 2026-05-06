export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center border border-border py-20 text-danger">
      <p className="text-center font-mono text-sm">Error: {message}</p>
    </div>
  )
}
