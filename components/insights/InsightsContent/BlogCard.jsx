// "use client";
// import React, { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Link from "next/link";
// import Image from "next/image";

// const BlogCard = ({ blog, activeTab, onEventClick }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const [titleHeight, setTitleHeight] = useState(0);
//   const titleRef = useRef(null);

//   // Format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const day = date.getDate();
//     const monthNames = [
//       "January", "February", "March", "April", "May", "June",
//       "July", "August", "September", "October", "November", "December"
//     ];
//     const month = monthNames[date.getMonth()];
//     const year = date.getFullYear();
//     return `${day} ${month} ${year}`;
//   };

//   // Get image URL from different API structures
//   const getImageUrl = () => {
//     // Priority for Blogs: featured_slider_image
//     if (blog.acf?.featured_slider_image) return blog.acf.featured_slider_image;
//     if (blog.acf?.blog_image) return blog.acf.blog_image;
//     if (blog.acf?.news_image) return blog.acf.news_image;
//     if (blog.acf?.pr_image) return blog.acf.pr_image;
//     if (blog.acf?.feature_image) return blog.acf.feature_image; // For events
//     if (blog.acf?.featured_image) return blog.acf.featured_image; // Alternative field

//     // Try WordPress embedded media
//     if (blog._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
//       return blog._embedded['wp:featuredmedia'][0].source_url;
//     }

//     return "/hero.png"; // fallback image
//   };

//   // Get title from different API structures
//   const getTitle = () => {
//     let title = '';
//     if (typeof blog.title === 'object') {
//       title = blog.title.rendered || blog.title;
//     } else {
//       title = blog.title;
//     }
//     return stripHtmlAndDecode(title);
//   };

//   // Measure title height to determine if card needs expansion
//   useEffect(() => {
//     const measureHeight = () => {
//       if (titleRef.current) {
//         // Temporarily remove line-clamp to measure full height
//         titleRef.current.style.display = '-webkit-box';
//         titleRef.current.style.webkitLineClamp = 'unset';
//         const fullHeight = titleRef.current.scrollHeight;

//         // Restore line-clamp
//         titleRef.current.style.webkitLineClamp = '3';

//         setTitleHeight(fullHeight);
//       }
//     };

//     // Delay measurement to ensure DOM is ready
//     const timer = setTimeout(measureHeight, 100);
//     return () => clearTimeout(timer);
//   }, [blog]);

//   // Get publish date from different API structures
//   const getPublishDate = () => {
//     if (blog.acf?.blog_publish_date) return blog.acf.blog_publish_date;
//     if (blog.acf?.publish_date && blog.acf?.publish_month && blog.acf?.publish_year) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     }
//     return formatDate(blog.date);
//   };

//   // Create blog URL based on type
//   const getBlogUrl = () => {
//     if (activeTab === "Blogs" || activeTab === "White Papers" || activeTab === "Press Release" || activeTab === "News & Press Release") {
//       return `/blog/${blog.slug}`;
//     }
//     // For Events, this won't be used as they open popups
//     return `/blog/${blog.slug}`;
//   };

//   const getNewsUrl = () => {
//     return blog.acf?.news_link || blog.link || '#';
//   };

//   // Helper function to decode HTML entities and strip HTML tags
//   const decodeHtmlEntities = (text) => {
//     if (!text) return '';
//     if (typeof window !== 'undefined') {
//       const textArea = document.createElement('textarea');
//       textArea.innerHTML = text;
//       return textArea.value;
//     }
//     return text
//       .replace(/&amp;/g, '&')
//       .replace(/&lt;/g, '<')
//       .replace(/&gt;/g, '>')
//       .replace(/&quot;/g, '"')
//       .replace(/&#39;/g, "'")
//       .replace(/&#8217;/g, "'")
//       .replace(/&#8220;/g, '"')
//       .replace(/&#8221;/g, '"')
//       .replace(/&#8211;/g, '–')
//       .replace(/&#8212;/g, '—')
//       .replace(/&nbsp;/g, ' ');
//   };

//   // Helper function to strip HTML tags and decode entities
//   const stripHtmlAndDecode = (text) => {
//     if (!text) return '';
//     // First strip HTML tags
//     let stripped = text.replace(/<[^>]*>/g, '');
//     // Then decode HTML entities
//     return decodeHtmlEntities(stripped);
//   };

//   // Get category with HTML entity decoding
//   const getCategory = () => {
//     let rawCategory = "";

