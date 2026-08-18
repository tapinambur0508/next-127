import Link from "next/link";

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-fraunces)] text-2xl font-medium tracking-tight text-ink transition-colors hover:text-leaf"
        >
          NoteHub
        </Link>

        <nav aria-label="Primary">
          <ul className="flex items-center gap-6 text-sm font-medium text-ink-soft md:gap-8">
            <li>
              <Link href="/about" className="nav-link hover:text-ink">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/notes/filters/all"
                className="nav-link hover:text-ink"
              >
                Notes
              </Link>
            </li>
            <li>
              <Link href="/profile" className="nav-link hover:text-ink">
                Profile
              </Link>
            </li>
            <li>
              <Link href="/control-panel" className="nav-link hover:text-ink">
                Control panel
              </Link>
            </li>
            <li>
              <Link href="/sign-in" className="nav-link hover:text-ink">
                Sign in
              </Link>
            </li>
            <li>
              <Link
                href="/sign-up"
                className="bg-leaf px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright"
              >
                Sign up
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
