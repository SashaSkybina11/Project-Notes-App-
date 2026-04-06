import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Metadata } from "next";
import { redirect } from "next/navigation";

import { NOTES_PER_PAGE } from "@/lib/constants/notes";
import { fetchNotes } from "@/lib/api/serverApi";
import { NoteTag } from "@/types/note";

import NotesClient from "./Notes.client";

type PropsMeta = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({
  params,
}: PropsMeta): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] === "all" ? "All" : slug[0];

  return {
    title: `Note: ${filter}`,
    description: "Browse notes filtered by ${filter}.",
    openGraph: {
      title: "Notes filter: ${filter}",
      description: "Browse notes filtered by ${filter}.",
      url: "https://notes-app-eta-gray.vercel.app/",
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "Notes app",
        },
      ],
    },
  };
}

type Props = {
  params: Promise<{ slug: string[] }>;
};

export default async function NotesPage({ params }: Props) {
  const { slug } = await params;
  const category = (slug[0] === "all" ? undefined : slug[0]) as
    | NoteTag
    | undefined;

  const queryClient = new QueryClient();
  const queryKey = ["notes", 1, "", category] as const;

  try {
    const initialNotes = await fetchNotes({
      page: 1,
      perPage: NOTES_PER_PAGE,
      search: "",
      tag: category,
    });

    queryClient.setQueryData(queryKey, initialNotes);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      redirect("/sign-in");
    }

    throw error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={category ?? "all"} category={category} />
    </HydrationBoundary>
  );
}
