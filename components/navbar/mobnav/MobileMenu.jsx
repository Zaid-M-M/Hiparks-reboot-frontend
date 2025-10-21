// "use client";
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Link from "next/link";
// import MenuIcon from "../icons/MenuIcon";
// import CloseMenu from "../icons/CloseMenu";
// import { Plus, Minus, ChevronLeft, X, ChevronRight } from "lucide-react";

// const menuLinks = {
//   "Explore Horizon": [
//     { text: "Know Us", url: "/know-us" },
//     { text: "Culture", url: "/culture" },
//     { text: "Contact Us", url: "#" },
//   ],
//   Network: [
//     { text: "Network Overview", url: "/network-overview" },
//     {
//       text: "Industrial & Logistics Parks",
//       subLinks: [
//         {
//           text: "Industrial & Logistics Parks",
//           url: "/industrial-logistics-parks",
//         },
//         {
//           text: "Delhi NCR",
//           subLinks: [
//             { text: "Farukhnagar I", url: "/warehousing-park-farukhnagar-i" },
//             { text: "Farukhnagar II", url: "/warehousing-park-farukhnagar-ii" },
//             { text: "Delhi I", url: "/warehousing-park-delhi-i" },
//             { text: "Delhi II", url: "/warehousing-park-delhi-ii" },
//             {
//               text: "Bilaspur",
//               url: "/industrial-and-warehousing-park-bilaspur",
//             },
//             { text: "Koka", url: "/warehousing-park-koka" },
//             { text: "Luhari", url: "/warehousing-park-luhari-delhi-ncr" },
//           ],
//         },
//         {
//           text: "Ahmedabad",
//           subLinks: [
//             {
//               text: "Bhayala",
//               url: "/industrial-and-warehousing-park-bhayala",
//             },
//           ],
//         },
//         {
//           text: "Pune",
//           subLinks: [
//             {
//               text: "Chakan II",
//               url: "/industrial-and-warehousing-park-chakan-ii",
//             },
//             {
//               text: "Chakan V",
//               url: "/industrial-and-warehousing-park-chakan-v",
//             },
//           ],
//         },
//         {
//           text: "Goa",
//           subLinks: [
//             { text: "Verna", url: "/industrial-and-warehousing-park-verna" },
//           ],
//         },
//         {
//           text: "Hyderabad",
//           subLinks: [
//             { text: "Kothur", url: "/industrial-and-warehousing-park-kothur" },
//             {
//               text: "Patancheru",
//               url: "/industrial-and-warehousing-park-patancheru",
//             },
//           ],
//         },
//         {
//           text: "Bengaluru",
//           subLinks: [
//             { text: "Malur", url: "/warehousing-park-malur" },
//             { text: "Hosur", url: "/industrial-and-warehousing-park-hosur" },
//             {
//               text: "Dobbaspet I",
//               url: "/industrial-and-warehousing-park-dobbaspet-i",
//             },
//             {
//               text: "Dobbaspet II",
//               url: "/industrial-and-warehousing-park-dobbaspet-ii",
//             },
//           ],
//         },
//         {
//           text: "Chennai",
//           subLinks: [
//             {
//               text: "Redhills I",
//               url: "/industrial-and-warehousing-park-redhills-i",
//             },
//             {
//               text: "Chengalpattu",
//               url: "/industrial-and-warehousing-park-chengalpattu",
//             },
//             { text: "MWC", url: "/industrial-and-warehouse-park-mwc-chennai" },
//             {
//               text: "Mappedu",
//               url: "/industrial-and-warehouse-park-mappedu-chennai",
//             },
//           ],
//         },
//       ],
//     },
//     {
//       text: "InCity Parks",
//       subLinks: [
//         { text: "InCity Parks", url: "#" },
//         { text: "Delhi NCR", url: "#" },
//         { text: "RP Bagh", url: "#" },
//         { text: "Gurgaon", url: "#" },
//         { text: "Kirti Nagar", url: "#" },
//         { text: "Okhla 1", url: "#" },
//         { text: "Okhla 2", url: "#" },
//         { text: "Narela", url: "#" },
//         { text: "Sahibabad 2", url: "#" },
//         { text: "Mumbai", url: "#" },
//         { text: "Vashi", url: "#" },
//         { text: "Pune", url: "#" },
//         { text: "Pimpri", url: "#" },
//         { text: "Nagpur", url: "#" },
//         { text: "Vardhaman nagar", url: "#" },
//         { text: "Bengaluru", url: "#" },
//         { text: "Yeshwantpur", url: "#" },
//         { text: "Chennai", url: "#" },
//         { text: "Chromepet", url: "#" },
//         { text: "Virugambakkam", url: "#" },
//       ],
//     },
//     {
//       text: "View by States",
//       subLinks: [
//         { text: "Delhi", url: "/delhi" },
//         { text: "Haryana", url: "/haryana" },
//         { text: "Goa", url: "/goa" },
//         { text: "Maharashtra", url: "/maharashtra" },
//         { text: "Gujarat", url: "/gujarat" },
//         { text: "Tamil Nadu", url: "/tamil-nadu" },
//         { text: "Telangana", url: "/telangana" },
//         { text: "Karnataka", url: "/karnataka" },
//       ],
//     },
//   ],
//   Capabilities: [
//     {
//       text: "Capabilities Overview",
//       subLinks: [
//         { text: "Overview", url: "/capabilities-overview" },
//         {
//           text: "Industrial Facilities",
//           url: "/factory-and-inplant-solutions",
//         },
//         { text: "InCity Centres", url: "#" },
//         { text: "Fulfilment Centres", url: "/factory-and-inplant-solutions" },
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
//     {
//       text: "Case Studies & Testimonials",
//       url: "/case-studies",
//     },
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

