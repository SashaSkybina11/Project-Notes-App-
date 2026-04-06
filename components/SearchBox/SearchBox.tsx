"use client";
import { IoSearch } from "react-icons/io5";
import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBox({ onChange }: SearchBoxProps) {
  return (
    <div className={css.seachForm}>
      <IoSearch className={css.searchIcon} />
      <input
        className={css.input}
        type="text"
        placeholder="Search notes"
        onChange={onChange}
      />
    </div>
  );
}
