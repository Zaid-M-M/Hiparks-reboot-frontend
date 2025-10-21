"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation"; // ✅ to detect current page
import SearchIcon from "../icons/SearchIcon";
import MenuIcon from "../icons/MenuIcon";
import CloseMenu from "../icons/CloseMenu";
import TopDropF from "./TopDropF";
import { useNav } from "@/src/app/context/NavContext";

export default function TopBarF() {
  const { isNavOpen, setIsNavOpen } = useNav();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showBar, setShowBar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [atTop, setAtTop] = useState(true);
  const topBarHeight = 80;

  const pathname = usePathname(); // ✅ get current route

  // Ref to measure content height
  const menuRef = useRef(null);
  const [menuHeight, setMenuHeight] = useState(0);

  // measure height when menu changes or window resizes
  useEffect(() => {
    const updateHeight = () => {
      if (menuRef.current) {
        setMenuHeight(menuRef.current.scrollHeight);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [isNavOpen]);

  // hide/show on scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setAtTop(currentY <= topBarHeight);
          if (currentY > lastScrollY && currentY > 100) setShowBar(false);
          else setShowBar(true);
          setLastScrollY(currentY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // ✅ logic for transparent only on homepage when at top
  const isHome = pathname === "/";
  const bgClass = isHome
    ? atTop
      ? "bg-transparent"
      : "bg-black"
    : atTop
      ? "bg-white"
      : "bg-black";
  // const bgClass = atTop ? "bg-transparent" : "bg-black"; // for non-home always black
  const borderClass = isHome ? "border-0" : "border-b border-gray-300";
  return (
    <div className="lg:!block !hidden">
      {/* Top bar */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: showBar ? 0 : -topBarHeight }}
        transition={{ duration: 0.4, ease: [0.7, 0, 0.4, 1] }}
        className={`fixed top-0 left-0 w-full transition-colors duration-500
                    z-[100000] flex justify-between items-center
                    px-[max(5%,calc((100vw-1340px)/2))] ${bgClass} ${borderClass}`}
        style={{ height: topBarHeight }}
      >
        <Link
          href="/"
          className="flex items-center pr-4"
          onClick={() => isNavOpen && setIsNavOpen(!isNavOpen)}
          style={{ width: "60%", height: "100%" }}
        >
          <div className="w-[323px]">
            <motion.img
              key={isHome ? "home-white" : atTop ? "black" : "white"} // key forces re-render when src changes → triggers animation
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: [0.7, 0, 0.4, 1] }}
              className="max-w-full"
              src={
                isHome
                  ? "/nav/white.svg"
                  : atTop
                    ? "/nav/black.svg"
                    : "/nav/white.svg"
              }
              alt="Hipark Logo"
            />
          </div>
        </Link>

        {/* Right controls */}
        <div className="flex gap-2 items-center py-[20px] flex-[0.4] w-[40%] justify-end">
          {/* Search */}
          <motion.div
            className="flex items-center justify-start h-10 bg-white border-2 border-[#292D32] rounded-[5px] overflow-hidden"
            initial={{ width: 45 }}
            animate={{ width: isSearchOpen ? 260 : 45 }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.4, 1] }}
          >
            <div
              className="p-[11px] aspect-square flex items-center justify-center cursor-pointer"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <div className="h-[18px] w-[18px] aspect-square">
                <SearchIcon />
              </div>
            </div>
            {isSearchOpen && (
              <motion.input
                type="text"
                placeholder="SEARCH HERE"
                className="p-2 text-sm outline-none"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "100%" }}
                transition={{ duration: 0.5, ease: [0.7, 0, 0.4, 1] }}
              />
            )}
          </motion.div>

          {/* Menu toggle */}
          <motion.div
            initial={{
              width: 92,
              paddingLeft: "20px",
              paddingRight: "20px",
              paddingTop: "12px",
              paddingBottom: "12px",
            }}
            animate={{
              width: isNavOpen ? 40 : 92,
              paddingLeft: isNavOpen ? "0px" : "20px",
              paddingRight: isNavOpen ? "0px" : "20px",
              paddingTop: isNavOpen ? "0px" : "12px",
              paddingBottom: isNavOpen ? "0px" : "12px",
            }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.4, 1] }}
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="flex bg-[#2a2a2a] px-5 py-3 items-center justify-center rounded-[4px] h-10 cursor-pointer"
          >
            <motion.span
              initial={{ opacity: 1, width: "37px" }}
              animate={{
                opacity: isNavOpen ? 0 : 1,
                width: isNavOpen ? 0 : "37px",
              }}
              transition={{ duration: 0.5, ease: [0.7, 0, 0.4, 1] }}
              className="text-white bw-m uppercase flex justify-start text-[10px] overflow-hidden"
            >
              Menu
            </motion.span>
            <div className="max-w-4 min-w-4 h-4 flex items-center">
              {isNavOpen ? (
                <CloseMenu isOpen={isNavOpen} />
              ) : (
                <MenuIcon isOpen={isNavOpen} />
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Mega Menu */}
      <TopDropF
        isNavOpen={isNavOpen}
        setIsNavOpen={setIsNavOpen}
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
      />
    </div>
  );
}