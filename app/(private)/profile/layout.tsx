import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Profile",
  description: "Profile description",
};

interface ProfileLayoutProps {
  children: React.ReactNode;
}

function ProfileLayout({ children }: ProfileLayoutProps) {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[200px_1fr] md:gap-12 md:px-8 md:py-16">
      <aside className="h-fit md:sticky md:top-24">
        <nav aria-label="Profile">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-4 text-sm font-medium text-ink-soft md:flex-col md:gap-3 md:border-b-0 md:border-r md:pb-0 md:pr-8">
            <li>
              <Link href="/profile" className="nav-link hover:text-ink">
                Profile
              </Link>
            </li>
            <li>
              <Link
                href="/profile/settings"
                className="nav-link hover:text-ink"
              >
                Settings
              </Link>
            </li>
            <li>
              <Link
                href="/profile/notifications"
                className="nav-link hover:text-ink"
              >
                Notifications
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}

export default ProfileLayout;
