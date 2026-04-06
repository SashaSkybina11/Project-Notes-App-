import { FaGithub } from "react-icons/fa";
import css from "./Footer.module.css";
import { BsLinkedin } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.wrap}>
        {/* <p> NoteHub. © {new Date().getFullYear()} </p> */}
        <p>Developer: Oleksandra Skybina</p>
      </div>
      <div className={css.links}>
        <a
          href="https://github.com/SashaSkybina11"
          target="_blank"
          rel="noopener noreferrer"
          className={css.icon}
        >
          <FaGithub size={28} />
        </a>
        <a
          href="https://www.linkedin.com/in/oleksandraskybina/"
          target="_blank"
          rel="noopener noreferrer"
          className={css.icon}
        >
          <BsLinkedin size={28} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
