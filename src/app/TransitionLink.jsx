// "use client";

// import { useRouter } from "next/navigation";
// import { usePageLoader } from "./context/PageLoaderProvider";

// export default function TransitionLink({
//   href,
//   children,
//   className,
//   isNavOpen,
//   setIsNavOpen,
// }) {
//   const router = useRouter();
//   const { startLoading } = usePageLoader();

//   const handleClick = (e) => {
//     e.preventDefault();
//     startLoading(href); // show loader immediately
//     if (isNavOpen) {
//       setIsNavOpen(!isNavOpen);
//     }
//     if (document.startViewTransition) {
//       document.startViewTransition(() => router.push(href));
//     } else {
//       router.push(href);
//     }
//   };

//   return (
//     <button onClick={handleClick} className={className + " cursor-pointer"}>
//       {children}
//     </button>
//   );
// }
//
//
//
//
//
//
//
//
//
// "use client";
// import { useRouter } from "next/navigation";
// import { usePageLoader } from "./context/PageLoaderProvider";
// import { useNav } from "./context/NavContext";

// export default function TransitionLink({ href, children, className }) {
//   const router = useRouter();
//   const { startLoading } = usePageLoader();
//   const { isNavOpen, setIsNavOpen } = useNav(); // use global state

//   const handleClick = (e) => {
//     e.preventDefault();
//     startLoading(href);

//     // Close navbar if open
//     if (isNavOpen) {
//       setIsNavOpen(false);
//     }

//     if (document.startViewTransition) {
//       document.startViewTransition(() => router.push(href));
//     } else {
//       router.push(href);
//     }
//   };

//   return (
//     <button onClick={handleClick} className={className + " cursor-pointer"}>
//       {children}
//     </button>
//   );
// }
"use client";
import { useRouter, usePathname } from "next/navigation";
import { usePageLoader } from "./context/PageLoaderProvider";
import { useNav } from "./context/NavContext";

export default function TransitionLink({ href, children, className }) {
  const router = useRouter();
  const pathname = usePathname();
  const { startLoading } = usePageLoader();
  const { isNavOpen, setIsNavOpen } = useNav();

  const handleClick = (e) => {
    e.preventDefault();

    // ✅ Skip loader for invalid, empty, or hash links
    if (
      !href ||
      href.trim() === "" ||
      href.startsWith("#") ||
      href === pathname
    ) {
      console.warn("Skipping loader for invalid or same-page link:", href);
      return;
    }

    // ✅ Close navbar if open
    if (isNavOpen) {
      setIsNavOpen(false);
    }

    // ✅ Start loader for valid navigation
    startLoading(href);

    // ✅ Use view transition if available
    if (document.startViewTransition) {
      document.startViewTransition(() => router.push(href));
    } else {
      router.push(href);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`${className || ""} cursor-pointer`}
      type="button"
    >
      {children}
    </button>
  );
}
