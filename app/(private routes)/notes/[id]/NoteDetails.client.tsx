"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import css from "./NoteDetails.module.css";
import { fetchNoteById } from "@/lib/api/clientApi";
import Loader from "@/components/Loader/Loader";
import { NoteTag, noteTagColors } from "@/types/note";

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  if (isLoading) return <Loader />;

  if (error || !data) return <p>Something went wrong.</p>;

  const tagColor = noteTagColors[data.tag as NoteTag] ?? "#ddd";

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(data.createdAt));

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{data.title}</h2>
          </div>
          <p className={css.tag} style={{ background: tagColor }}>
            {data.tag}
          </p>
          <p className={css.content}>{data.content}</p>
          <p className={css.date}>{formattedDate}</p>
        </div>
      </div>
    </main>
  );
}
