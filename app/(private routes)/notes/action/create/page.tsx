import CreateNote from "@/components/CreateNote/CreateNote";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create new note",
  description: "Create a new note with the tag",
  openGraph: {
    title: "Create new note",
    description: "Create a new note with the tag",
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

const Page = async () => {
  // const categories = await noteTags;
  return <CreateNote />;
};

export default Page;
