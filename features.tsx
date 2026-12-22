'use client';

import { motion } from 'framer-motion';
import {
  FiCpu, FiMessageCircle, FiAward, FiCalendar, FiShield, FiTrendingUp,
} from 'react-icons/fi';

const features = [
  {
    icon: FiCpu,
    title: 'AI compatibility scoring',
    body: 'Every potential match gets a real compatibility score, a plain-language reason, and a suggested first topic.',
  },
  {
    icon: FiMessageCircle,
    title: 'Built-in chat & scheduling',
    body: 'Message your match, agree on a time, and land it on both calendars without leaving the app.',
  },
  {
    icon: FiTrendingUp,
    title: 'AI career coach',
    body: 'Tell it where you want to end up. Get a roadmap, weekly plan, and the projects to prove it.',
  },
  {
    icon: FiAward,
    title: 'Verified reviews',
    body: 'Ratings only count from completed swaps, so your teaching score actually means something.',
  },
  {
    icon: FiCalendar,
    title: 'Flexible availability',
    body: 'Set the hours you\u2019re free to teach or learn. Matching respects your calendar, not the other way around.',
  },
  {
    icon: FiShield,
    title: 'Built to last',
    body: 'Your data, your swaps, your progress — all backed by role-based access and hardened APIs.',
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-ink-border py-24 md:py-32">
      <div className="container-shell">
        <span className="eyebrow">Features</span>
        <h2 className="mt-3 max-w-lg font-display text-3xl md:text-4xl">
          Everything a marketplace needs, none of the fees.
        </h2>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="rounded-xl2 border border-ink-border bg-ink-surface p-6 transition-colors hover:border-offer/40"
            >
              <f.icon className="h-5 w-5 text-offer" />
              <h3 className="mt-4 font-display text-lg text-text-hi">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
