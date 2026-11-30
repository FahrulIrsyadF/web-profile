export function SectionHead({ index, label, note }: { index: string; label: string; note?: string }) {
  return (
    <div className="shead">
      <span className="shead-index mono">{index}</span>
      <span className="shead-rule" aria-hidden />
      <h2 className="shead-label">{label}</h2>
      {note && <span className="shead-note mono">{note}</span>}
    </div>
  )
}
