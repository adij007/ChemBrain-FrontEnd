export function SimulationViewer({ html }: { html: string }) {
  return (
    <div className="border border-border">
      <div className="border-b border-border px-4 py-2">
        <p className="font-mono text-xs uppercase tracking-widest text-secondary">
          3D Molecular Simulation
        </p>
      </div>
      <iframe
        srcDoc={html}
        style={{ width: '100%', height: '480px', border: 'none', backgroundColor: '#0a0a0f' }}
        sandbox="allow-scripts allow-same-origin"
        title="3D Molecular Viewer"
      />
    </div>
  )
}
