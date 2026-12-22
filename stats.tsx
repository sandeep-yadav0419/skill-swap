const stats = [
  { value: '12,400+', label: 'Skills listed' },
  { value: '3,900+', label: 'Swaps completed' },
  { value: '92%', label: 'Match satisfaction' },
  { value: '4.8/5', label: 'Average rating' },
];

export function Stats() {
  return (
    <section className="border-y border-ink-border bg-ink-surface/50 py-14">
      <div className="container-shell grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-display text-3xl text-text-hi md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-text-dim">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
