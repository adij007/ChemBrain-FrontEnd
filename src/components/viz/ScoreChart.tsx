import { ResponsiveBar } from '@nivo/bar'
import type { BarDatum } from '@nivo/bar'
import type { DrugCandidate } from '../../types/payload'
import { SectionLabel } from '../ui/SectionLabel'

export function ScoreChart({ candidates }: { candidates: DrugCandidate[] }) {
  const data: BarDatum[] = candidates.slice(0, 8).map((candidate) => ({
    drug: candidate.drug_name,
    score: Number(candidate.composite_score.toFixed(2)),
  }))

  if (!data.length) return null

  return (
    <div className="border border-border p-4">
      <SectionLabel>Composite Score Distribution</SectionLabel>
      <div className="h-64">
        <ResponsiveBar
          data={data}
          keys={['score']}
          indexBy="drug"
          margin={{ top: 8, right: 12, bottom: 72, left: 42 }}
          padding={0.28}
          valueScale={{ type: 'linear', min: 0, max: 1 }}
          indexScale={{ type: 'band', round: false }}
          colors={['#3b82f6']}
          borderColor="#1e1e2e"
          theme={{
            background: '#0a0a0f',
            text: { fill: '#64748b', fontFamily: 'JetBrains Mono', fontSize: 11 },
            axis: {
              ticks: {
                line: { stroke: '#1e1e2e' },
                text: { fill: '#64748b', fontFamily: 'JetBrains Mono', fontSize: 10 },
              },
              legend: {
                text: { fill: '#64748b', fontFamily: 'JetBrains Mono', fontSize: 10 },
              },
            },
            grid: { line: { stroke: '#1e1e2e' } },
            tooltip: {
              container: {
                background: '#111118',
                color: '#e2e8f0',
                border: '1px solid #1e1e2e',
                borderRadius: 0,
                boxShadow: '0 1px 0 #1e1e2e',
                fontFamily: 'JetBrains Mono',
                fontSize: 12,
              },
            },
          }}
          axisTop={null}
          axisRight={null}
          axisLeft={{
            tickValues: [0, 0.25, 0.5, 0.75, 1],
            format: (value) => Number(value).toFixed(2),
          }}
          axisBottom={{
            tickRotation: -35,
            truncateTickAt: 16,
          }}
          enableGridX={false}
          enableLabel={false}
          isInteractive
          animate={false}
          motionConfig={{ mass: 1, tension: 220, friction: 26, clamp: true }}
          role="application"
          ariaLabel="Composite score chart"
        />
      </div>
    </div>
  )
}
