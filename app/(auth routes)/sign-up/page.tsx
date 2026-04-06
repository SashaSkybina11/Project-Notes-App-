"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoCloudDoneOutline } from "react-icons/io5";

import { register, RegisterRequest } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import { getApiErrorMessage, showErrorToast } from "@/lib/toast";

import css from "./Sign-up.module.css";

const Page = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const setUser = useAuthStore((state) => state.setUser);

  const showValidationError = (
    event: React.InvalidEvent<HTMLInputElement>,
    message: string,
  ) => {
    event.preventDefault();
    event.currentTarget.setCustomValidity(message);
    void showErrorToast(message, "Check the form");
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      const formValues = Object.fromEntries(formData) as RegisterRequest;
      const res = await register(formValues);

      if (res) {
        setUser(res);
        router.push("/profile");
        return;
      }

      const message = "Invalid email or password";
      setError(message);
      void showErrorToast(message);
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Registration failed. Please try again",
      );
      setError(message);
      void showErrorToast(message);
    }
  };

  return (
    <main className={css.mainContent}>
      <form className={css.form} action={handleSubmit}>
        <h1 className={css.formTitle}>Sign up</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className={css.input}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            onInvalid={(event) =>
              showValidationError(event, "Enter a valid email address")
            }
            required
          />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className={css.input}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            onInvalid={(event) =>
              showValidationError(event, "Enter your password")
            }
            required
          />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Register <IoCloudDoneOutline size={18} />
          </button>
        </div>

        {error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
};

export default Page;
