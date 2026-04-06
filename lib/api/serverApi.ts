import { Note, NoteTag } from "@/types/note";
import { nextServer } from "./api";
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
  const response = await nextServer.get<FetchNotesResponse>(ENDPOINT, {
    params,
    headers: {
      Cookie: cookieHeader,
    },
  });
  return response.data;
}

export async function fetchNoteById(id: Note["id"]): Promise<Note> {
  const cookieHeader = await getCookieHeader();
  const response = await nextServer.get<Note>(`${ENDPOINT}/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });
  return response.data;
}

export async function checkSession() {
  const cookieHeader = await getCookieHeader();
  const res = await nextServer.get("/auth/session", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return res;
}

export const updateMe = async (payload: UpdateUserRequest) => {
  const cookieHeader = await getCookieHeader();
  const res = await nextServer.put<User>("/auth/me", payload, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return res.data;
};

export const getServerMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
