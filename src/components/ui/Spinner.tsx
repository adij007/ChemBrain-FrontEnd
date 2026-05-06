export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="inline-block animate-spin border-2 border-border border-t-accent rounded-[6px]"
    />
  )
}
