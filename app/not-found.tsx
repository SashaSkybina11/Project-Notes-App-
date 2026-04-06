import { Metadata } from "next";
import css from "./Home.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Please check the URL and try again.",
  openGraph: {
    title: "Page not found",
    description:
      "This page does not exist. Please check the URL and try again.",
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

const NotFound = () => {
  return (
    <div className={css["notFound"]}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
};

export default NotFound;
