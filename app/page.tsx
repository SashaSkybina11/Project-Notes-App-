import Link from "next/link";

import Footer from "@/components/Footer/Footer";

import css from "./Home.module.css";

const Page = () => {
  return (
    <div className={css.page}>
      <main className={css.main}>
        <section className={css.cards}>
          <div className={css.container}>
            <h1 className={css.title}>Welcome to Note App</h1>
            <p className={css.description}>
              This app lets you easily create and manage notes for yourself. You
              can use it to write down ideas, reminders, tasks, or anything else
              you want to keep track of.
            </p>
            <p className={css.description}>
              Start by creating your first note and keep all your important
              thoughts in one place.
            </p>
          </div>

          <div className={`${css.container} ${css.authContainer}`}>
            <h2 className={css.title}>Entrance</h2>
            <p className={css.description}>
              Create an account if you are here for the first time.
            </p>

            <div className={css.actions}>
              <Link
                href="/sign-up"
                prefetch={false}
                className={css.actionButton}
              >
                Registration
              </Link>
            </div>

            <p className={css.description}>Already have an account?</p>

            <div className={css.actions}>
              <Link
                href="/sign-in"
                prefetch={false}
                className={css.actionButton}
              >
                Login
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Page;
