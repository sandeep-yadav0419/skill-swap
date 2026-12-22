import Link from 'next/link';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-radial px-6 py-16">
      <div className="w-full max-w-sm">
        <Link href="/" className="flex items-center gap-2 font-display text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-swap-gradient text-xs font-bold text-ink">
            ⇄
          </span>
          SkillSwap <span className="text-offer">AI</span>
        </Link>

        <h1 className="mt-10 font-display text-2xl text-text-hi">{title}</h1>
        <p className="mt-1 text-sm text-text-muted">{subtitle}</p>

        <div className="mt-8">{children}</div>

        <p className="mt-8 text-center text-sm text-text-dim">{footer}</p>
      </div>
    </main>
  );
}
