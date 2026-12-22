'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    title: 'List what you know, and what you want',
    body: 'Add the skills you can teach and the ones you\u2019re chasing. Takes two minutes, no resume required.',
  },
  {
    n: '02',
    title: 'AI finds your match',
    body: 'Gemini reads both sides of the market — skills, availability, experience level — and scores real compatibility, not just keyword overlap.',
  },
  {
    n: '03',
    title: 'Swap sessions, not money',
    body: 'Schedule a session, teach what you know, learn what they know. Rate each other when you\u2019re done.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="container-shell">
        <span className="eyebrow">How it works</span>
        <h2 className="mt-3 max-w-lg font-display text-3xl md:text-4xl">
          Three steps between you and your next skill.
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <span className="font-display text-5xl text-ink-border">{step.n}</span>
              <h3 className="mt-4 font-display text-xl text-text-hi">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.body}</p>
              {i < steps.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-gradient-to-r from-ink-border to-transparent md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
