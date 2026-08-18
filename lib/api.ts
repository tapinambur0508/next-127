import axios, { AxiosError } from "axios";

import type { Note, CreateNotePayload } from "@/types/note";
import type { Category } from "@/types/category";
import type {
  RegisterRequest,
  LoginRequest,
  CheckSessionRequest,
} from "@/types/auth";
import type { User } from "@/types/user";

export type ApiError = AxiosError<{ error: string }>;

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

export async function getNotes(
  categoryId?: string,
): Promise<{ notes: Note[]; total: number }> {
  const { data } = await API.get<{ notes: Note[]; total: number }>("/notes", {
    params: {
      categoryId,
    },
  });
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

export const register = async (data: RegisterRequest) => {
  const res = await API.post<User>("/auth/register", data);
  return res.data;
};

export const login = async (data: LoginRequest) => {
  const res = await API.post<User>("/auth/login", data);
  return res.data;
};

export const logout = async () => {
  await API.post<User>("/auth/logout");
};

export const checkSession = async () => {
  const { data } = await API.get<CheckSessionRequest>("/auth/session");
  return data.success;
};

export const getMe = async () => {
  const { data } = await API.get<User>("/auth/me");
  return data;
};
