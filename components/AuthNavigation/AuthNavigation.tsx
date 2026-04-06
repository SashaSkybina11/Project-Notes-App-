"use client";
import Image from "next/image";
import Link from "next/link";
import css from "./AuthNavigation.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import { logout } from "@/lib/api/clientApi";
import { clearAvatarCookie, getAvatarSrc } from "@/lib/constants/avatars";
import { useRouter } from "next/navigation";

import { BiLogOut } from "react-icons/bi";

const AuthNavigation = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const handleLogout = async () => {
    await logout();
    clearAvatarCookie();
    clearIsAuthenticated();
    router.push("/sign-in");
  };

  return (
    <>
      {isAuthenticated ? (
        <>
          <li className={css.navigationItem}>
            <Link className={css.navigationLink} href="/notes/filter/all">
              Notes
            </Link>
          </li>
          <li className={css.navigationItem}>
            <Link
              href="/profile"
              prefetch={false}
              className={css.navigationLink}
            >
              Profile
            </Link>
          </li>
          <li className={css.navigationItem}>
            <Image
              src={getAvatarSrc(user?.avatar)}
              alt="User Avatar"
              width={34}
              height={34}
              className={css.userAvatar}
            />
            <span className={css.userEmailTag}>{user?.email}</span>
            <button className={css.logoutButton} onClick={handleLogout}>
              Logout <BiLogOut size={18} />
            </button>
          </li>
        </>
      ) : (
        <>
          <li className={css.navigationItem}>
            <Link
              href="/sign-in"
              prefetch={false}
              className={css.navigationLink}
            >
              Login
            </Link>
          </li>
          <li className={css.navigationItem}>
            <Link
              href="/sign-up"
              prefetch={false}
              className={css.navigationLink}
            >
              Sign up
            </Link>
          </li>
        </>
      )}
    </>
  );
};

export default AuthNavigation;
