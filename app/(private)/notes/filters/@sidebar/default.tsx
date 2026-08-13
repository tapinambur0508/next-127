import Link from "next/link";

import { getCategories } from "@/lib/api";

async function Sidebar() {
  const categories = await getCategories();

  return (
    <>
      <Link
        href="/notes/action/create"
        className="mb-4 inline-flex bg-leaf px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright md:mb-6"
      >
        Create note
      </Link>

      <nav aria-label="Note categories">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-4 text-sm font-medium text-ink-soft md:flex-col md:gap-3 md:border-b-0 md:border-r md:pb-0 md:pr-8">
          <li>
            <Link href="/notes/filters/all" className="nav-link hover:text-ink">
              All categories
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/notes/filters/${category.id}`}
                className="nav-link hover:text-ink"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Sidebar;
