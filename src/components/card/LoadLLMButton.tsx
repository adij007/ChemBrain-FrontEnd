import { Spinner } from '../ui/Spinner'

interface Props {
  onClick: () => void
  isLoading: boolean
  loaded: boolean
}

export function LoadLLMButton({ onClick, isLoading, loaded }: Props) {
  if (loaded) return null

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className="flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest text-secondary transition-colors duration-200 ease-out hover:border-accent hover:text-accent disabled:opacity-100"
    >
      {isLoading && <Spinner size={12} />}
      {isLoading ? 'Generating AI Analysis...' : 'Load Full AI Analysis'}
    </button>
  )
}
