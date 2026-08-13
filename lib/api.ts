import axios from "axios";

import type { Note, CreateNotePayload } from "@/types/note";
import type { Category } from "@/types/category";

const API = axios.create({
  baseURL: "https://next-v1-notes-api.goit.study",
});

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, ms);
  });
}

export async function getNotes(
  categoryId?: string,
): Promise<{ notes: Note[]; total: number }> {
  await delay(100);
  const { data } = await API.get<{ notes: Note[]; total: number }>("/notes", {
    params: {
      categoryId,
    },
  });
  await delay(100);
  return data;
}

export async function getNote(noteId: Note["id"]): Promise<Note> {
  const { data } = await API.get<Note>(`/notes/${noteId}`);
  return data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const { data } = await API.post("/notes", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return data;
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await API.get<Category[]>("/categories");
  return data;
}
