export default function SubjectProgressCard({ subjects = [] }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Syllabus completion</h2>
        <span className="text-[11px] font-medium text-muted-foreground">This month</span>
      </div>
      <div className="mt-4 space-y-4">
        {subjects.map((s) => (
          <div key={s.name}>
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] font-semibold">{s.name}</p>
              <p className="text-[11px] font-semibold text-muted-foreground">{s.pct}%</p>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full ${s.pct >= 70 ? "bg-success" : s.pct >= 40 ? "bg-primary" : "bg-[#F59E0B]"}`}
                style={{ width: `${s.pct}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">{s.detail}</p>
          </div>
        ))}
        {!subjects.length && <p className="text-xs text-muted-foreground">Add subjects in your profile to see progress.</p>}
      </div>
    </section>
  );
}