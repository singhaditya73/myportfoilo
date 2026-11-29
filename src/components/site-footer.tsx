export function SiteFooter() {
  return (
    <footer className="relative z-10 max-w-screen overflow-x-hidden px-2 pb-8">
      <div className="mx-auto flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 shadow-lg backdrop-blur-md md:max-w-4xl dark:border-white/12 dark:bg-zinc-950/75">
        <p className="text-center font-mono text-xs text-balance text-muted-foreground sm:text-sm">
          Built by{" "}
          <a
            className="link text-foreground"
            href="https://www.linkedin.com/in/aditya-singh73"
            target="_blank"
            rel="noopener"
          >
            Aditya Singh
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
