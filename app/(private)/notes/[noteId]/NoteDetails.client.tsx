"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { useQuery } from "@tanstack/react-query";

import { getNote } from "@/lib/api";
import { formatDate } from "@/lib/formatDate";

function NoteDetailsClient() {
  const [isEdit, setIsEdit] = useState(false);
  const { noteId } = useParams<{ noteId: string }>();

  const noteQ = useQuery({
    queryKey: ["note", noteId],
    queryFn: () => getNote(noteId),
    refetchOnMount: false,
  });

  if (noteQ.isLoading) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-ink-soft">Loading...</p>
      </section>
    );
  }

  if (noteQ.isError) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-ink-soft">{noteQ.error.message}</p>
      </section>
    );
  }

  if (noteQ.isSuccess) {
    const note = noteQ.data;

    return (
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/notes"
            className="nav-link text-sm font-medium text-ink-soft hover:text-ink"
          >
            Back
          </Link>
          {!isEdit && (
            <button
              type="button"
              onClick={() => setIsEdit(true)}
              className="text-sm font-semibold text-leaf transition-colors hover:text-leaf-bright"
            >
              Edit
            </button>
          )}
        </div>

        <h1 className="mt-6 font-[family-name:var(--font-fraunces)] text-4xl text-ink">
          {note.title}
        </h1>

        {isEdit ? (
          <form className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
                Title
              </label>
              <input
                placeholder="Title"
                defaultValue={note.title}
                className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
                Content
              </label>
              <textarea
                placeholder="Content"
                defaultValue={note.content}
                rows={8}
                className="w-full resize-y border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
                Category
              </label>
              <select
                defaultValue={note.category.id}
                className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf"
              >
                <option value="c09916ad-3c86-4c5d-babe-a4003b330886">
                  Work
                </option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="bg-leaf px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setIsEdit(false)}
                className="border border-line px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="mt-6 leading-relaxed text-ink-soft">{note.content}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6 text-sm">
              <span className="font-medium text-leaf">
                {note.category.name}
              </span>
              <span className="text-ink-soft/50">|</span>
              <time dateTime={note.createdAt} className="text-ink-soft">
                {formatDate(note.createdAt)}
              </time>
            </div>
          </>
        )}
      </section>
    );
  }
}

export default NoteDetailsClient;