//     // Try multiple category sources (same as InsightsContent)
//     if (blog.category && typeof blog.category === 'string') {
//       rawCategory = blog.category;
//     }
//     else if (blog.acf && blog.acf.category_id && typeof blog.acf.category_id === 'string') {
//       rawCategory = blog.acf.category_id;
//     }
//     else if (blog._embedded && blog._embedded['wp:term'] && blog._embedded['wp:term'][0]) {
//       const categoryTerms = blog._embedded['wp:term'][0];
//       if (Array.isArray(categoryTerms) && categoryTerms.length > 0) {
//         rawCategory = categoryTerms[0].name || "";
//       }
//     }
//     else if (blog.categories && Array.isArray(blog.categories) && blog.categories.length > 0) {
//       rawCategory = `Category ${blog.categories[0]}`;
//     }

//     // Fallback to default
//     if (!rawCategory || rawCategory.trim() === "") {
//       rawCategory = "GENERAL";
//     }

//     return stripHtmlAndDecode(rawCategory);
//   };

//   // Get category background color
//   const getCategoryColor = () => {
//     const category = getCategory().toUpperCase();
//     const colorMap = {
//       "SUPPLY CHAIN & WAREHOUSING": "#1E40AF", // Blue
//       "INDUSTRIAL DEVELOPMENT": "#059669", // Green
//       "SUSTAINABILITY & ESG": "#7C3AED", // Purple
//       "TECHNOLOGY & INNOVATION": "#DC2626", // Red
//       "MARKET ANALYSIS": "#EA580C", // Orange
//       "POLICY": "#8B5CF6", // Light Purple
//       "DEFAULT": "#000000" // Black fallback
//     };
//     return colorMap[category] || colorMap["DEFAULT"];
//   };

//   // Set uniform height for all cards to accommodate 3-line titles
//   // Fixed height ensures all cards have the same dimensions regardless of title length
//   const IMAGE_HEIGHT = 410;
//   const uniformContentHeight = 240; // Content area height to reach total ~650px with 410px image
//   // Keep card height constant; do not expand on hover

//   const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;

//   const handleCardClick = (e) => {
//     if (!isMobile()) return;
//     e.preventDefault();
//     e.stopPropagation();
//     if (activeTab === 'Events' && onEventClick) {
//       onEventClick(blog);
//       return;
//     }
//     if (activeTab === 'News') {
//       const url = getNewsUrl();
//       if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer');
//       return;
//     }
//     window.location.href = getBlogUrl();
//   };

//   const CardContent = () => (
//     <div className="relative overflow-hidden bg-white border border-[#c3c3c3]">
//           {/* Image with category overlay */}
//           <div className="relative w-full h-[410px] overflow-hidden">
//             <Image
//               src={getImageUrl()}
//               alt={getTitle()}
//               fill
//               className="object-cover transition-none"
//               onError={(e) => {
//                 e.target.src = "/hero.png";
//               }}
//             />

//             {/* Category tag in top left */}
//             <div
//               className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
//               style={{ backgroundColor: getCategoryColor() }}
//             >
//               <span className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] text-center leading-none">
//                 {getCategory()}
//               </span>
//             </div>
//           </div>

//           {/* Content */}
//           <motion.div
//             className="relative px-[16px] py-[20px] flex flex-col"
//             style={{ height: `${uniformContentHeight}px` }}
//             transition={{ duration: 0.3, ease: [0.7, 0, 0.4, 1] }}
//           >
//             {/* Date - Always visible at top */}
//             <div className="w-auto h-[24px] flex items-center gap-[5px] my-[2px]">
//               <Image
//                 src="/calendaricon.svg"
//                 alt="Calendar"
//                 width={24}
//                 height={24}
//                 className="text-[#6d6d6d]"
//               />
//               <span className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]">
//                 {getPublishDate()}
//               </span>
//             </div>

//             {/* Flexible spacer - pushes title to bottom */}
//             <div className="flex-1" />

//             {/* Title - positioned at bottom, shifts up on hover to be 25px below date */}
//             <div className="absolute left-[16px] right-[16px] bottom-[22px]">
//               <motion.h3
//                 ref={titleRef}
//                 className={`bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden will-change-[transform] transform-gpu`}
//                 style={{ display: '-webkit-box' }}
//                 initial={false}
//                 animate={{ y: isHovered ? -80 : 0 }}
//                 transition={{ duration: 0.6, ease: [0.7, 0, 0.4, 1] }}
//               >
//                 {getTitle()}
//               </motion.h3>
//               {activeTab === 'News' && (
//                 <p
//                   className={`text-[#000] mt-[10px] font-barlow font-normal text-[20px] leading-[30px] tracking-normal [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden`}
//                   style={{ display: '-webkit-box' }}
//                 >
//                   {blog.acf?.news_description || ''}
//                 </p>
//               )}
//             </div>

