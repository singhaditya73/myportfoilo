export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto mb-16 overflow-hidden rounded-2xl border border-black/10 bg-white/88 shadow-[0_16px_48px_rgba(0,0,0,0.12)] md:max-w-4xl dark:border-white/12 dark:bg-zinc-950/82 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
      {children}
    </div>
  );
}
