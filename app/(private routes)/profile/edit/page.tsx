"use client";
import Image from "next/image";
import css from "./EditProfilePage.module.css";
import { useEffect, useState } from "react";
import { getMe, updateMe } from "@/lib/api/clientApi";
import { useRouter } from "next/navigation";
import { TiDelete } from "react-icons/ti";
import { FaRegSave } from "react-icons/fa";

const Page = () => {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
  };
  const handleSaveUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await updateMe({
        username: userName,
        email: userEmail,
      });
      router.push("/profile");
    } catch (error) {
      console.error("Oops... some error", error);
    }
  };

  const handleCancel = () => {
    router.push("/profile");
  };

  useEffect(() => {
    getMe().then((user) => {
      setUserName(user.username ?? "");
      setUserEmail(user.email ?? "");
    });
  }, []);
  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src="/default-avatar.png"
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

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
            <input
              id="email"
              value={userEmail}
              type="text"
              className={css.input}
              onChange={handleChange}
            />
          </div>
          {/* <p>Email: {userEmail}</p> */}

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
