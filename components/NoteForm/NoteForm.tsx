"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { createNote } from "@/lib/api";

import { useDraftStore } from "@/stores/noteStore";

import type { Category } from "@/types/category";

interface NoteFormProps {
  categories: Category[];
}

function NoteForm({ categories }: NoteFormProps) {
  const router = useRouter();

  const { draft, setDraft, clearDraft } = useDraftStore();

  const { mutate, isPending } = useMutation({
    mutationFn: createNote,
    onSuccess: (note) => {
      clearDraft();
      router.push(`/notes/${note.id}`);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setDraft({ ...draft, [name]: value });
  };

  const handleSubmit = (formData: FormData) => {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const categoryId = formData.get("categoryId") as string;

    mutate({ title, content, categoryId });
  };

  const handleCancel = () => {
    router.push("/notes/filters/all");
  };

  console.log(draft);

  return (
    <form action={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
        >
          Title
        </label>
        <input
          id="title"
          name="title"
          placeholder="Title"
          className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          disabled={isPending}
          defaultValue={draft.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="content"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
        >
          Content
        </label>
        <textarea
          id="content"
          name="content"
          placeholder="Content"
          rows={8}
          className="w-full resize-y border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          disabled={isPending}
          defaultValue={draft.content}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="categoryId"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
        >
          Category
        </label>
        <select
          id="categoryId"
          name="categoryId"
          className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          disabled={isPending}
          defaultValue={draft.categoryId}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="bg-leaf px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright disabled:opacity-60"
        >
          {isPending ? "Creating..." : "Create"}
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={handleCancel}
          className="border border-line px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
