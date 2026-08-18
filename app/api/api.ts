import axios from "axios";

import type { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;

export const API = axios.create({
  baseURL: "https://next-v1-notes-api.goit.study",
});
