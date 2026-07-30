import NoteList from "@/components/NoteList/NoteList";

import { getNotes } from "@/lib/api";

async function Notes() {
  const response = await getNotes();

  return (
    <>
      <h1>Notes</h1>

      {response.notes.length > 0 ? (
        <NoteList notes={response.notes} />
      ) : (
        <p>There are no notes</p>
      )}
    </>
  );
}

export default Notes;
