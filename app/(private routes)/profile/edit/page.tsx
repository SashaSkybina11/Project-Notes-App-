"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { TiDelete } from "react-icons/ti";
import { FaRegSave } from "react-icons/fa";

import { getMe, updateMe } from "@/lib/api/clientApi";
import {
  avatarOptions,
  DEFAULT_AVATAR,
  getAvatarFromDocument,
  getAvatarSrc,
  setAvatarCookie,
} from "@/lib/constants/avatars";
import { useAuthStore } from "@/lib/store/authStore";
import { getApiErrorMessage, showErrorToast } from "@/lib/toast";

import css from "./EditProfilePage.module.css";

const Page = () => {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(DEFAULT_AVATAR);
  const setUser = useAuthStore((state) => state.setUser);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
  };

  const handleSaveUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const avatar = getAvatarSrc(selectedAvatar);
      const updatedUser = await updateMe({
        username: userName,
      });

      setAvatarCookie(avatar);
      setUser({
        ...updatedUser,
        email: updatedUser.email || userEmail,
        avatar,
      });

      router.push("/profile");
    } catch (error) {
      void showErrorToast(getApiErrorMessage(error));
    }
  };

  const handleCancel = () => {
    router.push("/profile");
  };

  useEffect(() => {
    getMe().then((user) => {
      setUserName(user.username ?? "");
      setUserEmail(user.email ?? "");
      setSelectedAvatar(getAvatarSrc(getAvatarFromDocument() || user.avatar));
    });
  }, []);

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src={selectedAvatar}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

        <div className={css.avatarPicker}>
          {avatarOptions.map((avatar) => (
            <button
              key={avatar}
              type="button"
              className={
                selectedAvatar === avatar
                  ? `${css.avatarOption} ${css.active}`
                  : css.avatarOption
              }
              onClick={() => setSelectedAvatar(avatar)}
            >
              <Image
                src={avatar}
                alt="Avatar option"
                width={56}
                height={56}
                className={css.avatarOptionImage}
              />
            </button>
          ))}
        </div>

        <form className={css.profileInfo} onSubmit={handleSaveUser}>
          <div className={css.usernameWrapper}>
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              value={userName}
              type="text"
              className={css.input}
              onChange={handleChange}
            />
          </div>

          <div className={css.usernameWrapper}>
            <label htmlFor="email">Email:</label>
            <p>{userEmail}</p>
          </div>

          <div className={css.actions}>
            <button type="submit" className={css.saveButton}>
              Save <FaRegSave size={18} />
            </button>
            <button
              type="button"
              className={css.cancelButton}
              onClick={handleCancel}
            >
              Cancel <TiDelete size={20} />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Page;
