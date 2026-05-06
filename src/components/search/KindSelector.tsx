import * as Tabs from '@radix-ui/react-tabs'
import type { ConditionKind } from '../../types/payload'

const kinds: { value: ConditionKind; label: string }[] = [
  { value: 'disease', label: 'Disease' },
  { value: 'virus', label: 'Virus' },
  { value: 'bacteria', label: 'Bacteria' },
  { value: 'parasite', label: 'Parasite' },
]

interface Props {
  value: ConditionKind
  onChange: (kind: ConditionKind) => void
}

export function KindSelector({ value, onChange }: Props) {
  return (
    <Tabs.Root value={value} onValueChange={(nextValue) => onChange(nextValue as ConditionKind)}>
      <Tabs.List className="flex flex-wrap border border-border">
        {kinds.map((kind) => (
          <Tabs.Trigger
            key={kind.value}
            value={kind.value}
            className="border-r border-border px-4 py-2 font-mono text-xs uppercase tracking-widest text-secondary transition-colors duration-200 ease-out last:border-r-0 hover:text-primary data-[state=active]:bg-surface data-[state=active]:text-accent"
          >
            {kind.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  )
}
