import { Note, NoteTag } from "@/types/note";
import { api } from "@/app/api/api";
import { cookies } from "next/headers";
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

export type UpdateUserRequest = {
  username?: string;
  email?: string;
};

async function getCookieHeader() {
  const cookieStore = await cookies();
  return cookieStore.toString();
}

export async function fetchNotes(
  params: FetchNotesParams,
): Promise<FetchNotesResponse> {
  const cookieHeader = await getCookieHeader();
  const response = await api.get<FetchNotesResponse>(ENDPOINT, {
    params,
    headers: {
      Cookie: cookieHeader,
    },
  });
  return response.data;
}

export async function fetchNoteById(id: Note["id"]): Promise<Note> {
  const cookieHeader = await getCookieHeader();
  const response = await api.get<Note>(`${ENDPOINT}/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });
  return response.data;
}

export async function checkSession() {
  const cookieHeader = await getCookieHeader();
  const res = await api.get("/auth/session", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return res;
}

export const updateMe = async (payload: UpdateUserRequest) => {
  const cookieHeader = await getCookieHeader();
  const res = await api.patch<User>("/users/me", payload, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return res.data;
};

export const getServerMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
