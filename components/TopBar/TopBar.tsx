"use client";

import { usePathname } from "next/navigation";

import Header from "../Header/Header";
import Logo from "../Logo/Logo";

const privateRoutePrefixes = ["/notes", "/profile"];

const TopBar = () => {
  const pathname = usePathname();

  const shouldShowHeader = privateRoutePrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  return shouldShowHeader ? <Header /> : <Logo />;
};

export default TopBar;