//             {/* Read More Button (always rendered for smoothness) */}
//             <motion.div
//               className="absolute left-[16px] right-[16px] bottom-[16px]"
//               initial={false}
//               animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
//               transition={{ duration: 0.45, ease: [0.7, 0, 0.4, 1] }}
//             >
//               <div
//                 className="w-[157px] h-[56px] flex items-center justify-center cursor-pointer bg-transparent border border-solid border-black"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   if (activeTab === "Events" && onEventClick) {
//                     onEventClick(blog);
//                   } else {
//                     if (activeTab === 'News') {
//                       const url = getNewsUrl();
//                       if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer');
//                     } else {
//                       window.location.href = getBlogUrl();
//                     }
//                   }
//                 }}
//               >
//                 <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
//                   READ MORE
//                 </span>
//               </div>
//             </motion.div>
//           </motion.div>
//           {/* Explicit mobile bottom divider to ensure visible border (absolute hairline) */}
//           <div className="md:hidden absolute bottom-0 left-0 right-0 h-px bg-[#c3c3c3] pointer-events-none" />
//         </div>
//   );

//   return (
//     <motion.div
//       className="group cursor-pointer transition-all duration-500 bg-white border-b border-[#c3c3c3] md:border-b-0"
//       onHoverStart={() => setIsHovered(true)}
//       onHoverEnd={() => setIsHovered(false)}
//       onClick={handleCardClick}
//       animate={{
//         height: `${IMAGE_HEIGHT + uniformContentHeight}px`
//       }}
//       transition={{ duration: 0.3, ease: [0.7, 0, 0.4, 1] }}
//     >
//       {activeTab === "Events" ? (
//         <CardContent />
//       ) : activeTab === 'News' ? (
//         <a href={getNewsUrl()} target="_blank" rel="noopener noreferrer">
//           <CardContent />
//         </a>
//       ) : (
//         <Link href={getBlogUrl()}>
//           <CardContent />
//         </Link>
//       )}
//     </motion.div>
//   );
// };

// export default BlogCard;
//
//
//
//
//
//
//
//
//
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
// import React, { useRef, useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";

// const BlogCard = ({ blog, activeTab, onEventClick }) => {
//   const titleRef = useRef(null);
//   const [titleHeight, setTitleHeight] = useState(0);

//   // Format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const day = date.getDate();
//     const monthNames = [
//       "January", "February", "March", "April", "May", "June",
//       "July", "August", "September", "October", "November", "December"
//     ];
//     return `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
//   };

//   const getImageUrl = () => {
//     if (blog.acf?.featured_slider_image) return blog.acf.featured_slider_image;
//     if (blog.acf?.blog_image) return blog.acf.blog_image;
//     if (blog.acf?.news_image) return blog.acf.news_image;
//     if (blog.acf?.pr_image) return blog.acf.pr_image;
//     if (blog.acf?.feature_image) return blog.acf.feature_image;
//     if (blog.acf?.featured_image) return blog.acf.featured_image;
//     if (blog._embedded?.["wp:featuredmedia"]?.[0]?.source_url) {
//       return blog._embedded["wp:featuredmedia"][0].source_url;
//     }
//     return "/hero.png";
//   };

//   const decodeHtmlEntities = (text) => {
//     if (!text) return "";
//     if (typeof window !== "undefined") {
//       const textArea = document.createElement("textarea");
//       textArea.innerHTML = text;
//       return textArea.value;
//     }
//     return text;
//   };

//   const stripHtmlAndDecode = (text) => {
//     if (!text) return "";
//     return decodeHtmlEntities(text.replace(/<[^>]*>/g, ""));
//   };

//   const getTitle = () => {
//     let title = "";
//     if (typeof blog.title === "object") {
//       title = blog.title.rendered || blog.title;
//     } else {
//       title = blog.title;
//     }
//     return stripHtmlAndDecode(title);
//   };

//   const getPublishDate = () => {
//     if (blog.acf?.blog_publish_date) return blog.acf.blog_publish_date;
//     if (blog.acf?.publish_date && blog.acf?.publish_month && blog.acf?.publish_year) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     }
//     return formatDate(blog.date);
//   };

//   const getBlogUrl = () => `/blog/${blog.slug}`;
//   const getNewsUrl = () => blog.acf?.news_link || blog.link || "#";

