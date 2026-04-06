import css from "./Home.module.css";

const Loading = () => {
  return (
    <div>
      <p className={css.description}>Завантаження нотатків...</p>
    </div>
  );
};

export default Loading;
