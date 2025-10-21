"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
// import { ReactLenis } from "lenis/react";

// ----- Card -----
const SusCard = ({
  title1,
  v1,
  u1,
  title2,
  v2,
  u2,
  title3,
  v3,
  u3,
  sub1,
  sub2,
  sub3,
  imgsrc,
  imgOp, // image opacity MotionValue
  textY, // text translateY MotionValue
  textOp, // text opacity MotionValue
}) => (
  <motion.div className="lg:!flex !hidden lg:flex-row flex-col lg:justify-between lg:items-center w-full gap-10 min-h-full">
    {/* Image */}
    <div className="2xl:w-1/2 xl:w-[44%] overflow-hidden">
      <motion.img
        src={imgsrc}
        alt="Solar Panels"
        className="w-full object-cover"
        style={{ opacity: imgOp }}
      />
    </div>

    {/* Text */}
    <motion.div
      className="2xl:w-1/2 xl:w-[58%] grid grid-cols-2 gap-y-12 gap-x-12 bg-white"
      style={{ y: textY, opacity: textOp }}
    >
      {[
        { title: title1, v: v1, u: u1, sub: sub1 },
        { title: title2, v: v2, u: u2, sub: sub2 },
        { title: title3, v: v3, u: u3, sub: sub3 },
      ].map((item, i) => (
        <div key={i} className="flex flex-col gap-2">
          {item.title && (
            <p className="text-[20px] pb-3 leading-[25px] border-b border-[#D0D0D0]">
              {item.title}
            </p>
          )}
          <span className="flex gap-3 items-baseline">
            {item.v && (
              <span className="bw-sb text-[48px] leading-[48px] md:text-[76px] md:leading-[69px] txt_gradient_sustain">
                {item.v}
              </span>
            )}
            {item.u && (
              <span className="md:text-[56px] text-[24px] leading-[34px] md:leading-[66px]">
                {item.u}
              </span>
            )}
          </span>
          {item.sub && (
            <span className="text-[14px] xl:-mt-12 text-black bw-r leading-[20px]">
              {item.sub}
            </span>
          )}
        </div>
      ))}
    </motion.div>
  </motion.div>
);

