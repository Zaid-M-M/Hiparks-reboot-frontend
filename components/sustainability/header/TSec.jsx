// import React from "react";

// const TSec = () => {
//   return (
//     <div className="min-h-screen flex flex-col justify-start items-center py-[45px] lg:py-[70px] bg-[url('/sustainability/hero_header_section.webp')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
//       <div className="flex flex-col items-center w-full justify-center">
//         <div className="bw-m px-[8px] py-[3px]  md:px-[10px] md:py-[7px] w-[fit-content] border border-[rgba(0,0,0,0.10)] bg-[rgba(0,0,0,0.03)] backdrop-blur-[60px] text-white ">
//           <a href="/" className="text-[13px] md:text-[13px] lg:text-[16px]">
//             Home
//           </a>{" "}
//           /{" "}
//           <a href="#" className="text-[13px] md:text-[13px] lg:text-[16px] ">
//             Sustainability
//           </a>
//         </div>
//         <h1 className="text-[35px] flex xl:flex-row xl:justify-center flex-col fix whitespace-nowrap text-center md:text-[45px] lg:text-[64px] lg:leading-[74px] md:leading-[55px] leading-[45px] text-white bw-r">
//           <span className="bw-m">Build For Progress.</span>
//           <span> Driven By Purpose.</span>
//         </h1>
//       </div>
//       <div className="w-full absolute left-0 bottom-0 bg-gradient-to-b from-transparent from-5% to-[#161515] h-[40vh] z-30" />
//       <img
//         src="/sustainability/tree.webp"
//         className="w-full absolute -bottom-[70%] z-20 -right-[20%]"
//       />
//     </div>
//   );
// };

// export default TSec;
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
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";

// const TSec = () => {
//   const [treePosition, setTreePosition] = useState(-70);

//   useEffect(() => {
//     // Handle scroll event
//     const handleScroll = () => {
//       // Get the scroll position
//       const scrollY = window.scrollY;

//       // Calculate the new tree position based on scroll
//       const newPosition = -70 + scrollY * 0.05; // You can adjust the multiplier for desired effect
//       setTreePosition(newPosition);
//     };

//     // Add scroll event listener
//     window.addEventListener("scroll", handleScroll);

//     // Clean up the event listener on component unmount
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []); // Empty dependency array ensures this runs only once

//   return (
//     <div className="lg:min-h-screen min-h-[50vh] flex flex-col justify-start items-center py-[45px] lg:py-[70px] bg-[url('/sustainability/hero_header_section.webp')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
//       <div className="flex flex-col items-center w-full justify-center">
//         <div className="bw-m px-[8px] py-[3px]  md:px-[10px] md:py-[7px] w-[fit-content] border border-[rgba(0,0,0,0.10)] bg-[rgba(0,0,0,0.03)] backdrop-blur-[60px] text-white">
//           <a href="/" className="text-[13px] md:text-[13px] lg:text-[16px]">
//             Home
//           </a>{" "}
//           /{" "}
//           <a href="#" className="text-[13px] md:text-[13px] lg:text-[16px]">
//             Sustainability
//           </a>
//         </div>
//         <h1 className="text-[35px] flex xl:flex-row xl:justify-center flex-col fix whitespace-nowrap text-center md:text-[45px] lg:text-[64px] lg:leading-[74px] md:leading-[55px] leading-[45px] text-white bw-r">
//           <span className="bw-m">Build For Progress.</span>
//           <span> Driven By Purpose.</span>
//         </h1>
//       </div>
//       <div className="w-full absolute left-0 bottom-0 bg-gradient-to-b from-transparent from-5% to-[#161515] h-[40vh] z-30" />

//       {/* Apply framer-motion for the tree image */}
//       <motion.img
//         src="/sustainability/tree.webp"
//         className="w-full absolute z-20 -right-[20%]"
//         style={{ bottom: `${treePosition}%` }} // Dynamically update the position
//         transition={{ type: "spring", stiffness: 50 }}
//       />
//     </div>
//   );
// };

// export default TSec;
"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TSec = () => {
  const [treePosition, setTreePosition] = useState(-70);

  useEffect(() => {
    // Handle scroll event
    const handleScroll = () => {
      // Get the scroll position
      const scrollY = window.scrollY;

      // Calculate the new tree position based on scroll
      const newPosition =
        (window.innerWidth < 1024 ? -50 : -70) +
        scrollY * (window.innerWidth < 1024 ? 0.1125 : 0.05); // You can adjust the multiplier for desired effect
      setTreePosition(newPosition);
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array ensures this runs only once

  return (
    <div className="lg:min-h-screen min-h-[50vh] flex flex-col justify-start items-center py-[45px] lg:py-[70px] bg-[url('/sustainability/hero_header_section.webp')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
      <div className="flex flex-col items-center w-full justify-center">
        <div className="bw-m px-[8px] py-[3px]  md:px-[10px] md:py-[7px] w-[fit-content] border border-[rgba(0,0,0,0.10)] bg-[rgba(0,0,0,0.03)] backdrop-blur-[60px] text-white">
          <a href="/" className="text-[13px] md:text-[13px] lg:text-[16px]">
            Home
          </a>{" "}
          /{" "}
          <a href="#" className="text-[13px] md:text-[13px] lg:text-[16px]">
            Sustainability
          </a>
        </div>
        <h1 className="text-[35px] flex xl:flex-row xl:justify-center flex-col fix whitespace-nowrap text-center md:text-[45px] lg:text-[64px] lg:leading-[74px] md:leading-[55px] leading-[45px] text-white bw-r">
          <span className="bw-m">Build For Progress.</span>
          <span> Driven By Purpose.</span>
        </h1>
      </div>
      <div className="w-full absolute left-0 bottom-0 bg-gradient-to-b from-transparent from-5% to-[#161515] h-[40vh] z-30" />

      {/* Apply framer-motion for the tree image */}
      <motion.img
        src="/sustainability/tree.webp"
        className="w-full absolute z-20 -right-[20%]"
        style={{ bottom: `${treePosition}%` }} // Dynamically update the position
        transition={{ type: "spring", stiffness: 50 }}
      />
    </div>
  );
};

export default TSec;
