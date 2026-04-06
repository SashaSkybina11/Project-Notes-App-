import Footer from "@/components/Footer/Footer";
import css from "./AuthLayout.module.css";

type Props = {
  children: React.ReactNode;
};

export default function PublicLayout({ children }: Props) {
  return (
    <div className={css.page}>
      <div className={css.content}>{children}</div>
      <Footer />
    </div>
  );
}
