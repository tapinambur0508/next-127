"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { useQuery } from "@tanstack/react-query";

import { getNote } from "@/lib/api";

function NoteDetailsClient() {
  const [isEdit, setIsEdit] = useState(false);
  const { noteId } = useParams<{ noteId: string }>();
  const router = useRouter();

  const noteQ = useQuery({
    queryKey: ["note", noteId],
    queryFn: () => getNote(noteId),
    refetchOnMount: false,
  });

  const handleBackClick = () => {
    router.push("/notes");
  };

  if (noteQ.isLoading) {
    return <p>Loading...</p>;
  }

  if (noteQ.isError) {
    return <p>{noteQ.error.message}</p>;
  }

  if (noteQ.isSuccess) {
    const note = noteQ.data;

    return (
      <>
        <h1>
          Note {note.id}{" "}
          {isEdit !== true && (
            <button onClick={() => setIsEdit(true)}>Edit</button>
          )}
          {/* <button onClick={handleBackClick}>Back</button> */}
          <Link href="/notes">Back</Link>
        </h1>

        {isEdit ? (
          <form>
            <div>
              <input placeholder="Title" defaultValue={note.title} />
            </div>
            <div>
              <div>
                <textarea
                  placeholder="Content"
                  defaultValue={note.content}
                ></textarea>
              </div>
            </div>
            <div>
              <select defaultValue={note.category.id}>
                <option value="c09916ad-3c86-4c5d-babe-a4003b330886">
                  Work
                </option>
              </select>
            </div>
            <button>Submit</button>
            <button onClick={() => setIsEdit(false)}>Cancel</button>
          </form>
        ) : (
          <>
            <p>{note.content}</p>
            <span>{note.category.name}</span> | <time>{note.createdAt}</time>
          </>
        )}
      </>
    );
  }
}

export default NoteDetailsClient;
