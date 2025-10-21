// "use client";
// import React from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Link from "next/link";
// import { ChevronDown } from "lucide-react";
// import OverView from "../megamenu/OverView";

// const menuItems = [
//   "Explore Horizon",
//   "Network",
//   "Capabilities",
//   "Integrated Solutions",
//   "Insights",
//   "Sustainability & Impact",
//   "Investor Relations",
// ];

// export const menuLinks = {
//   "Explore Horizon": [
//     { text: "Know Us", url: "/know-us" },
//     { text: "Culture", url: "/culture" },
//     { text: "Contact Us", url: "#" },
//   ],
//   Capabilities: [
//     {
//       text: "Capabilities Overview",
//       url: "/capabilities-overview",
//       dropdown: [
//         {
//           text: "Industrial Facilities",
//           url: "/factory-and-inplant-solutions",
//         },
//         { text: "InCity Centres", url: "#" },
//         { text: "Fulfilment Centres", url: "#" },
//       ],
//     },
//     { text: "Sector Specialists", url: "/sector-specialists" },
//   ],
//   "Integrated Solutions": [
//     {
//       text: "Integrated Solutions Overview",
//       url: "/integrated-business-solutions",
//     },
//     { text: "Enabling Agile Operations", url: "/enabling-agile-operation" },
//     { text: "Value Added Solutions", url: "/value-added-services" },
//     { text: "Workforce Amenities", url: "/workforce" },
//   ],
//   Insights: [
//     { text: "Media", url: "#" },
//     { text: "Case Studies & Testimonials", url: "/case-studies" },
//   ],
//   "Sustainability & Impact": [
//     { text: "ESG Overview", url: "/sustainability" },
//     { text: "Environment", url: "/environment" },
//     { text: "Social", url: "/social" },
//     { text: "Governance", url: "/governance" },
//   ],
//   "Investor Relations": [
//     { text: "Corporate Governance", url: "/corporate-governance" },
//     { text: "Financial Information", url: "/financial-information" },
//     { text: "Offer Document", url: "/offer_documents" },
//     { text: "Investor Resources", url: "/investor-resources" },
//   ],
// };

// const HoverDrop = ({
//   openIndex,
//   activeLinkIndex,
//   setActiveLinkIndex,
//   setOpenIndex,
//   setSubDrop,
//   setIsNavOpen,
//   isNavOpen,
// }) => {
//   const getLinksForMenu = (menu) => menuLinks[menu] || [];

//   return (
//     <div className="relative  bg-white">
//       {/* Top Menu */}
//       <div className="flex justify-between relative z-20 fixup">
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             className="relative"
//             onMouseEnter={() => setOpenIndex(idx)}
//             onMouseLeave={() => {
//               setOpenIndex(null);
//               setActiveLinkIndex(null);
//             }}
//           >
//             <button className="flex items-center h-[60px] gap-[10px] cursor-pointer group">
//               <span
//                 className="bw-sb text-[16px] 2xl:text-[20px] tracking-[-0.8px] capitalize transition-colors duration-200"
//                 style={{ color: openIndex === idx ? "#F47922" : "#A1A1A1" }}
//               >
//                 {item}
//               </span>
//               <ChevronDown
//                 size={18}
//                 className={`transition-transform duration-500 ${
//                   openIndex === idx
//                     ? "rotate-180 text-[#F47922]"
//                     : "rotate-0 text-[#A1A1A1]"
//                 }`}
//               />
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Dropdown Panel */}
//       <AnimatePresence>
//         {openIndex !== null && (
//           <motion.div
//             key={openIndex}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8, ease: [0.7, 0, 0.4, 1] }}
//             className="absolute left-0 top-full w-screen bg-white overflow-visible z-10"
//             onMouseEnter={() => setOpenIndex(openIndex)}
//             onMouseLeave={() => {
//               setOpenIndex(null);
//               setActiveLinkIndex(null);
//             }}
//           >
//             <div className="w-full bg-white fixup">
//               {menuItems[openIndex] === "Network" ? (
//                 <OverView isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
//               ) : (
//                 <div className="flex gap-5 pt-0 pb-5 1440:pt-5 1440:pb-10">
//                   {getLinksForMenu(menuItems[openIndex]).map((link, i) => (
//                     <div
//                       key={i}
//                       className="relative w-full flex-1"
//                       onMouseEnter={() => {
//                         setActiveLinkIndex(i);
//                         if (link.dropdown) {
//                           setSubDrop(true); // Set subDrop to true only if the link has a dropdown
//                         }
//                       }}
//                       onMouseLeave={() => {
//                         setActiveLinkIndex(null);
//                         setSubDrop(false); // This will set subDrop to false on mouse leave
//                       }}
//                     >
//                       <Link
//                         href={link.url}
//                         onClick={() => isNavOpen && setIsNavOpen(!isNavOpen)}
//                         className={`flex justify-between items-center px-6 py-4 cursor-pointer transition-colors duration-200
//                         ${
//                           activeLinkIndex === i
//                             ? "border-b border-[#F47922] bg-[rgba(0,0,0,0.02)] text-[#000]"
//                             : "border-b border-[#D4D4D4] bg-transparent text-[#595959]"
//                         }
//                         bw-m text-[16px] leading-[24px] 1440:text-[20px] 1440:leading-[26px]`}
//                       >
//                         {link.text}
//                         {link.dropdown && (
//                           <ChevronDown
//                             size={18}
//                             className={`ml-2 transition-transform duration-300 ${
//                               activeLinkIndex === i ? "rotate-180" : "rotate-0"
//                             }`}
//                           />
//                         )}
//                       </Link>

