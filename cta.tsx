import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="border-t border-ink-border py-24 md:py-32">
      <div className="container-shell text-center">
        <h2 className="mx-auto max-w-xl font-display text-3xl md:text-5xl">
          Your next skill is one <span className="italic text-offer">swap</span> away.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-text-muted">
          Join for free and see who&rsquo;s waiting to trade with you.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/register">Create your profile</Link>
        </Button>
      </div>
    </section>
  );
}
