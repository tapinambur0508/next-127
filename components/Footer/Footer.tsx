function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-mist">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 md:flex-row md:items-center md:px-8">
        <p className="font-[family-name:var(--font-fraunces)] text-xl tracking-tight">
          NoteHub
        </p>
        <p className="text-sm text-highlight/80">
          Capture thoughts. Organize ideas. Stay in flow.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
