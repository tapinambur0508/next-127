import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CreateNotePayload } from "@/types/note";

interface NoteDraftStore {
  draft: CreateNotePayload;
  setDraft: (note: CreateNotePayload) => void;
  clearDraft: () => void;
}

const INITIAL_DRAFT: CreateNotePayload = {
  title: "",
  content: "",
  categoryId: "",
};

export const useDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: INITIAL_DRAFT,
      setDraft: (note) => set({ draft: note }),
      clearDraft: () => set({ draft: INITIAL_DRAFT }),
    }),
    {
      name: "note-draft",
    },
  ),
);
