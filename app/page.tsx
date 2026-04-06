import Footer from "@/components/Footer/Footer";
import css from "./Home.module.css";

const Page = () => {
  return (
    <div className={css.page}>
      <main className={css.main}>
        <div className={css.container}>
          <h1 className={css.title}>Welcome to Note App</h1>
          <p className={css.description}>
            Note App is a simple and intuitive app for creating, editing, and
            organizing personal notes. It helps you keep your thoughts in order
            and always accessible, whether you’re at home or on the go.
          </p>
          <p className={css.description}>
            The app provides a clean and user-friendly interface for writing,
            editing, and browsing notes. With support for keyword search and
            structured organization, NoteHub makes managing your notes fast and
            easy, helping you stay productive and focused.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Page;