//   const getCategory = () => {
//     let rawCategory = "";
//     if (blog.category) rawCategory = blog.category;
//     else if (blog.acf?.category_id) rawCategory = blog.acf.category_id;
//     else if (blog._embedded?.["wp:term"]?.[0]) {
//       const cat = blog._embedded["wp:term"][0];
//       if (Array.isArray(cat) && cat.length > 0) rawCategory = cat[0].name || "";
//     }
//     if (!rawCategory) rawCategory = "GENERAL";
//     return stripHtmlAndDecode(rawCategory);
//   };

//   const getCategoryColor = () => {
//     const category = getCategory().toUpperCase();
//     const colorMap = {
//       "SUPPLY CHAIN & WAREHOUSING": "#1E40AF",
//       "INDUSTRIAL DEVELOPMENT": "#059669",
//       "SUSTAINABILITY & ESG": "#7C3AED",
//       "TECHNOLOGY & INNOVATION": "#DC2626",
//       "MARKET ANALYSIS": "#EA580C",
//       "POLICY": "#8B5CF6",
//       DEFAULT: "#000000",
//     };
//     return colorMap[category] || colorMap.DEFAULT;
//   };

//   const IMAGE_HEIGHT = 410;
//   const uniformContentHeight = 240;

//   const CardContent = () => (
//     <div className="relative overflow-hidden bg-white border border-[#c3c3c3] group">
//       {/* Image */}
//       <div className="relative w-full h-[410px] overflow-hidden">
//         <Image
//           src={getImageUrl()}
//           alt={getTitle()}
//           fill
//           className="object-cover"
//           onError={(e) => {
//             e.target.src = "/hero.png";
//           }}
//         />
//         {/* Category Tag */}
//         <div
//           className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
//           style={{ backgroundColor: getCategoryColor() }}
//         >
//           <span className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] leading-none">
//             {getCategory()}
//           </span>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="relative px-[16px] py-[20px] flex flex-col" style={{ height: `${uniformContentHeight}px` }}>
//         {/* Date */}
//         <div className="flex items-center gap-[5px] my-[2px] h-[24px]">
//           <Image src="/calendaricon.svg" alt="Calendar" width={24} height={24} />
//           <span className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]">{getPublishDate()}</span>
//         </div>

//         <div className="flex-1" />

//         {/* Title */}
//         <div className="absolute left-[16px] right-[16px] bottom-[22px] transition-transform duration-300 ease-in-out group-hover:-translate-y-[80px]">
//           <h3
//             ref={titleRef}
//             className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
//             style={{ display: "-webkit-box" }}
//           >
//             {getTitle()}
//           </h3>
//           {activeTab === "News" && (
//             <p className="text-[#000] mt-[10px] font-barlow text-[20px] leading-[30px] overflow-hidden">
//               {blog.acf?.news_description || ""}
//             </p>
//           )}
//         </div>

//         {/* Read More Button */}
//         <div
//           className="absolute left-[16px] right-[16px] bottom-[16px] opacity-0 translate-y-2 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-y-0"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             if (activeTab === "Events" && onEventClick) {
//               onEventClick(blog);
//             } else if (activeTab === "News") {
//               const url = getNewsUrl();
//               if (url && url !== "#") window.open(url, "_blank");
//             } else {
//               window.location.href = getBlogUrl();
//             }
//           }}
//         >
//           <div className="w-[157px] h-[56px] flex items-center justify-center cursor-pointer bg-transparent border border-black">
//             <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">READ MORE</span>
//           </div>
//           <span class="md:w-[23px] w-5 h-5 md:h-[23px] ml-1 flex items-center justify-center">
//             <img alt="" class="w-full h-full object-contain" src="/blackexternal.svg" />
//           </span>
//         </div>
//       </div>

//       <div className="md:hidden absolute bottom-0 left-0 right-0 h-px bg-[#c3c3c3]" />
//     </div>
//   );

//   return (
//     <div
//       className="cursor-pointer bg-white border-b border-[#c3c3c3] md:border-b-0"
//       style={{ height: `${IMAGE_HEIGHT + uniformContentHeight}px` }}
//     >
//       {activeTab === "Events" ? (
//         <CardContent />
//       ) : activeTab === "News" ? (
//         <a href={getNewsUrl()} target="_blank" rel="noopener noreferrer">
//           <CardContent />
//         </a>
//       ) : (
//         <Link href={getBlogUrl()}>
//           <CardContent />
//         </Link>
//       )}
//     </div>
//   );
// };

// export default BlogCard;
//
//
//
//
//
//
//
//
//
//
//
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
// import React, { useRef, useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";