// const MobileMenu = ({ topBarHeight = 70 }) => {
//   const [isNavOpen, setIsNavOpen] = useState(false);
//   const [menuStack, setMenuStack] = useState([]);

//   const openSubMenu = (title, links) => {
//     setMenuStack((prev) => [...prev, { title, links }]);
//   };

//   const goBack = () => {
//     setMenuStack((prev) => prev.slice(0, -1));
//   };

//   const handleClose = () => {
//     setIsNavOpen(false);
//     setMenuStack([]);
//   };

//   const renderLinks = (links) =>
//     links.map((link, idx) => {
//       if (link.subLinks) {
//         return (
//           <button
//             key={idx}
//             onClick={() => openSubMenu(link.text, link.subLinks)}
//             className="w-full flex justify-between items-center px-[5%] py-2 text-left text-[18px] bw-r border-b last:border-b-0 border-gray-300"
//           >
//             {link.text}
//             <ChevronRight className="w-4 h-4 text-gray-500" />
//           </button>
//         );
//       }

//       return (
//         <Link
//           key={idx}
//           href={link.url}
//           className="block px-[5%] py-2 hover:bg-gray-100 transition-colors text-[18px] border-b last:border-b-0 border-gray-300"
//           onClick={handleClose}
//         >
//           {link.text}
//         </Link>
//       );
//     });

//   return (
//     <div className="lg:hidden">
//       {/* Top Bar */}
//       <div
//         className="fixed top-0 left-0 w-full z-[1000] flex justify-between items-center px-6 bg-[#2a2a2a]"
//         style={{ height: topBarHeight }}
//       >
//         <Link href="/" className="flex items-center h-full">
//           <div className="w-[180px]">
//             <img
//               src="/nav/white.svg"
//               alt="Hipark Logo White"
//               className="max-w-full"
//             />
//           </div>
//         </Link>
//         <div
//           className="flex gap-1 bg-[#2a2a2a] items-center justify-center rounded-[4px] h-10 cursor-pointer"
//           onClick={() => (isNavOpen ? handleClose() : setIsNavOpen(true))}
//         >
//           <span className="text-white uppercase text-[12px]">
//             {!isNavOpen && "Menu"}
//           </span>
//           <div>{isNavOpen ? <CloseMenu /> : <MenuIcon />}</div>
//         </div>
//       </div>

//       {/* Fullscreen Menu */}
//       <AnimatePresence>
//         {isNavOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ duration: 0.3 }}
//             className="fixed top-0 right-0 w-full h-full bg-white z-[50000] overflow-y-auto px-[5%] overflow-x-hidden"
//           >
//             <AnimatePresence>
//               {/* Base menu */}
//               <motion.div
//                 key={0}
//                 initial={{ x: 0 }}
//                 animate={{ x: 0 }}
//                 exit={{ x: "100%" }}
//                 transition={{ duration: 0.3 }}
//                 className="absolute top-0 left-0 w-full h-full flex flex-col gap-0 pt-0"
//                 style={{ zIndex: 10 }}
//               >
//                 <div className="w-full flex justify-end py-5 px-[5%]">
//                   <X onClick={handleClose} />
//                 </div>
//                 <div>
//                   {renderLinks(
//                     Object.entries(menuLinks).map(([title, links]) => ({
//                       text: title,
//                       subLinks: links,
//                     }))
//                   )}
//                 </div>
//               </motion.div>

