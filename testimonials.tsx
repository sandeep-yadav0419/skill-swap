const testimonials = [
  {
    quote:
      'I taught React for six weeks and came out the other side finally understanding color theory. Never paid a rupee.',
    name: 'Priya Nair',
    role: 'Frontend developer, taught React \u2194 learned Design',
  },
  {
    quote:
      'The AI match reasoning actually made sense — it paired me with someone at the same pace, not just the same topic.',
    name: 'Karthik Iyer',
    role: 'Data analyst, taught SQL \u2194 learned Public Speaking',
  },
  {
    quote:
      'Scheduling and chat being built in meant we never lost momentum between sessions.',
    name: 'Meera Das',
    role: 'Product designer, taught Figma \u2194 learned Python',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-shell">
        <span className="eyebrow">From the community</span>
        <h2 className="mt-3 max-w-lg font-display text-3xl md:text-4xl">
          Real swaps, real progress.
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-xl2 border border-ink-border bg-ink-surface p-6"
            >
              <blockquote className="font-display text-lg leading-snug text-text-hi">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <p className="text-text-hi">{t.name}</p>
                <p className="text-text-dim">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
