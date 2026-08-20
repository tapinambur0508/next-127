"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { logout } from "@/lib/api";

import { useAuthStore } from "@/stores/authStore";

function UserMenu() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      clearIsAuthenticated();
      router.push("/sign-in");
    } catch (error) {
      console.error(error);
    }
  };

  if (isAuthenticated !== true) {
    return (
      <>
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
      </>
    );
  }

  return (
    <>
      <li>
        <Link href="/profile" className="nav-link hover:text-ink">
          Profile
        </Link>
      </li>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}

export default UserMenu;