// const BlogCard = ({ blog, activeTab, onEventClick }) => {
//   const titleRef = useRef(null);
//   const [titleHeight, setTitleHeight] = useState(0);

//   // Format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const day = date.getDate();
//     const monthNames = [
//       "January",
//       "February",
//       "March",
//       "April",
//       "May",
//       "June",
//       "July",
//       "August",
//       "September",
//       "October",
//       "November",
//       "December",
//     ];
//     return `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
//   };

//   const getImageUrl = () => {
//     if (blog.acf?.featured_slider_image) return blog.acf.featured_slider_image;
//     if (blog.acf?.blog_image) return blog.acf.blog_image;
//     if (blog.acf?.news_image) return blog.acf.news_image;
//     if (blog.acf?.pr_image) return blog.acf.pr_image;
//     if (blog.acf?.feature_image) return blog.acf.feature_image;
//     if (blog.acf?.featured_image) return blog.acf.featured_image;
//     if (blog._embedded?.["wp:featuredmedia"]?.[0]?.source_url) {
//       return blog._embedded["wp:featuredmedia"][0].source_url;
//     }
//     return "/hero.png";
//   };

//   const decodeHtmlEntities = (text) => {
//     if (!text) return "";
//     if (typeof window !== "undefined") {
//       const textArea = document.createElement("textarea");
//       textArea.innerHTML = text;
//       return textArea.value;
//     }
//     return text;
//   };

//   const stripHtmlAndDecode = (text) => {
//     if (!text) return "";
//     return decodeHtmlEntities(text.replace(/<[^>]*>/g, ""));
//   };

//   const getTitle = () => {
//     let title = "";
//     if (typeof blog.title === "object") {
//       title = blog.title.rendered || blog.title;
//     } else {
//       title = blog.title;
//     }
//     return stripHtmlAndDecode(title);
//   };

//   const getPublishDate = () => {
//     if (blog.acf?.blog_publish_date) return blog.acf.blog_publish_date;
//     if (
//       blog.acf?.publish_date &&
//       blog.acf?.publish_month &&
//       blog.acf?.publish_year
//     ) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     }
//     return formatDate(blog.date);
//   };

//   const getBlogUrl = () => `/blog/${blog.slug}`;
//   const getNewsUrl = () => blog.acf?.news_link || blog.link || "#";

//   const getCategory = () => {
//     let rawCategory = "";
//     if (blog.category) rawCategory = blog.category;
//     else if (blog.acf?.category_id) rawCategory = blog.acf.category_id;
//     else if (blog._embedded?.["wp:term"]?.[0]) {
//       const cat = blog._embedded["wp:term"][0];
//       if (Array.isArray(cat) && cat.length > 0) rawCategory = cat[0].name || "";
//     }
//     if (!rawCategory) rawCategory = "GENERAL";
//     return stripHtmlAndDecode(rawCategory);
//   };

//   const getCategoryColor = () => {
//     const category = getCategory().toUpperCase();
//     const colorMap = {
//       "SUPPLY CHAIN & WAREHOUSING": "#1E40AF",
//       "INDUSTRIAL DEVELOPMENT": "#059669",
//       "SUSTAINABILITY & ESG": "#7C3AED",
//       "TECHNOLOGY & INNOVATION": "#DC2626",
//       "MARKET ANALYSIS": "#EA580C",
//       POLICY: "#8B5CF6",
//       DEFAULT: "#000000",
//     };
//     return colorMap[category] || colorMap.DEFAULT;
//   };

//   const CardContent = () => (
//     <div className="relative overflow-hidden bg-white border border-[#c3c3c3] group">
//       {/* Image */}
//       <div className="relative w-full h-[300px] xl:h-[410px] overflow-hidden">
//         <Image
//           src={getImageUrl()}
//           alt={getTitle()}
//           fill
//           className="object-cover"
//           onError={(e) => {
//             e.target.src = "/hero.png";
//           }}
//         />
//         {/* Category Tag */}
//         <div
//           className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
//           style={{ backgroundColor: getCategoryColor() }}
//         >
//           <span className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] leading-none">
//             {getCategory()}
//           </span>
//         </div>
//       </div>

//       {/* Content */}
//       <div
//         className="relative px-[16px] py-[20px] flex flex-col"
//         style={{ height: "240px" }}
//       >
//         {/* Date */}
//         <div className="flex items-center gap-[5px] my-[2px] h-[24px]">
//           <Image
//             src="/calendaricon.svg"
//             alt="Calendar"
//             width={24}
//             height={24}
//           />
//           <span className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]">
//             {getPublishDate()}
//           </span>
//         </div>

