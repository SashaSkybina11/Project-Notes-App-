import type { Note, NoteTag } from "@/types/note";
import { nextServer } from "./api";
import { User } from "@/types/user";

const ENDPOINT = "/notes";

export interface FetchNotesParams {
  search?: string;
  tag?: NoteTag;
  page?: number;
  perPage?: number;
  sortBy?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface CreateNoteBody {
  title: string;
  content: string;
  tag: NoteTag;
}

export type RegisterRequest = {
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type CheckSessionRequest = {
  success: boolean;
};

export type UpdateUserRequest = {
  username?: string;
  email?: string;
  avatar?: string;
};

export async function fetchNotes(
  params: FetchNotesParams,
): Promise<FetchNotesResponse> {
  const response = await nextServer.get<FetchNotesResponse>(ENDPOINT, {
    params,
  });
  return response.data;
}

export async function createNote(body: CreateNoteBody): Promise<Note> {
  const response = await nextServer.post<Note>(ENDPOINT, body);
  return response.data;
}

export async function deleteNote(id: Note["id"]): Promise<Note> {
  const response = await nextServer.delete<Note>(`${ENDPOINT}/${id}`);
  return response.data;
}

export async function fetchNoteById(id: Note["id"]): Promise<Note> {
  const response = await nextServer.get<Note>(`${ENDPOINT}/${id}`);
  return response.data;
}

export async function register(data: RegisterRequest): Promise<User> {
  const response = await nextServer.post<User>("/auth/register", data);
  return response.data;
}

export async function login(data: LoginRequest) {
  const res = await nextServer.post<User>("/auth/login", data);
  return res.data;
}

export const logout = async (): Promise<void> => {
  await nextServer.post("/auth/logout");
};

export const checkSession = async () => {
  const res = await nextServer.get<CheckSessionRequest>("/auth/session");
  return res.data.success;
};

export const getMe = async () => {
  const { data } = await nextServer.get<User>("/users/me");
  return data;
};

export const updateMe = async (payload: UpdateUserRequest) => {
  const res = await nextServer.patch<User>("/users/me", payload);
  return res.data;
};
