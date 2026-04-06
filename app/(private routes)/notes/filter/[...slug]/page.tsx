import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";

import NotesClient from "./Notes.client";
import { NoteTag } from "@/types/note";
import { Metadata } from "next";
import { fetchNotes } from "@/lib/api/serverApi";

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

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", category],
    queryFn: () =>
      fetchNotes({ page: 1, perPage: 12, search: "", tag: category }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={category ?? "all"} category={category} />
    </HydrationBoundary>
  );
}