//         <div className="flex-1" />

//         {/* Title */}
//         <div className="absolute left-[16px] lg:!block !hidden right-[16px] bottom-[22px] transition-transform duration-300 ease-in-out group-hover:-translate-y-[70px]">
//           <h3
//             ref={titleRef}
//             className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
//             style={{ display: "-webkit-box" }}
//           >
//             {getTitle()}
//           </h3>
//           {activeTab === "News" && (
//             <p className="text-[#000] mt-[10px] font-barlow text-[20px] leading-[30px] overflow-hidden">
//               {blog.acf?.news_description || ""}
//             </p>
//           )}
//         </div>
//         <div className="absolute left-[16px] lg:!hidden !block right-[16px] bottom-auto top-[70px]">
//           <h3
//             ref={titleRef}
//             className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
//             style={{ display: "-webkit-box" }}
//           >
//             {getTitle()}
//           </h3>
//           {activeTab === "News" && (
//             <p className="text-[#000] mt-[10px] font-barlow text-[20px] leading-[30px] overflow-hidden">
//               {blog.acf?.news_description || ""}
//             </p>
//           )}
//         </div>

//         {/* Read More Button */}
//         <div
//           className="absolute left-[16px] right-[16px] bottom-[16px] opacity-0 translate-y-2 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 lg:!block !hidden"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             if (activeTab === "Events" && onEventClick) {
//               onEventClick(blog);
//             } else if (activeTab === "News") {
//               const url = getNewsUrl();
//               if (url && url !== "#") window.open(url, "_blank");
//             } else {
//               window.location.href = getBlogUrl();
//             }
//           }}
//         >
//           <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
//             <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
//               READ MORE
//             </span>
//             <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
//           </div>
//         </div>
//         <div
//           className="absolute left-[16px] right-[16px] bottom-[16px] lg:!hidden !block"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             if (activeTab === "Events" && onEventClick) {
//               onEventClick(blog);
//             } else if (activeTab === "News") {
//               const url = getNewsUrl();
//               if (url && url !== "#") window.open(url, "_blank");
//             } else {
//               window.location.href = getBlogUrl();
//             }
//           }}
//         >
//           <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
//             <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
//               READ MORE
//             </span>
//             <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
//           </div>
//         </div>
//       </div>

//       <div className="md:hidden absolute bottom-0 left-0 right-0 h-px bg-[#c3c3c3]" />
//     </div>
//   );

//   return (
//     <div className="bg-white border-b border-[#c3c3c3] md:border-b-0">
//       {activeTab === "Events" ? (
//         <CardContent />
//       ) : activeTab === "News" ? (
//         <a href={getNewsUrl()} target="_blank" rel="noopener noreferrer">
//           <CardContent />
//         </a>
//       ) : (
//         <Link href={getBlogUrl()}>
//           <CardContent />
//         </Link>
//       )}
//     </div>
//   );
// };

// export default BlogCard;

//
//
//
//
//
//
//
//
//
//
//
//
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
// import React, { useRef, useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";

// const BlogCard = ({ blog }) => {
//   const titleRef = useRef(null);
//   const [titleHeight, setTitleHeight] = useState(0);

//   // Format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const day = date.getDate();
//     const monthNames = [
//       "January",
//       "February",
//       "March",
//       "April",
//       "May",
//       "June",
//       "July",
//       "August",
//       "September",
//       "October",
//       "November",
//       "December",
//     ];
//     return `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
//   };

//   const getImageUrl = () => {
//     if (blog.acf?.featured_slider_image) return blog.acf.featured_slider_image;
//     if (blog.acf?.blog_image) return blog.acf.blog_image;
//     if (blog.acf?.news_image) return blog.acf.news_image;
//     if (blog.acf?.pr_image) return blog.acf.pr_image;
//     if (blog.acf?.feature_image) return blog.acf.feature_image;
//     if (blog.acf?.featured_image) return blog.acf.featured_image;
//     if (blog._embedded?.["wp:featuredmedia"]?.[0]?.source_url) {
//       return blog._embedded["wp:featuredmedia"][0].source_url;
//     }
//     return "/hero.png";
//   };

//   const decodeHtmlEntities = (text) => {
//     if (!text) return "";
//     if (typeof window !== "undefined") {
//       const textArea = document.createElement("textarea");
//       textArea.innerHTML = text;
//       return textArea.value;
//     }
//     return text;
//   };

