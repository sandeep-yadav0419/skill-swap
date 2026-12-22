'use client';

import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

const faqs = [
  {
    q: 'Is it really free to swap skills?',
    a: 'Yes. Creating a profile, listing skills, getting matched, chatting, and scheduling sessions are all free. Pro adds career coaching and priority matching on top.',
  },
  {
    q: 'How does the AI decide who I\u2019m matched with?',
    a: 'It looks at what you offer, what you want, your experience level, availability, and past ratings, then scores compatibility and explains the reasoning in plain language.',
  },
  {
    q: 'What if my match falls through?',
    a: 'You can cancel or reject a swap at any point before it\u2019s marked complete, and get re-matched immediately — no penalty.',
  },
  {
    q: 'Do sessions happen inside the app?',
    a: 'Chat and scheduling are built in. Video sessions currently link out to Google Meet, Zoom, or Jitsi, with native video on our roadmap.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container-shell max-w-2xl">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl">Questions, answered.</h2>

        <div className="mt-12 divide-y divide-ink-border border-y border-ink-border">
          {faqs.map((item, i) => (
            <div key={item.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-lg text-text-hi">{item.q}</span>
                <FiPlus
                  className={`h-4 w-4 shrink-0 text-text-dim transition-transform duration-200 ${
                    open === i ? 'rotate-45 text-offer' : ''
                  }`}
                />
              </button>
              {open === i && (
                <p className="pb-5 text-sm leading-relaxed text-text-muted">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
