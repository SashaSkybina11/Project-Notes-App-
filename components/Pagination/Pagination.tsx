"use client";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import { PAGINATION_GROUP_SIZE } from "@/lib/constants/notes";

import css from "./Pagination.module.css";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const currentGroup = Math.floor((page - 1) / PAGINATION_GROUP_SIZE);
  const startPage = currentGroup * PAGINATION_GROUP_SIZE + 1;
  const endPage = Math.min(startPage + PAGINATION_GROUP_SIZE - 1, totalPages);
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );
  const placeholderCount = Math.max(0, PAGINATION_GROUP_SIZE - pages.length);

  const isPrevDisabled = page === 1;
  const isNextDisabled = page === totalPages;

  return (
    <nav aria-label="Pagination">
      <ul className={css.pagination}>
        <li className={isPrevDisabled ? css.disabled : undefined}>
          <button
            type="button"
            className={css.pageButton}
            onClick={() => onPageChange(page - 1)}
            disabled={isPrevDisabled}
            aria-label="Previous page"
          >
            <IoIosArrowBack size={20} />
          </button>
        </li>

        {pages.map((pageNumber) => (
          <li
            key={pageNumber}
            className={pageNumber === page ? css.active : undefined}
          >
            <button
              type="button"
              className={css.pageButton}
              onClick={() => onPageChange(pageNumber)}
              aria-current={pageNumber === page ? "page" : undefined}
            >
              {pageNumber}
            </button>
          </li>
        ))}

        {Array.from({ length: placeholderCount }, (_, index) => (
          <li key={`placeholder-${index}`} className={css.placeholder}>
            <span className={css.pageButton} aria-hidden="true" />
          </li>
        ))}

        <li className={isNextDisabled ? css.disabled : undefined}>
          <button
            type="button"
            className={css.pageButton}
            onClick={() => onPageChange(page + 1)}
            disabled={isNextDisabled}
            aria-label="Next page"
          >
            <IoIosArrowForward size={20} />
          </button>
        </li>
      </ul>
    </nav>
  );
}
