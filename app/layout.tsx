import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import "izitoast/dist/css/iziToast.min.css";
// import Header from "@/components/Header/Header";
// import Footer from "@/components/Footer/Footer";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";
import AuthProvider from "@/components/AuthProvider/AuthProvider";
import TopBar from "@/components/TopBar/TopBar";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Notes app",
  description: "An app for taking notes",
  openGraph: {
    title: "Notes app",
    description: "An app for taking notes",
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

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable}`}>
        <TanStackProvider>
          <AuthProvider>
            <div className="appShell">
              <TopBar />
              <div className="pageContent">
                {children}
                {modal}
              </div>
              {/* <Footer /> */}
            </div>
          </AuthProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
