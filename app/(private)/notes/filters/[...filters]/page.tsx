import NoteList from "@/components/NoteList/NoteList";

import { getNotes } from "@/lib/api";

interface NoteFiltersProps {
  params: Promise<{ filters: string[] }>;
}

async function NoteFilters({ params }: NoteFiltersProps) {
  const { filters } = await params;
  const categoryId = filters[0] === "all" ? undefined : filters[0];
  const response = await getNotes(categoryId);
  const title =
    filters[0] === "all" ? "All notes" : `Notes · ${filters.join(", ")}`;

  return (
    <>
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl text-ink">
        {title}
      </h1>

      {response.notes.length > 0 ? (
        <div className="mt-8">
          <NoteList notes={response.notes} />
        </div>
      ) : (
        <p className="mt-8 text-ink-soft">There are no notes</p>
      )}
    </>
  );
}

export default NoteFilters;
