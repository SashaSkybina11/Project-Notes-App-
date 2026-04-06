import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { Metadata } from "next";

import { getServerMe } from "@/lib/api/serverApi";
import { AVATAR_COOKIE_NAME, getAvatarSrc } from "@/lib/constants/avatars";

import css from "./ProfilePage.module.css";

export const metadata: Metadata = {
  title: "My profile",
  description: "User profile page in NoteHub",
  openGraph: {
    title: "My profile",
    description: "User profile page in NoteHub",
    url: "09-auth-azure-chi.vercel.app",
    siteName: "NoteHub",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub app",
      },
    ],
  },
};

const Page = async () => {
  const user = await getServerMe();
  const cookieStore = await cookies();
  const avatarFromCookie = cookieStore.get(AVATAR_COOKIE_NAME)?.value;

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <div className={css.header}>
          <h1 className={css.formTitle}>Profile Page</h1>
          <Link href="/profile/edit" className={css.editProfileButton}>
            Edit Profile
          </Link>
        </div>

        <div className={css.avatarWrapper}>
          <Image
            src={getAvatarSrc(avatarFromCookie || user.avatar)}
            alt="User Avatar"
            width={120}
            height={120}
            className={css.avatar}
          />
        </div>

        <div className={css.profileInfo}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      </div>
    </main>
  );
};

export default Page;
