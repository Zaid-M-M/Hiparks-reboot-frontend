
"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const VidSec = ({ career_sec8_video = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (career_sec8_video.length) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [career_sec8_video]);

  if (!career_sec8_video.length) return null;

  const activeVideo = career_sec8_video[activeIndex];
  const sidebarVideos = career_sec8_video.filter((_, i) => i !== activeIndex);

  return (
    <div
      data-prevent-lenis
      className="flex xl:flex-row flex-col gap-4 scroll-mt-20"
    >
      {/* Big active video */}
      <div className="flex-1 scroll-mt-20" id="active">
        {loading ? (
          <div className="w-full h-[220px] xl:h-[380px] 1440:h-[430px] bg-gray-800 animate-pulse" />
        ) : (
          <iframe
            className="w-full h-[220px] xl:h-[380px] 1440:h-[430px]"
            src={activeVideo.career_testimonial_video_url}
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Active Video"
          />
        )}
      </div>

      {/* Sidebar wrapper */}
      <div className="flex-[0.7] relative 1440:h-[600px] 1440:max-h-[600px] xl:max-h-[550px] max-h-[400px] vidsec-sidebar scroll-mt-20">
        <div className="gradscroll overflow-y-auto xl:overflow-y-scroll relative flex flex-col gap-3 xl:gap-7 h-full pr-2 1440:h-[600px] 1440:max-h-[600px] xl:max-h-[550px] max-h-[400px] scroll-mt-20">
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-4 min-h-10 border bg-gray-700/40 backdrop-blur-[27px] animate-pulse flex-shrink-0"
              >
                <div className="w-[50%] h-16 bg-gray-600" />
                <div className="flex-1 h-4 bg-gray-600" />
              </div>
            ))
            : sidebarVideos.map((video, idx) => (
              <Link
                href="#active"
                key={idx}
                onClick={() =>
                  setActiveIndex(career_sec8_video.indexOf(video))
                }
              >
                <motion.div
                  initial={{
                    borderImageSource:
                      "linear-gradient(45deg, #ffffff60, #ffffff20)",
                  }}
                  animate={{
                    borderImageSource:
                      "linear-gradient(45deg, #ffffff60, #ffffff20)",
                  }}
                  whileHover={{
                    borderImageSource:
                      "linear-gradient(to right, #8f53a1, #f47922)",
                  }}
                  transition={{ duration: 0.5 }}
                  className="relative bg-[#ffffff24] flex group items-center gap-3 xl:gap-6 p-3 xl:p-6 min-h-[120px] xl:min-h-[178px] border border-white backdrop-blur-[27px] cursor-pointer flex-shrink-0 overflow-hidden"
                  style={{ borderImageSlice: 2 }}
                >
                  <div className="relative h-[100px] xl:h-[133px] min-w-[55%] max-w-[55%] xl:max-w-[45%] xl:min-w-[45%]">
                    <img
                      src={video.career_thumbnail_image}
                      alt={video.career_testimonial_title}
                      className="w-full h-full object-cover"
                    />
                    <img src="/culture/CTA.svg" alt="CTA" className="absolute bottom-2 right-2" />
                  </div>
                  <div
                    className="flex-1 text-[14px] xl:text-[20px] bw-sb text-white
        bg-gradient-to-r from-[#8f53a1] to-[#f47922] bg-clip-text
        transition-all duration-500
        group-hover:bg-clip-text group-hover:text-transparent"
                  >
                    {video.career_testimonial_title}
                  </div>
                </motion.div>
              </Link>
            ))}
        </div>

        {/* Gradient overlay fixed at bottom */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-14 bg-gradient-to-t from-black to-transparent z-50" />
      </div>
    </div>
  );
};

export default VidSec;

// "use client";
// import React, { useState } from "react";

// const VidSec = ({ career_sec8_video = [] }) => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   if (!career_sec8_video.length) return null;

//   const activeVideo = career_sec8_video[activeIndex];
//   const sidebarVideos = career_sec8_video.filter((_, i) => i !== activeIndex);

//   return (
//     <>
//       {/* ================= DESKTOP ================= */}
//       <div data-prevent-lenis className="hidden xl:flex flex-row gap-4">
//         {/* Big active video */}
//         <div className="flex-1">
//           <iframe
//             className="w-full h-[220px] xl:h-[450px] 1440:h-[530px]"
//             src={activeVideo.career_testimonial_video_url}
//             frameBorder="0"
//             allow="autoplay; fullscreen"
//             allowFullScreen
//             title="Active Video"
//           />
//         </div>

//         {/* Sidebar wrapper */}
//         <div className="flex-[0.4] relative 1440:h-[600px] 1440:max-h-[600px] xl:max-h-[550px] max-h-[400px] vidsec-sidebar">
//           {/* Scrollable sidebar */}
//           <div className="gradscroll overflow-y-scroll relative flex flex-col gap-2 h-full pr-2">
//             {sidebarVideos.map((video, idx) => (
//               <div
//                 key={idx}
//                 className="flex group items-center gap-2 p-4 min-h-10 border bg-white/24 backdrop-blur-[27px] cursor-pointer border-gray-400 hover:border-gray-300 flex-shrink-0"
//                 onClick={() => setActiveIndex(career_sec8_video.indexOf(video))}
//               >
//                 <img
//                   src={video.career_thumbnail_image}
//                   alt={video.career_testimonial_title}
//                   className="w-[50%] object-cover"
//                 />
//                 <div
//                   className="flex-1 text-[14px] bw-sb text-white
//                   bg-gradient-to-r from-[#8f53a1] to-[#f47922] bg-clip-text
//                   transition-all duration-500
//                   group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#8f53a1] group-hover:to-[#f47922]"
//                 >
//                   {video.career_testimonial_title}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Gradient overlay fixed at bottom */}
//           <div className="pointer-events-none absolute bottom-0 left-0 w-full h-14 bg-gradient-to-t from-black to-transparent z-50" />
//         </div>
//       </div>

//       {/* ================= MOBILE ================= */}
//       <MobileVidSec
//         videos={career_sec8_video}
//         activeIndex={activeIndex}
//         setActiveIndex={setActiveIndex}
//       />
//     </>
//   );
// };

// /* 🔹 Separate Mobile Component */
// const MobileVidSec = ({ videos, activeIndex, setActiveIndex }) => {
//   const activeVideo = videos[activeIndex];

//   return (
//     <div className="flex flex-col gap-0 xl:hidden">
//       {/* Active video */}
//       <div className="w-full">
//         <iframe
//           className="w-full h-[220px] sm:h-[280px]"
//           src={activeVideo.career_testimonial_video_url}
//           frameBorder="0"
//           allow="autoplay; fullscreen"
//           allowFullScreen
//           title="Active Video Mobile"
//         />
//       </div>

//       {/* Thumbnails below (horizontal scroll for mobile) */}
//       <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
//         {videos.map((video, idx) => (
//           <div
//             key={idx}
//             onClick={() => setActiveIndex(idx)}
//             className={`min-w-[60%] sm:min-w-[45%] flex-shrink-0 rounded-md overflow-hidden border
//               ${idx === activeIndex ? "border-[#f47922]" : "border-gray-400"}
//               bg-white/20 backdrop-blur-md cursor-pointer`}
//           >
//             <img
//               src={video.career_thumbnail_image}
//               alt={video.career_testimonial_title}
//               className="w-full h-[150px] object-cover"
//             />
//             <div className="p-2 text-sm text-white font-semibold text-center">
//               {video.career_testimonial_title}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default VidSec;
