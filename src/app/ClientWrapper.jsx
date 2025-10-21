"use client";

import { useNav } from "./context/NavContext";
import { usePathname } from "next/navigation";

export default function ClientWrapper({ children }) {
  const { isNavOpen } = useNav();
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      className={`${isHome ? "" : "xl:pt-20 pt-[70px]"} ${
        isNavOpen && !isHome ? "xl:mt-16" : ""
      }`} // Apply margin-top above xl
      style={{
        marginTop: isNavOpen ? (isHome ? "100px" : "70px") : "0",
        transition: isNavOpen
          ? "margin-top 0.5s ease 0.3s"
          : `margin-top 0.5s ease ${isHome ? "0.2s" : "0s"}`, // delay so it starts after dropdown begins
      }}
    >
      {children}
    </main>
  );
}