//                       {/* :fire: Full-width Nested Dropdown */}
//                       {/* {link.dropdown && activeLinkIndex === i && (
//                         <motion.div
//                           initial={{ opacity: 0 }}
//                           animate={{ opacity: 1 }}
//                           exit={{ opacity: 0 }}
//                           transition={{ duration: 0.5 }}
//                           className="absolute left-0 top-full w-screen px-[5%] 1440:px-0 1440:w-[1340px] mx-auto bg-white flex justify-between gap-5 py-4 z-30 border-t border-gray-200"
//                         >
//                           {link.dropdown.map((subLink, si) => (
//                             <Link
//                               key={si}
//                               href={subLink.url}
//                               className="flex-1 block px-4 py-3 cursor-pointer transition-colors duration-200 hover:border-[#F47922] border-b border-gray-200 hover:bg-[rgba(0,0,0,0.02)] text-[#595959] bw-m text-[16px]"
//                             >
//                               {subLink.text}
//                             </Link>
//                           ))}
//                         </motion.div>
//                       )} */}
//                       {link.dropdown && activeLinkIndex === i && (
//                         <motion.div
//                           initial={{ opacity: 0 }}
//                           animate={{ opacity: 1 }}
//                           exit={{ opacity: 0 }}
//                           transition={{ duration: 0.5 }}
//                           className="fixed left-0 top-[200px] 1440:top-[220px] w-full bg-white border-b border-gray-300 flex justify-between gap-5 py-4 z-[9999] overflow-hidden"
//                         >
//                           <div className="flex pl-2 justify-between fixup gap-5">
//                             {link.dropdown.map((subLink, si) => (
//                               <Link
//                                 key={si}
//                                 href={subLink.url}
//                                 onClick={() =>
//                                   isNavOpen && setIsNavOpen(!isNavOpen)
//                                 }
//                                 className="flex-1 block px-4 py-3 cursor-pointer transition-colors duration-200 hover:border-[#F47922] border-b border-gray-200 hover:bg-[rgba(0,0,0,0.02)] text-[#595959] bw-m text-[16px]"
//                               >
//                                 <motion.span
//                                   initial={{ opacity: 0 }}
//                                   animate={{ opacity: 1 }}
//                                   exit={{ opacity: 0 }}
//                                   transition={{
//                                     duration: 0.5,
//                                     delay: 0.1 * si,
//                                   }} // optional stagger
//                                 >
//                                   {subLink.text}
//                                 </motion.span>
//                               </Link>
//                             ))}
//                           </div>
//                         </motion.div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default HoverDrop;

"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import OverView from "../megamenu/OverView";
import TransitionLink from "@/src/app/TransitionLink";

const menuItems = [
  "Explore Horizon",
  "Network",
  "Capabilities",
  "Integrated Solutions",
  "Insights",
  "Sustainability & Impact",
  "Investor Relations",
];

export const menuLinks = {
  "Explore Horizon": [
    { text: "Know Us", url: "/know-us" },
    { text: "Culture", url: "/culture" },
    { text: "Contact Us", url: "/contact" },
  ],
  Capabilities: [
    {
      text: "Capabilities Overview",
      url: "/capabilities-overview",
      dropdown: [
        {
          text: "Industrial Facilities",
          url: "/factory-and-inplant-solutions",
        },
        { text: "InCity Centres", url: "/incity-park" },
        { text: "Fulfillment Centres", url: "/fulfillment" },
      ],
    },
    { text: "Sector Specialists", url: "/sector-specialists" },
  ],
  "Integrated Solutions": [
    {
      text: "Integrated Solutions Overview",
      url: "/integrated-business-solutions",
    },
    { text: "Enabling Agile Operations", url: "/enabling-agile-operation" },
    { text: "Value Added Solutions", url: "/value-added-services" },
    { text: "Workforce Amenities", url: "/workforce" },
  ],
  Insights: [
    { text: "Media", url: "/insights" },
    { text: "Case Studies & Testimonials", url: "/case-studies" },
  ],
  "Sustainability & Impact": [
    { text: "ESG Overview", url: "/sustainability" },
    { text: "Environment", url: "/environment" },
    { text: "Social", url: "/social" },
    { text: "Governance", url: "/governance" },
  ],
  "Investor Relations": [
    { text: "Corporate Governance", url: "/corporate-governance" },
    { text: "Financial Information", url: "/financial-information" },
    { text: "Offer Document", url: "/offer_documents" },
    { text: "Investor Resources", url: "/investor-resources" },
  ],
};

