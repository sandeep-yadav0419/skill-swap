import Link from 'next/link';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-border py-16">
      <div className="container-shell grid gap-12 md:grid-cols-[1.2fr,repeat(3,1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-2 font-display text-lg">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-swap-gradient text-xs font-bold text-ink">
              ⇄
            </span>
            SkillSwap <span className="text-offer">AI</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-text-dim">
            Learn. Teach. Grow together. Peer-to-peer learning, matched by AI.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-medium text-text-hi">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-text-dim hover:text-text-muted">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-shell mt-12 border-t border-ink-border pt-6 text-xs text-text-dim">
        © {new Date().getFullYear()} SkillSwap AI. All rights reserved.
      </div>
    </footer>
  );
}