//   const stripHtmlAndDecode = (text) => {
//     if (!text) return "";
//     return decodeHtmlEntities(text.replace(/<[^>]*>/g, ""));
//   };

//   const getTitle = () => {
//     let title = "";
//     if (typeof blog.title === "object") {
//       title = blog.title.rendered || blog.title;
//     } else {
//       title = blog.title;
//     }
//     return stripHtmlAndDecode(title);
//   };

//   const getPublishDate = () => {
//     if (blog.acf?.blog_publish_date) return blog.acf.blog_publish_date;
//     if (
//       blog.acf?.publish_date &&
//       blog.acf?.publish_month &&
//       blog.acf?.publish_year
//     ) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     }
//     return formatDate(blog.date);
//   };

//   const getBlogUrl = () => `/blog/${blog.slug}`;

//   const getCategory = () => {
//     let rawCategory = "";
//     if (blog.category) rawCategory = blog.category;
//     else if (blog.acf?.category_id) rawCategory = blog.acf.category_id;
//     else if (blog._embedded?.["wp:term"]?.[0]) {
//       const cat = blog._embedded["wp:term"][0];
//       if (Array.isArray(cat) && cat.length > 0) rawCategory = cat[0].name || "";
//     }
//     if (!rawCategory) rawCategory = "GENERAL";
//     return stripHtmlAndDecode(rawCategory);
//   };

//   const getCategoryColor = () => {
//     const category = getCategory().toUpperCase();
//     const colorMap = {
//       "SUPPLY CHAIN & WAREHOUSING": "#1E40AF",
//       "INDUSTRIAL DEVELOPMENT": "#059669",
//       "SUSTAINABILITY & ESG": "#7C3AED",
//       "TECHNOLOGY & INNOVATION": "#DC2626",
//       "MARKET ANALYSIS": "#EA580C",
//       POLICY: "#8B5CF6",
//       DEFAULT: "#000000",
//     };
//     return colorMap[category] || colorMap.DEFAULT;
//   };

//   const CardContent = () => (
//     <div className="relative overflow-hidden bg-white border border-[#c3c3c3] group">
//       {/* Image */}
//       <div className="relative w-full h-[300px] xl:h-[410px] overflow-hidden">
//         <Image
//           src={getImageUrl()}
//           alt={getTitle()}
//           fill
//           className="object-cover"
//           onError={(e) => {
//             e.target.src = "/hero.png";
//           }}
//         />
//         {/* Category Tag */}
//         <div
//           className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
//           style={{ backgroundColor: getCategoryColor() }}
//         >
//           <span className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] leading-none">
//             {getCategory()}
//           </span>
//         </div>
//       </div>

//       {/* Content */}
//       <div
//         className="relative px-[16px] py-[20px] flex flex-col"
//         style={{ height: "240px" }}
//       >
//         {/* Date */}
//         <div className="flex items-center gap-[5px] my-[2px] h-[24px]">
//           <Image
//             src="/calendaricon.svg"
//             alt="Calendar"
//             width={24}
//             height={24}
//           />
//           <span className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]">
//             {getPublishDate()}
//           </span>
//         </div>

//         <div className="flex-1" />

//         {/* Title */}
//         <div className="absolute left-[16px] lg:!block !hidden right-[16px] bottom-[22px] transition-transform duration-300 ease-in-out group-hover:-translate-y-[70px]">
//           <h3
//             ref={titleRef}
//             className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
//             style={{ display: "-webkit-box" }}
//           >
//             {getTitle()}
//           </h3>
//         </div>
//         <div className="absolute left-[16px] lg:!hidden !block right-[16px] bottom-auto top-[70px]">
//           <h3
//             ref={titleRef}
//             className="bw-m text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
//             style={{ display: "-webkit-box" }}
//           >
//             {getTitle()}
//           </h3>
//         </div>

//         {/* Read More Button */}
//         <div className="absolute left-[16px] right-[16px] bottom-[16px] opacity-0 translate-y-2 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 lg:!block !hidden">
//           <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
//             <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
//               READ MORE
//             </span>
//             <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
//           </div>
//         </div>
//         <div className="absolute left-[16px] right-[16px] bottom-[16px] lg:!hidden !block">
//           <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
//             <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
//               READ MORE
//             </span>
//             <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
//           </div>
//         </div>
//       </div>

//       <div className="md:hidden absolute bottom-0 left-0 right-0 h-px bg-[#c3c3c3]" />
//     </div>
//   );

//   return (
//     <div className="bg-white border-b border-[#c3c3c3] md:border-b-0">
//       <Link href={getBlogUrl()}>
//         <CardContent />
//       </Link>
//     </div>
//   );
// };