const HoverDrop = ({
  openIndex,
  activeLinkIndex,
  setActiveLinkIndex,
  setOpenIndex,
  setSubDrop,
  setIsNavOpen,
  isNavOpen,
}) => {
  const getLinksForMenu = (menu) => menuLinks[menu] || [];

  return (
    <div className="relative  bg-white">
      {/* Top Menu */}
      <div className="flex justify-between relative z-20 fixup">
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className="relative"
            onMouseEnter={() => setOpenIndex(idx)}
            onMouseLeave={() => {
              setOpenIndex(null);
              setActiveLinkIndex(null);
            }}
          >
            <button className="flex items-center h-[60px] gap-[10px] cursor-pointer group">
              <span
                className="bw-sb text-[16px] 2xl:text-[20px] tracking-[-0.8px] capitalize transition-colors duration-200"
                style={{ color: openIndex === idx ? "#F47922" : "#A1A1A1" }}
              >
                {item}
              </span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-500 ${
                  openIndex === idx
                    ? "rotate-180 text-[#F47922]"
                    : "rotate-0 text-[#A1A1A1]"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            key={openIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.4, 1] }}
            className="absolute left-0 top-full w-screen bg-white overflow-visible z-10"
            onMouseEnter={() => setOpenIndex(openIndex)}
            onMouseLeave={() => {
              setOpenIndex(null);
              setActiveLinkIndex(null);
            }}
          >
            <div className="w-full bg-white fixup">
              {menuItems[openIndex] === "Network" ? (
                <OverView isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
              ) : (
                <div className="flex gap-5 pt-0 pb-5 1440:pt-5 1440:pb-10">
                  {getLinksForMenu(menuItems[openIndex]).map((link, i) => (
                    <div
                      key={i}
                      className="relative w-full flex-1"
                      onMouseEnter={() => {
                        setActiveLinkIndex(i);
                        if (link.dropdown) {
                          setSubDrop(true); // Set subDrop to true only if the link has a dropdown
                        }
                      }}
                      onMouseLeave={() => {
                        setActiveLinkIndex(null);
                        setSubDrop(false); // This will set subDrop to false on mouse leave
                      }}
                    >
                      <TransitionLink
                        isNavOpen={isNavOpen}
                        setIsNavOpen={setIsNavOpen}
                        href={link.url}
                        // onClick={() => isNavOpen && setIsNavOpen(!isNavOpen)}
                        className={`flex w-full justify-between items-center px-6 py-4 cursor-pointer transition-colors duration-200
                        ${
                          activeLinkIndex === i
                            ? "border-b border-[#F47922] bg-[rgba(0,0,0,0.02)] text-[#000]"
                            : "border-b border-[#D4D4D4] bg-transparent text-[#595959]"
                        }
                        bw-m text-[16px] leading-[24px] 1440:text-[20px] 1440:leading-[26px]`}
                      >
                        {link.text}
                        {link.dropdown && (
                          <ChevronDown
                            size={18}
                            className={`ml-2 transition-transform duration-300 ${
                              activeLinkIndex === i ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        )}
                      </TransitionLink>

                      {link.dropdown && activeLinkIndex === i && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="fixed left-0 top-[200px] 1440:top-[220px] w-full bg-white border-b border-gray-300 flex justify-between gap-5 py-4 z-[9999] overflow-hidden"
                        >
                          <div className="flex pl-2 justify-between fixup gap-5">
                            {link.dropdown.map((subLink, si) => (
                              <TransitionLink
                                isNavOpen={isNavOpen}
                                setIsNavOpen={setIsNavOpen}
                                key={si}
                                href={subLink.url}
                                // onClick={() =>
                                //   isNavOpen && setIsNavOpen(!isNavOpen)
                                // }
                                className="flex-1 w-full block px-4 py-3 cursor-pointer transition-colors duration-200 hover:border-[#F47922] border-b border-gray-200 hover:bg-[rgba(0,0,0,0.02)] text-[#595959] bw-m text-[16px]"
                              >
                                <motion.span
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{
                                    duration: 0.5,
                                    delay: 0.1 * si,
                                  }} // optional stagger
                                >
                                  {subLink.text}
                                </motion.span>
                              </TransitionLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HoverDrop;
