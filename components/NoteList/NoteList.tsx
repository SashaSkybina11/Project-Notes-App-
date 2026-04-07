"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  NoteTag,
  noteTagColors,
  noteNotesColors,
  type Note,
} from "../../types/note";
import css from "./NoteList.module.css";

import Link from "next/link";
import { deleteNote } from "@/lib/api/clientApi";
import { TiDelete } from "react-icons/ti";

interface NoteListProps {
  notes: Note[];
}

export default function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: deleteNote,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  return (
    <ul className={css.list}>
      {notes.map((note) => {
        const tagColor = noteTagColors[note.tag as NoteTag] ?? "#ddd";
        const noteColor = noteNotesColors[note.tag as NoteTag] ?? "#fff";

        return (
          <li
            key={note.id}
            className={css.listItem}
            style={{ backgroundColor: noteColor }}
          >
            <button
              className={css.button}
              onClick={() => {
                mutate(note.id);
              }}
            >
              <TiDelete size={26} />
            </button>

            <h2 className={css.title}>{note.title}</h2>
            <p className={css.content}>{note.content}</p>

            <div className={css.footer}>
              <span className={css.tag} style={{ background: tagColor }}>
                {note.tag}
              </span>

              <Link className={css.link} href={`/notes/${note.id}`}>
                View details
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