// export default BlogCard;
"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import TransitionLink from "@/src/app/TransitionLink";

const BlogCard = ({ blog }) => {
  const titleRef = useRef(null);
  const [titleHeight, setTitleHeight] = useState(0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
  };

  const imageUrl = blog.acf?.blog_image || "/hero.png";

  const publishDate =
    blog.acf?.blog_publish_date ||
    (blog.acf?.publish_date && blog.acf?.publish_month && blog.acf?.publish_year
      ? `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`
      : formatDate(blog.date));

  const blogUrl = `/blog/${blog.slug}`;

  const category =
    blog.category ||
    blog.acf?.category_id ||
    blog._embedded?.["wp:term"]?.[0]?.[0]?.name ||
    "GENERAL";

  const categoryColor = (() => {
    const cat = category.toUpperCase();
    const colorMap = {
      "SUPPLY CHAIN & WAREHOUSING": "#1E40AF",
      "INDUSTRIAL DEVELOPMENT": "#059669",
      "SUSTAINABILITY & ESG": "#7C3AED",
      "TECHNOLOGY & INNOVATION": "#DC2626",
      "MARKET ANALYSIS": "#EA580C",
      POLICY: "#8B5CF6",
      DEFAULT: "#000000",
    };
    return colorMap[cat] || colorMap.DEFAULT;
  })();

  const title =
    typeof blog.title === "object" ? blog.title.rendered : blog.title || "";

  const CardContent = () => (
    <div className="relative overflow-hidden bg-white border border-[#c3c3c3] group">
      {/* Image */}
      <div className="relative w-full h-[200px] xl:h-[250px] overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          onError={(e) => {
            e.target.src = "/hero.png";
          }}
        />
        {/* Category Tag */}
        <div
          className="absolute top-[16px] left-[16px] px-[12px] py-[8px] flex items-center justify-center"
          style={{ backgroundColor: categoryColor }}
        >
          <span
            className="bw-m text-[10px] md:text-[11px] text-white uppercase tracking-[1px] leading-none"
            dangerouslySetInnerHTML={{ __html: category }}
          />
        </div>
      </div>

      {/* Content */}
      <div
        className="relative px-[16px] py-[20px] flex flex-col"
        style={{ height: "240px" }}
      >
        {/* Date */}
        <div className="flex items-center gap-[5px] my-[2px] h-[24px]">
          <Image
            src="/calendaricon.svg"
            alt="Calendar"
            width={24}
            height={24}
          />
          <span
            className="bw-m text-[16px] leading-[20px] text-[#6d6d6d]"
            dangerouslySetInnerHTML={{ __html: publishDate }}
          />
        </div>

        <div className="flex-1" />

        {/* Title */}
        <div className="absolute left-[16px] lg:!block !hidden right-[16px] bottom-[22px] transition-transform duration-300 ease-in-out group-hover:-translate-y-[70px]">
          <h3
            ref={titleRef}
            className="bw-m text-left text-[24px] leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] line-clamp-3 overflow-hidden"
            style={{ display: "-webkit-box" }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </div>
        <div className="absolute left-[16px] lg:!hidden !block right-[16px] bottom-auto top-[70px]">
          <h3
            ref={titleRef}
            className="bw-m text-[24px] text-left leading-[30px] text-[#000000] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden"
            style={{ display: "-webkit-box" }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </div>

        {/* Read More Button */}
        <div className="absolute left-[16px] right-[16px] bottom-[16px] opacity-0 translate-y-2 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 lg:!block !hidden">
          <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
            <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
              READ MORE
            </span>
            <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
          </div>
        </div>
        <div className="absolute left-[16px] right-[16px] bottom-[16px] lg:!hidden !block">
          <div className="cursor-pointer px-5 py-2 bg-transparent border border-black w-fit flex gap-2 items-center">
            <span className="bw-sb text-[16px] leading-[26px] text-black tracking-[0.1em]">
              READ MORE
            </span>
            <img alt="" className="w-5 h-5" src="/blackexternal.svg" />
          </div>
        </div>
      </div>

      {/* <div className="md:hidden absolute bottom-0 left-0 right-0 h-px bg-[#c3c3c3]" /> */}
    </div>
  );

  return (
    // <div className="bg-white border-b border-[#c3c3c3] md:border-b-0">
    <div className="bg-white">
      <TransitionLink className="w-full" href={blogUrl}>
        <CardContent />
      </TransitionLink>
    </div>
  );
};

export default BlogCard;