export default function IMPScrollF() {
  const susArray = [
    {
      id: 1,
      title1: "Total Solar Installed",
      v1: "18",
      u1: "MWp",
      title2: "LED Implementation",
      v2: "100",
      u2: "%",
      title3: "Emissions Reduced",
      v3: "20,476.80",
      u3: "tCO₂e",
      imgsrc: "/sustainability/scroll/ite1.jpg",
    },
    {
      id: 2,
      title1: "Water Recycled",
      v1: "100",
      u1: "%",
      title2: "Parks with RWH systems",
      v2: "100",
      u2: "%",
      imgsrc: "/sustainability/scroll/ite4.jpg",
    },
    {
      id: 3,
      title1: "Employees trained and sensitised on conduct and ethics",
      v1: "100",
      u1: "%",
      sub3: "(Ethical Business Practices, Code of Conduct, and Cyber Security/POSH)",
      title2: "People impacted through CSR programmes",
      v2: "3000",
      u2: "+",
      imgsrc: "/sustainability/scroll/ite3.jpg",
    },
    {
      id: 4,
      title1: "Developments Built to IGBC/LEED Standards",
      v1: "100",
      u1: "%",
      title2: "Major non-compliance incidents in EHS",
      v2: "0",
      // u2: "",
      title3: "ESG policy adoption",
      v3: "100",
      u3: "%",
      imgsrc: "/sustainability/scroll/ite2.jpg",
    },
  ];

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end end"],
  });

  return (
    // <ReactLenis root>
    <div className="xl:!flex !hidden flex-col gap-0 relative">
      <div className="flex w-full h-full">
        <h3 className="flex flex-col">
          <span className="md64m">Impact</span>
          <span className="md64r flex gap-[10px] xl:gap-[17px] items-end">
            <span>So Far</span>
            <img
              className="abstract_sustian_svg xl:mb-[5px]"
              src="/abstract_pattern_sustain.png"
              alt="Abstract Gradient"
            />
          </span>
        </h3>
      </div>
      <div
        ref={containerRef}
        className="relative bg-white"
        style={{ height: `${(susArray.length - 1) * 150}vh` }}
      >
        <div className="sticky top-0 h-screen flex items-center gap-10 lg:gap-20 justify-center overflow-hidden">
          {susArray.map((item, i) => {
            const total = susArray.length;
            const start = i / total;
            const mid = (i + 0.5) / total;
            const end = (i + 1) / total;
            const isLast = i === total - 1;

            // Image fade in/out
            const imgOp = useTransform(
              scrollYProgress,
              [start, mid, end],
              isLast ? [0, 1, 1] : [0, 1, 0]
            );

            // Text slide Y + fade
            const textY = useTransform(
              scrollYProgress,
              [start, mid, end],
              isLast ? ["50%", "0%", "0%"] : ["50%", "0%", "-50%"]
            );
            const textOp = useTransform(
              scrollYProgress,
              [start, mid, end],
              isLast ? [0, 1, 1] : [0, 1, 0]
            );

            return (
              <motion.div
                key={item.id}
                className="absolute inset-0 flex items-center justify-center"
              >
                <SusCard
                  {...item}
                  imgOp={imgOp}
                  textY={textY}
                  textOp={textOp}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
    // </ReactLenis>
  );
}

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
//

// "use client";
// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { ReactLenis } from "lenis/react";

// // ----- Card -----
// const SusCard = ({
//   title1,
//   v1,
//   u1,
//   title2,
//   v2,
//   u2,
//   title3,
//   v3,
//   u3,
//   imgsrc,
// }) => (
//   <div className="flex xl:flex-row flex-col w-full gap-10">
//     <div className="xl:w-1/2">
//       <img className="w-full" src={imgsrc} alt="Solar Panels" />
//     </div>
//     <div className="xl:w-1/2 justify-between md:gap-20 gap-10 grid md:grid-cols-2">
//       {[
//         { title: title1, v: v1, u: u1 },
//         { title: title2, v: v2, u: u2 },
//         { title: title3, v: v3, u: u3 },
//       ].map((item, i) => (
//         <div key={i} className="flex flex-col gap-1">
//           <p className="text-[20px] leading-[30px] border-b border-[#D0D0D0]">
//             {item.title}
//           </p>
//           <span className="flex gap-3 items-center">
//             <span className="bw-sb text-[48px] leading-[40px] md:text-[76px] md:leading-[69px] txt_gradient_sustain">
//               {item.v}
//             </span>
//             <span className="md:text-[56px] text-[24px] leading-[34px] md:leading-[66px]">
//               {item.u}
//             </span>
//           </span>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// export default function IMPScrollF() {
//   const susArray = [
//     {
//       id: 1,
//       title1: "Total Solar Installed",
//       v1: "14",
//       u1: "MWp",
//       title2: "LED Implementation",
//       v2: "100",
//       u2: "%",
//       title3: "Emissions Reduced",
//       v3: "100",
//       imgsrc: "/sustainability/scroll/ite1.jpg",
//       u3: "tCO2",
//     },
//     {
//       id: 2,
//       title1: "Total Solar Installed",
//       v1: "14",
//       u1: "MWp",
//       title2: "LED Implementation",
//       v2: "100",
//       u2: "%",
//       title3: "Emissions Reduced",
//       v3: "100",
//       imgsrc: "/sustainability/scroll/ite2.jpg",
//       u3: "tCO2",
//     },
//     {
//       id: 3,
//       title1: "Total Solar Installed",
//       v1: "14",
//       u1: "MWp",
//       title2: "LED Implementation",
//       v2: "100",
//       u2: "%",
//       title3: "Emissions Reduced",
//       v3: "100",
//       imgsrc: "/sustainability/scroll/ite3.jpg",
//       u3: "tCO2",
//     },
//     {
//       id: 4,
//       title1: "Total Solar Installed",
//       v1: "14",
//       u1: "MWp",
//       title2: "LED Implementation",
//       v2: "100",
//       u2: "%",
//       title3: "Emissions Reduced",
//       v3: "100",
//       imgsrc: "/sustainability/scroll/ite4.jpg",
//       u3: "tCO2",
//     },
//   ];

//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 0.9", "end end"],
//   });

//   return (
//     <ReactLenis root>
//       <div className="flex flex-col gap-20 relative">
//         <div
//           ref={containerRef}
//           className="relative bg-white"
//           style={{ height: `${(susArray.length - 1) * 150}vh` }}
//         >
//           {/* Sticky viewport */}
//           <div className="sticky top-0 h-screen flex items-center gap-10 lg:gap-20 justify-center overflow-hidden">
//             {/* ✅ Heading remains static */}
//             <div className="flex w-full h-full">
//               <h3 className="flex flex-col">
//                 <span className="md64m">Impact</span>
//                 <span className="md64r flex gap-[10px] xl:gap-[17px]">
//                   <span>So Far</span>
//                   <img src="/abstract_pattern_sustain.png" alt="Abstract Gradient" />
//                 </span>
//               </h3>
//             </div>

//             {/* ✅ Cards fade only */}
//             {susArray.map((item, i) => {
//               const total = susArray.length;
//               const start = i / total;
//               const mid = (i + 0.5) / total;
//               const end = (i + 1) / total;
//               const isLast = i === total - 1;

//               const opacity = useTransform(
//                 scrollYProgress,
//                 [start, mid, end],
//                 isLast ? [0, 1, 1] : [0, 1, 0]
//               );

//               return (
//                 <motion.div
//                   key={item.id}
//                   style={{ opacity }}
//                   className="absolute mt-40 inset-0 flex items-center justify-center"
//                 >
//                   <SusCard {...item} />
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </ReactLenis>
//   );
// }
