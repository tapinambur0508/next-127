import axios from "axios";

import type { Note } from "@/types/note";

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

export async function getNotes(): Promise<{ notes: Note[]; total: number }> {
  await delay(1000);
  const { data } = await API.get<{ notes: Note[]; total: number }>("/notes");
  await delay(1000);
  return data;
}

export async function getNote(noteId: Note["id"]): Promise<Note> {
  const { data } = await API.get<Note>(`/notes/${noteId}`);
  return data;
}
