import NoteList from "@/components/NoteList/NoteList";

import { getNotes } from "@/lib/api";

interface NoteFiltersProps {
  params: Promise<{ filters: string[] }>;
}

async function NoteFilters({ params }: NoteFiltersProps) {
  const { filters } = await params;
  const categoryId = filters[0] === "all" ? undefined : filters[0];
  const response = await getNotes(categoryId);

  return (
    <>
      <h1>Note Filters by {filters.join(", ")}</h1>

      {response.notes.length > 0 ? (
        <NoteList notes={response.notes} />
      ) : (
        <p>There are no notes</p>
      )}
    </>
  );
}

export default NoteFilters;
