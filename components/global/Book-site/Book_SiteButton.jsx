"use client";
import { useState, useEffect } from "react";
import BookSiteForm from "./Book_SiteForm";

const Book_Site_Button = () => {
  const [showForm, setShowForm] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const [topPosition, setTopPosition] = useState("60%");
  useEffect(() => {
    const updateWidth = () => setWindowWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleButtonClick = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  // 🔧 Responsive styles
  const isMobile = windowWidth <= 640;
  const isTablet = windowWidth > 640 && windowWidth <= 1024;

  const buttonHeight = isMobile ? 100 : isTablet ? 120 : 140;
  const buttonWidth = isMobile ? 35 : 40;
  const fontSize = isMobile ? 12 : isTablet ? 12 : 14;
  // const topPosition = isMobile ? "62%" : isTablet ? "58%" : "60%";

  useEffect(() => {
    const updatePosition = () => {
      const width = window.innerWidth;

      if (width < 768) {
        // Mobile
        setTopPosition("62%");
      } else if (width >= 768 && width < 1024) {
        // Tablet
        setTopPosition("58%");
      } else {
        // Desktop screen-specific positions
        if (width >= 1280 && width < 1366) setTopPosition("58%");
        else if (width >= 1366 && width < 1440) setTopPosition("58%");
        else if (width >= 1440 && width < 1536) setTopPosition("54%");
        else if (width >= 1536 && width < 1600) setTopPosition("55%");
        else if (width >= 1600 && width < 1920) setTopPosition("50%");
        else if (width >= 1920) setTopPosition("50%");
        else setTopPosition("60%");
      }
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  return (
    <>
      <button
        onClick={handleButtonClick}
        style={{
          position: "fixed",
          right: 0,
          top: topPosition,
          transform: "rotate(-180deg)",
          writingMode: "tb-rl",
          background: "#000000",
          fontFamily: "Barlow, sans-serif",
          fontWeight: 600,
          fontSize,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#ffffff",
          cursor: "pointer",
          height: `fit-content`,
          width: `${buttonWidth}px`,
          paddingTop: "15px",
          paddingBottom: "15px",
          textAlign: "center",
          zIndex: 40,
        }}
      >
        Book A Site Visit
      </button>

      <BookSiteForm show={showForm} onClose={handleCloseForm} />
    </>
  );
};

export default Book_Site_Button;
