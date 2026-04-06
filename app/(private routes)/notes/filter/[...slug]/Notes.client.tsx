"use client";

import { useState } from "react";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useDebouncedCallback } from "use-debounce";

import NoResults from "@/components/NoResults/NoResults";
import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import { NOTES_PER_PAGE } from "@/lib/constants/notes";
import { fetchNotes } from "@/lib/api/clientApi";
import { NoteTag } from "@/types/note";

import css from "./NotesPage.module.css";

interface NotesClientProps {
  category?: NoteTag;
}

export default function NotesClient({ category }: NotesClientProps) {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, error, isError } = useQuery({
    queryKey: ["notes", page, searchQuery, category],
    queryFn: () =>
      fetchNotes({
        page,
        perPage: NOTES_PER_PAGE,
        search: searchQuery,
        tag: category,
      }),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  if (isError) throw error;

  const updateSearchQuery = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(event.target.value);
      setPage(1);
    },
    400,
  );

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={updateSearchQuery} />
        <Link className={css.button} href="/notes/action/create">
          Create note +
        </Link>
      </header>

      <div className={css.notesSection}>
        {data && data.notes.length === 0 && <NoResults />}
        {notes.length > 0 && <NoteList notes={notes} />}
      </div>

      {totalPages > 1 && (
        <div className={css.paginationWrap}>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
