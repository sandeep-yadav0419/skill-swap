'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const swapCards = [
  { skill: 'Python', by: 'Rahul offers', accent: 'offer' as const, x: '-6%', y: '-2%' },
  { skill: 'Photoshop', by: 'Aman offers', accent: 'want' as const, x: '4%', y: '18%' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-radial pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="container-shell grid items-center gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="eyebrow">Peer-to-peer learning, matched by AI</span>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] tracking-tight text-text-hi md:text-6xl">
            Trade what you know
            <br />
            for what you want to <span className="italic text-offer">learn</span>.
          </h1>
          <p className="mt-6 max-w-md text-lg text-text-muted">
            No course fees. No subscriptions. SkillSwap AI reads what you can teach and what you
            want to learn, then finds the person on the other side of that trade.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">Find your first swap</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#how-it-works">See how matching works</a>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-xs text-text-dim">
            <span className="font-mono">12,400+ skills listed</span>
            <span className="h-1 w-1 rounded-full bg-ink-border" />
            <span className="font-mono">3,900+ swaps completed</span>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto h-[380px] w-full max-w-md"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          {/* Exchange arc */}
          <svg
            viewBox="0 0 400 380"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M 90 150 C 180 60, 260 60, 320 190"
              fill="none"
              stroke="url(#swapGradA)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <path
              d="M 320 220 C 260 320, 160 320, 100 210"
              fill="none"
              stroke="url(#swapGradB)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <defs>
              <linearGradient id="swapGradA" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B7CF6" />
                <stop offset="100%" stopColor="#F5B342" />
              </linearGradient>
              <linearGradient id="swapGradB" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F5B342" />
                <stop offset="100%" stopColor="#8B7CF6" />
              </linearGradient>
            </defs>
          </svg>

          {swapCards.map((card, i) => (
            <motion.div
              key={card.skill}
              className={`absolute w-52 rounded-xl2 border p-5 backdrop-blur-md ${
                card.accent === 'offer'
                  ? 'border-offer/30 bg-offer/10'
                  : 'border-want/30 bg-want/10'
              }`}
              style={{
                left: i === 0 ? '4%' : undefined,
                right: i === 1 ? '2%' : undefined,
                top: i === 0 ? '8%' : '52%',
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span
                className={`eyebrow ${card.accent === 'offer' ? 'text-offer' : 'text-want'}`}
              >
                {card.by}
              </span>
              <p className="mt-2 font-display text-2xl">{card.skill}</p>
              <div className="mt-3 flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    card.accent === 'offer' ? 'bg-offer' : 'bg-want'
                  }`}
                />
                <span className="text-xs text-text-dim">Ready to teach</span>
              </div>
            </motion.div>
          ))}

          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-swap-gradient text-lg font-bold text-ink shadow-glow">
            ⇄
          </div>
        </motion.div>
      </div>
    </section>
  );
}