//               {/* Submenus stack */}
//               {menuStack.map((menu, idx) => (
//                 <motion.div
//                   key={idx + 1}
//                   initial={{ x: "100%" }}
//                   animate={{ x: 0 }}
//                   exit={{ x: "100%" }}
//                   transition={{ duration: 0.3 }}
//                   className="absolute top-0 left-0 w-full h-full bg-white"
//                   style={{ zIndex: 20 + idx }}
//                 >
//                   <div className="w-full items-center py-5 mb-4 bg-gray-300 flex justify-between px-[5%]">
//                     <button
//                       onClick={goBack}
//                       className="flex gap-0 items-center text-[18px] bw-m text-black"
//                     >
//                       <ChevronLeft size={20} /> <span>Back</span>
//                     </button>
//                     <X onClick={handleClose} />
//                   </div>
//                   <div className="flex flex-col gap-1">
//                     {renderLinks(menu.links)}
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default MobileMenu;

"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuIcon from "../icons/MenuIcon";
import CloseMenu from "../icons/CloseMenu";
import { Plus, Minus, ChevronLeft, X, ChevronRight } from "lucide-react";
import TransitionLink from "@/src/app/TransitionLink";
import { useNav } from "@/src/app/context/NavContext";

const menuLinks = {
  "Explore Horizon": [
    { text: "Know Us", url: "/know-us" },
    { text: "Culture", url: "/culture" },
    { text: "Contact Us", url: "/contact" },
  ],
  Network: [
    { text: "Network Overview", url: "/network-overview" },
    {
      text: "Industrial & Logistics Parks",
      subLinks: [
        {
          text: "Industrial & Logistics Parks",
          url: "/industrial-logistics-parks",
        },
        {
          text: "Delhi NCR",
          subLinks: [
            { text: "Farukhnagar I", url: "/warehousing-park-farukhnagar-i" },
            { text: "Farukhnagar II", url: "/warehousing-park-farukhnagar-ii" },
            { text: "Delhi I", url: "/warehousing-park-delhi-i" },
            { text: "Delhi II", url: "/warehousing-park-delhi-ii" },
            {
              text: "Bilaspur",
              url: "/industrial-and-warehousing-park-bilaspur",
            },
            { text: "Koka", url: "/warehousing-park-koka" },
            { text: "Luhari", url: "/warehousing-park-luhari-delhi-ncr" },
          ],
        },
        {
          text: "Ahmedabad",
          subLinks: [
            {
              text: "Bhayala",
              url: "/industrial-and-warehousing-park-bhayala",
            },
          ],
        },
        {
          text: "Pune",
          subLinks: [
            {
              text: "Chakan II",
              url: "/industrial-and-warehousing-park-chakan-ii",
            },
            {
              text: "Chakan V",
              url: "/industrial-and-warehousing-park-chakan-v",
            },
          ],
        },
        {
          text: "Goa",
          subLinks: [
            { text: "Verna", url: "/industrial-and-warehousing-park-verna" },
          ],
        },
        {
          text: "Hyderabad",
          subLinks: [
            { text: "Kothur", url: "/industrial-and-warehousing-park-kothur" },
            {
              text: "Patancheru",
              url: "/industrial-and-warehousing-park-patancheru",
            },
          ],
        },
        {
          text: "Bengaluru",
          subLinks: [
            { text: "Malur", url: "/warehousing-park-malur" },
            { text: "Hosur", url: "/industrial-and-warehousing-park-hosur" },
            {
              text: "Dobbaspet I",
              url: "/industrial-and-warehousing-park-dobbaspet-i",
            },
            {
              text: "Dobbaspet II",
              url: "/industrial-and-warehousing-park-dobbaspet-ii",
            },
          ],
        },
        {
          text: "Chennai",
          subLinks: [
            {
              text: "Redhills I",
              url: "/industrial-and-warehousing-park-redhills-i",
            },
            {
              text: "Chengalpattu",
              url: "/industrial-and-warehousing-park-chengalpattu",
            },
            { text: "MWC", url: "/industrial-and-warehouse-park-mwc-chennai" },
            {
              text: "Mappedu",
              url: "/industrial-and-warehouse-park-mappedu-chennai",
            },
          ],
        },
      ],
    },
    {
      text: "InCity Parks",
      subLinks: [
        { text: "InCity Parks", url: "/incity-park" },
        { text: "Delhi NCR", url: "#" },
        { text: "RP Bagh", url: "#" },
        { text: "Gurgaon", url: "#" },
        { text: "Kirti Nagar", url: "#" },
        { text: "Okhla 1", url: "#" },
        { text: "Okhla 2", url: "#" },
        { text: "Narela", url: "#" },
        { text: "Sahibabad 2", url: "#" },
        { text: "Mumbai", url: "#" },
        { text: "Vashi", url: "#" },
        { text: "Pune", url: "#" },
        { text: "Pimpri", url: "#" },
        { text: "Nagpur", url: "#" },
        { text: "Vardhaman nagar", url: "#" },
        { text: "Bengaluru", url: "#" },
        { text: "Yeshwantpur", url: "#" },
        { text: "Chennai", url: "#" },
        { text: "Chromepet", url: "#" },
        { text: "Virugambakkam", url: "#" },
      ],
    },
    {
      text: "View by States",
      subLinks: [
        { text: "Delhi", url: "/delhi" },
        { text: "Haryana", url: "/haryana" },
        { text: "Goa", url: "/goa" },
        { text: "Maharashtra", url: "/maharashtra" },
        { text: "Gujarat", url: "/gujarat" },
        { text: "Tamil Nadu", url: "/tamil-nadu" },
        { text: "Telangana", url: "/telangana" },
        { text: "Karnataka", url: "/karnataka" },
      ],
    },
  ],
  Capabilities: [
    {
      text: "Capabilities Overview",
      subLinks: [
        { text: "Overview", url: "/capabilities-overview" },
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
    {
      text: "Case Studies & Testimonials",
      url: "/case-studies",
    },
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

const MobileMenu = ({ topBarHeight = 70 }) => {
  // const [isNavOpen, setIsNavOpen] = useState(false);
  const [menuStack, setMenuStack] = useState([]);

  const { isNavOpen, setIsNavOpen } = useNav(); // use global state

  const openSubMenu = (title, links) => {
    setMenuStack((prev) => [...prev, { title, links }]);
  };

  const goBack = () => {
    setMenuStack((prev) => prev.slice(0, -1));
  };

  const handleClose = () => {
    setIsNavOpen(false);
    setMenuStack([]);
  };

  const renderLinks = (links) =>
    links.map((link, idx) => {
      if (link.subLinks) {
        return (
          <button
            key={idx}
            onClick={() => openSubMenu(link.text, link.subLinks)}
            className="w-full flex justify-between items-center px-[5%] py-2 text-left text-[18px] bw-r border-b last:border-b-0 border-gray-300"
          >
            {link.text}
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>
        );
      }

      return (
        <TransitionLink
          // isNavOpen={isNavOpen}
          // setIsNavOpen={setIsNavOpen}
          key={idx}
          href={link.url}
          className="block px-[5%] py-2 text-left hover:bg-gray-100 transition-colors text-[18px] border-b last:border-b-0 border-gray-300"
          onClick={handleClose}
        >
          {link.text}
        </TransitionLink>
      );
    });

  return (
    <div className="lg:hidden">
      {/* Top Bar */}
      <div
        className="fixed top-0 left-0 w-full z-[1000999999] flex justify-between items-center px-6 bg-[#2a2a2a]"
        style={{ height: topBarHeight }}
      >
        <TransitionLink
          // isNavOpen={isNavOpen}
          // setIsNavOpen={setIsNavOpen}
          href="/"
          className="flex items-center h-full"
        >
          <div className="w-[180px]">
            <img
              src="/nav/white.svg"
              alt="Hipark Logo White"
              className="max-w-full"
            />
          </div>
        </TransitionLink>
        <div
          className="flex gap-1 bg-[#2a2a2a] items-center justify-center rounded-[4px] h-10 cursor-pointer"
          onClick={() => (isNavOpen ? handleClose() : setIsNavOpen(true))}
        >
          <span className="text-white uppercase text-[12px]">
            {!isNavOpen && "Menu"}
          </span>
          <div>{isNavOpen ? <CloseMenu /> : <MenuIcon />}</div>
        </div>
      </div>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-full h-full bg-white z-[500999999900] overflow-y-auto px-[5%] overflow-x-hidden"
          >
            <AnimatePresence>
              {/* Base menu */}
              <motion.div
                key={0}
                initial={{ x: 0 }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 w-full h-full flex flex-col gap-0 pt-0"
                style={{ zIndex: 10 }}
              >
                <div className="w-full flex justify-end py-5 px-[5%]">
                  <X onClick={handleClose} />
                </div>
                <div>
                  {renderLinks(
                    Object.entries(menuLinks).map(([title, links]) => ({
                      text: title,
                      subLinks: links,
                    }))
                  )}
                </div>
              </motion.div>

              {/* Submenus stack */}
              {menuStack.map((menu, idx) => (
                <motion.div
                  key={idx + 1}
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-0 left-0 w-full h-full bg-white"
                  style={{ zIndex: 20 + idx }}
                >
                  <div className="w-full items-center py-5 mb-4 bg-gray-300 flex justify-between px-[5%]">
                    <button
                      onClick={goBack}
                      className="flex gap-0 items-center text-[18px] bw-m text-black"
                    >
                      <ChevronLeft size={20} /> <span>Back</span>
                    </button>
                    <X onClick={handleClose} />
                  </div>
                  <div className="flex flex-col gap-1">
                    {renderLinks(menu.links)}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
