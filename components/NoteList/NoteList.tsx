import Link from "next/link";

import type { Note } from "@/types/note";

interface NoteListProps {
  notes: Note[];
}

function NoteList({ notes }: NoteListProps) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {notes.map((note) => (
        <li key={note.id}>
          <Link
            href={`/notes/${note.id}`}
            className="flex flex-col gap-1 py-4 transition-colors hover:text-leaf sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <span className="font-medium">{note.title}</span>
            <span className="text-sm text-ink-soft">{note.category.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
