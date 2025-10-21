"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PageLoaderContext = createContext();
export const usePageLoader = () => useContext(PageLoaderContext);

export function PageLoaderProvider({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [clickedHref, setClickedHref] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const MIN_DURATION = 50;

  // Show loader when user clicks a link
  const startLoading = (href) => {
    setClickedHref(href);
    setLoading(true);
    setShowLoader(true);
  };

  // Hide loader once pathname changes and min duration is satisfied
  useEffect(() => {
    if (clickedHref) {
      const startTime = Date.now();

      if (pathname === clickedHref) {
        const elapsed = Date.now() - startTime;
        const remaining = MIN_DURATION - elapsed;

        setTimeout(
          () => {
            setLoading(false);
            setShowLoader(false);
            setClickedHref(null);
          },
          remaining > 0 ? remaining : 0
        );
      }
    }
  }, [pathname, clickedHref]);

  return (
    <PageLoaderContext.Provider value={{ loading, startLoading }}>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            className="fixed inset-0 z-[9999999999] flex flex-col items-center justify-center bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <img src="/loader.gif" alt="Hipars Loader" className="h-20 w-20" />
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </PageLoaderContext.Provider>
  );
}
// "use client";

// import { usePathname } from "next/navigation";
// import { createContext, useContext, useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const PageLoaderContext = createContext();
// export const usePageLoader = () => useContext(PageLoaderContext);

// export function PageLoaderProvider({ children }) {
//   const pathname = usePathname();
//   const [loading, setLoading] = useState(false);
//   const [clickedHref, setClickedHref] = useState(null);
//   const [showLoader, setShowLoader] = useState(false);

//   const MIN_DURATION = 50;

//   // Show loader when user clicks a link
//   const startLoading = (href) => {
//     setClickedHref(href);
//     setLoading(true);
//     setShowLoader(true);
//   };

//   // Hide loader once pathname changes and min duration is satisfied
//   useEffect(() => {
//     if (clickedHref) {
//       const startTime = Date.now();

//       // Normalize both pathname and href (remove trailing slashes, queries, hashes)
//       const cleanPath = pathname.replace(/\/+$/, "");
//       const cleanHref = clickedHref.replace(/[#?].*$/, "").replace(/\/+$/, "");

//       if (cleanPath === cleanHref) {
//         const elapsed = Date.now() - startTime;
//         const remaining = MIN_DURATION - elapsed;

//         setTimeout(
//           () => {
//             setLoading(false);
//             setShowLoader(false);
//             setClickedHref(null);
//           },
//           remaining > 0 ? remaining : 0
//         );
//       }
//     }
//   }, [pathname, clickedHref]);

//   // Optional safety timeout to prevent infinite loader (failsafe)
//   useEffect(() => {
//     if (loading) {
//       const timeout = setTimeout(() => {
//         setLoading(false);
//         setShowLoader(false);
//         setClickedHref(null);
//       }, 5000); // fallback after 5s
//       return () => clearTimeout(timeout);
//     }
//   }, [loading]);

//   return (
//     <PageLoaderContext.Provider value={{ loading, startLoading }}>
//       <AnimatePresence>
//         {showLoader && (
//           <motion.div
//             className="fixed inset-0 z-[9999999999] flex flex-col items-center justify-center bg-white"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             <img src="/loader.gif" alt="Hipars Loader" className="h-20 w-20" />
//           </motion.div>
//         )}
//       </AnimatePresence>
//       {children}
//     </PageLoaderContext.Provider>
//   );
// }
