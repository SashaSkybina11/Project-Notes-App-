"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { noteTags } from "@/types/note";

import css from "./SidebarNotes.module.css";

const Page = () => {
  const pathname = usePathname();
  const activeTag = pathname.split("/").pop();

  return (
    <div className={css.sidebarContent}>
      <ul className={css.menuList}>
        <li className={css.menuItem}>
          <Link
            href="/notes/filter/all"
            className={`${css.menuLink} ${activeTag === "all" ? css.active : ""}`}
          >
            All notes
          </Link>
        </li>

        {noteTags.map((noteTag) => (
          <li key={noteTag} className={css.menuItem}>
            <Link
              href={`/notes/filter/${noteTag}`}
              className={`${css.menuLink} ${
                activeTag === noteTag ? css.active : ""
              }`}
            >
              {noteTag}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Page;
