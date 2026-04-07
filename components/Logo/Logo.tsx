import Link from "next/link";
import css from "./Logo.module.css";

const Logo = () => (
  <header className={css.logo}>
    <Link className={css.logoLink} href="/" aria-label="Home">
      NoteHub
    </Link>
  </header>
);

export default Logo;
