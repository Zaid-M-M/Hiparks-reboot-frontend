"use client";
import { useState, useEffect } from "react";
import EnquiryForm from "./EnquiryForm";

const EnquiryButton = () => {
  const [showForm, setShowForm] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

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
  const topPosition = isMobile ? "40%" : isTablet ? "36%" : "33%";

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
          background: "#888b8f",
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
          zIndex: 50, // slightly above Book button
        }}
      >
        Enquire Now
      </button>

      <EnquiryForm show={showForm} onClose={handleCloseForm} />
    </>
  );
};

export default EnquiryButton;
