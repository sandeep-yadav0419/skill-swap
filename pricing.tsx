import { FiCheck } from 'react-icons/fi';
import { Button } from '@/components/ui/button';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Everything you need to make your first swap.',
    features: ['Unlimited skill listings', 'AI matching', 'In-app chat & scheduling', 'Verified reviews'],
    cta: 'Start swapping',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    description: 'For people actively teaching and learning multiple skills.',
    features: [
      'Everything in Free',
      'AI career coach & roadmaps',
      'Priority matching',
      'Advanced availability rules',
      'Profile boost in search',
    ],
    cta: 'Go Pro',
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-ink-border py-24 md:py-32">
      <div className="container-shell">
        <span className="eyebrow">Pricing</span>
        <h2 className="mt-3 max-w-lg font-display text-3xl md:text-4xl">
          Skills are the currency. Pro just speeds up the match.
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 md:max-w-3xl">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl2 border p-8 ${
                tier.highlighted
                  ? 'border-offer/50 bg-offer/5 shadow-glow'
                  : 'border-ink-border bg-ink-surface'
              }`}
            >
              <h3 className="font-display text-xl text-text-hi">{tier.name}</h3>
              <p className="mt-1 text-sm text-text-muted">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl text-text-hi">{tier.price}</span>
                <span className="text-sm text-text-dim">{tier.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-muted">
                    <FiCheck className="h-4 w-4 shrink-0 text-offer" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={tier.highlighted ? 'primary' : 'outline'}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
