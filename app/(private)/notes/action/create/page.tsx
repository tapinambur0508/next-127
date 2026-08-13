import NoteForm from "@/components/NoteForm/NoteForm";

import { getCategories } from "@/lib/api";

async function CreateNote() {
  const categories = await getCategories();

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl text-ink">
        Create Note
      </h1>

      <NoteForm categories={categories} />
    </section>
  );
}

export default CreateNote;
