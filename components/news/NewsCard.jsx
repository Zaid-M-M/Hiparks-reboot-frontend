"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function NewsCard({ item }) {
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const decodeHtml = (text) => {
    if (!text) return "";
    if (typeof window !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.innerHTML = text;
      return ta.value;
    }
    return text
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ');
  };

  const getTitle = () => {
    if (typeof item?.title === 'object') return decodeHtml(item.title.rendered || "");
    return decodeHtml(item?.title || "");
  };

  const getCategory = () => {
    // News items might not have categories; default to GENERAL for tag appearance
    return "GENERAL";
  };

  const getCategoryColor = () => {
    return "#000000"; // black tag by default for news
  };

  const getNewsUrl = () => item?.acf?.news_link || item?.link || '#';

  const IMAGE_HEIGHT = 410;
  const CONTENT_HEIGHT = 240; // total ~650px

  return (
    <motion.div
      className="group cursor-pointer bg-white"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      animate={{ height: `${IMAGE_HEIGHT + CONTENT_HEIGHT}px` }}
      transition={{ duration: 0.25, ease: [0.7, 0, 0.4, 1] }}
      onClick={() => {
        const url = getNewsUrl();
        if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer');
      }}
    >
      <div className="relative overflow-hidden bg-white border border-[#c3c3c3]">
        {/* Image */}
        <div className="relative w-full h-[410px] overflow-hidden">
          <Image
            src={item?.acf?.news_image || "/hero.png"}
            alt={getTitle()}
            fill
            className="object-cover"
          />

          {/* Category tag */}
          <div
            className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
            style={{ backgroundColor: getCategoryColor() }}
          >
            <span className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] text-center leading-none">
              {getCategory()}
            </span>
          </div>
        </div>

        {/* Content */}
        <motion.div 
          className="relative px-[16px] py-[20px] flex flex-col"
          style={{ height: `${CONTENT_HEIGHT}px` }}
          transition={{ duration: 0.3, ease: [0.7, 0, 0.4, 1] }}
        >
          {/* Date */}
          <div className="w-auto h-[24px] flex items-center gap-[5px]">
            <Image src="/calendaricon.svg" alt="Calendar" width={24} height={24} className="text-[#6d6d6d]" />
            <span className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]">{formatDate(item?.date)}</span>
          </div>

          {/* Flexible spacer - pushes title to bottom */}
          <div className="flex-1" />
          
          {/* Title - positioned at bottom, shifts up on hover */}
          <div className="absolute left-[16px] right-[16px] bottom-[61px]">
            <div className={`transition-transform duration-300 ease-out ${
              isHovered ? 'transform -translate-y-[24px]' : 'transform translate-y-0'
            }`}>
              <h3 
                className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
                style={{ display: '-webkit-box' }}
              >
                {getTitle()}
              </h3>
              
              {/* Description: directly below title, moves with title */}
              <p
                className="text-[#000] mt-[10px] font-barlow font-normal text-[20px] leading-[30px] tracking-normal [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden"
                style={{ display: '-webkit-box' }}
              >
                {item?.acf?.news_description || ''}
              </p>
            </div>
          </div>

          {/* Read more (appears on hover like blogs) */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                key="read-more"
                className="absolute left-[16px] right-[16px]"
                style={{ bottom: '16px' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.2 } }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
              >
                <div
                  className="w-[157px] h-[56px] flex items-center justify-center cursor-pointer bg-transparent border border-solid border-black"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const url = getNewsUrl();
                    if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <span className="bw-sb text-[16px] leading-[26px] text-black" style={{ letterSpacing: '0.1em' }}>
                    READ MORE
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
