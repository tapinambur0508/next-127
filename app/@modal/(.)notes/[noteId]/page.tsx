import Modal from "@/components/Modal/Modal";

import { getNote } from "@/lib/api";
import { formatDate } from "@/lib/formatDate";

interface NotePreviewProps {
  params: Promise<{ noteId: string }>;
}

async function NotePreview({ params }: NotePreviewProps) {
  const { noteId } = await params;
  const note = await getNote(noteId);

  return (
    <Modal>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl text-ink">
        {note.title}
      </h1>
      <p className="mt-4 leading-relaxed text-ink-soft">{note.content}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5 text-sm">
        <span className="font-medium text-leaf">{note.category.name}</span>
        <span className="text-ink-soft/50">|</span>
        <time dateTime={note.createdAt} className="text-ink-soft">
          {formatDate(note.createdAt)}
        </time>
      </div>
    </Modal>
  );
}

export default NotePreview;
