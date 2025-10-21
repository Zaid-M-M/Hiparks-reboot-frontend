// "use client";
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import cmsApi from "@/src/lib/cmsApi";
// import Breadcrumbs from "@/components/global/Breadcrumbs";

// const BlogDetailHero = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         // Try fetching from different endpoints in priority order
//         let result = null;
//         let contentType = "post";

//         // First try posts (blogs, white papers)
//         result = await cmsApi.getPostBySlug(slug);
//         if (result.success && result.data) {
//           contentType = "post";
//         } else {
//           // Try press releases
//           result = await cmsApi.getPressReleaseBySlug(slug);
//           if (result.success && result.data) {
//             contentType = "press_release";
//           } else {
//             // Try news
//             try {
//               result = await cmsApi.getNewsBySlug(slug);
//               if (result.success && result.data) {
//                 contentType = "news";
//               }
//             } catch (newsError) {
//               console.log("News not found:", newsError);
//             }

//             // Try events
//             if (!result || !result.success || !result.data) {
//               try {
//                 result = await cmsApi.getEventBySlug(slug);
//                 if (result.success && result.data) {
//                   contentType = "event";
//                 }
//               } catch (eventError) {
//                 console.log("Event not found:", eventError);
//               }
//             }
//           }
//         }

//         if (result && result.success && result.data) {
//           setBlog({ ...result.data, contentType }); // Add content type to blog object
//         } else {
//           console.error("Content not found");
//         }
//       } catch (error) {
//         console.error("Error fetching content:", error);
//       }
//       setLoading(false);
//     };

//     if (slug) {
//       fetchBlog();
//     }
//   }, [slug]);

//   // Get image URL
//   const getImageUrl = () => {
//     // Handle different content types
//     if (blog?.contentType === "news" && blog.acf?.news_image) {
//       return blog.acf.news_image;
//     } else if (blog?.contentType === "press_release" && blog.acf?.pr_image) {
//       return blog.acf.pr_image;
//     } else if (blog?.contentType === "event" && blog.acf?.feature_image) {
//       return blog.acf.feature_image;
//     }

//     return cmsApi.getFeaturedImage(blog) || "/hero.png";
//   };

//   // Helper function to decode HTML entities
//   const decodeHtmlEntities = (text) => {
//     if (!text) return "";
//     if (typeof window !== "undefined") {
//       const textArea = document.createElement("textarea");
//       textArea.innerHTML = text;
//       return textArea.value;
//     }
//     return text
//       .replace(/&amp;/g, "&")
//       .replace(/&lt;/g, "<")
//       .replace(/&gt;/g, ">")
//       .replace(/&quot;/g, '"')
//       .replace(/&#39;/g, "'")
//       .replace(/&#8217;/g, "'")
//       .replace(/&#8220;/g, '"')
//       .replace(/&#8221;/g, '"')
//       .replace(/&#8211;/g, "–")
//       .replace(/&#8212;/g, "—")
//       .replace(/&nbsp;/g, " ");
//   };

//   // Helper function to strip HTML tags and decode entities
//   const stripHtmlAndDecode = (text) => {
//     if (!text) return "";
//     let stripped = text.replace(/<[^>]*>/g, "");
//     return decodeHtmlEntities(stripped);
//   };

//   // Get title
//   const getTitle = () => {
//     let title = "";
//     if (typeof blog?.title === "object") {
//       title = blog.title.rendered || blog.title;
//     } else {
//       title = blog?.title || "";
//     }
//     return stripHtmlAndDecode(title);
//   };

//   // Get publish date
//   const getPublishDate = () => {
//     // Handle different content types
//     if (
//       blog?.contentType === "news" &&
//       blog.acf?.publish_date &&
//       blog.acf?.publish_month &&
//       blog.acf?.publish_year
//     ) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     } else if (
//       blog?.contentType === "press_release" &&
//       blog.acf?.publish_date &&
//       blog.acf?.publish_month &&
//       blog.acf?.publish_year
//     ) {
//       return `${blog.acf.publish_date} ${blog.acf.publish_month} ${blog.acf.publish_year}`;
//     }

//     return cmsApi.getFormattedDate(blog);
//   };

//   if (loading) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">Loading...</div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">
//               Content not found
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full pt-[45px] pb-0 md:pt-[45px] md:pb-0 bg-white">
//       <div className="fix">
//         {/* Breadcrumb */}
//         <div className="mb-0">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: "Blog", href: "/insights" },
//             ]}
//             color="#000000"
//           />
//         </div>

//         {/* Title with Abstract Pattern */}
//         <div className="mt-[15px] mb-[50px]">
//           {(() => {
//             const titleText = getTitle();
//             const words = titleText ? titleText.trim().split(/\s+/) : [];
//             const splitIndex = Math.floor(words.length / 2);
//             const firstPart = words.slice(0, splitIndex).join(" ");
//             const secondPart = words.slice(splitIndex).join(" ");
//             return (
//               <div>
//                 <h1 className="mb-[20px] text-[#000000]">
//                   <span className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px]">
//                     {firstPart}
//                     {firstPart && secondPart ? " " : ""}
//                   </span>
//                   <span className="bw-m text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px]">
//                     {secondPart}
//                   </span>
//                 </h1>
//                 <img
//                   src="/abstract_pattern.svg"
//                   alt="Abstract Pattern"
//                   className="w-[210px] h-[58px] m-0 p-0"
//                 />
//               </div>
//             );
//           })()}
//         </div>

//         {/* Hero Image */}
//         <div className="w-full overflow-hidden mb-[45px] md:mb-[125px]">
//           <Image
//             src={getImageUrl()}
//             alt={getTitle()}
//             width={1920}
//             height={1080}
//             sizes="100vw"
//             className="w-full h-auto"
//             onError={(e) => {
//               e.currentTarget.src = "/hero.png";
//             }}
//             priority
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetailHero;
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
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import cmsApi from "@/src/lib/cmsApi";
// import Breadcrumbs from "@/components/global/Breadcrumbs";

// const BlogDetailHero = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         let result = null;
//         let contentType = "post";

//         // Try posts first
//         result = await cmsApi.getPostBySlug(slug);
//         if (result.success && result.data) {
//           contentType = "post";
//         } else {
//           // Try press releases
//           result = await cmsApi.getPressReleaseBySlug(slug);
//           if (result.success && result.data) {
//             contentType = "press_release";
//           } else {
//             // Try news
//             try {
//               result = await cmsApi.getNewsBySlug(slug);
//               if (result.success && result.data) {
//                 contentType = "news";
//               }
//             } catch (newsError) {
//               console.log("News not found:", newsError);
//             }

//             // Try events
//             if (!result || !result.success || !result.data) {
//               try {
//                 result = await cmsApi.getEventBySlug(slug);
//                 if (result.success && result.data) {
//                   contentType = "event";
//                 }
//               } catch (eventError) {
//                 console.log("Event not found:", eventError);
//               }
//             }
//           }
//         }

//         if (result && result.success && result.data) {
//           setBlog({ ...result.data, contentType });
//         } else {
//           console.error("Content not found");
//         }
//       } catch (error) {
//         console.error("Error fetching content:", error);
//       }
//       setLoading(false);
//     };

//     if (slug) {
//       fetchBlog();
//     }
//   }, [slug]);

//   const getImageUrl = () => {
//     if (blog?.contentType === "news" && blog.acf?.news_image) {
//       return blog.acf.news_image;
//     } else if (blog?.contentType === "press_release" && blog.acf?.pr_image) {
//       return blog.acf.pr_image;
//     } else if (blog?.contentType === "event" && blog.acf?.feature_image) {
//       return blog.acf.feature_image;
//     }

//     return cmsApi.getFeaturedImage(blog) || "/hero.png";
//   };

//   if (loading) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">Loading...</div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">
//               Content not found
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full pt-[45px] pb-0 md:pt-[45px] md:pb-0 bg-white">
//       <div className="fix">
//         {/* Breadcrumb */}
//         <div className="mb-0">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: "Blog", href: "/insights" },
//             ]}
//             color="#000000"
//           />
//         </div>

//         {/* Title with Abstract Pattern */}
//         <div className="mt-[15px] mb-[50px]">
//           <div>
//             <h1
//               className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px]
//               tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] mb-[20px] text-[#000000]"
//               dangerouslySetInnerHTML={{
//                 __html: blog?.title?.rendered || blog?.title || "",
//               }}
//             />
//             <img
//               src="/abstract_pattern.svg"
//               alt="Abstract Pattern"
//               className="w-[210px] h-[58px] m-0 p-0"
//             />
//           </div>
//         </div>

//         {/* Hero Image */}
//         <div className="w-full overflow-hidden mb-[45px] md:mb-[125px]">
//           <Image
//             src={getImageUrl()}
//             alt={blog?.title?.rendered || "Blog Image"}
//             width={1920}
//             height={1080}
//             sizes="100vw"
//             className="w-full h-auto"
//             onError={(e) => {
//               e.currentTarget.src = "/hero.png";
//             }}
//             priority
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetailHero;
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
// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import cmsApi from "@/src/lib/cmsApi";
// import Breadcrumbs from "@/components/global/Breadcrumbs";

// // Skeleton loader component
// const SkeletonLoader = ({
//   width = "100%",
//   height = "20px",
//   className = "",
// }) => (
//   <div
//     className={`bg-gray-200 animate-pulse rounded ${className}`}
//     style={{ width, height }}
//   />
// );

// const BlogDetailHero = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         let result = null;
//         let contentType = "post";

//         // Try posts first
//         result = await cmsApi.getPostBySlug(slug);
//         if (result.success && result.data) {
//           contentType = "post";
//         } else {
//           // Try press releases
//           result = await cmsApi.getPressReleaseBySlug(slug);
//           if (result.success && result.data) {
//             contentType = "press_release";
//           } else {
//             // Try news
//             try {
//               result = await cmsApi.getNewsBySlug(slug);
//               if (result.success && result.data) {
//                 contentType = "news";
//               }
//             } catch {}

//             // Try events
//             if (!result || !result.success || !result.data) {
//               try {
//                 result = await cmsApi.getEventBySlug(slug);
//                 if (result.success && result.data) {
//                   contentType = "event";
//                 }
//               } catch {}
//             }
//           }
//         }

//         if (result && result.success && result.data) {
//           setBlog({ ...result.data, contentType });
//         }
//       } catch (error) {
//         console.error("Error fetching content:", error);
//       }
//       setLoading(false);
//     };

//     if (slug) fetchBlog();
//   }, [slug]);

//   const getImageUrl = () => {
//     if (blog?.contentType === "news" && blog.acf?.news_image)
//       return blog.acf.news_image;
//     if (blog?.contentType === "press_release" && blog.acf?.pr_image)
//       return blog.acf.pr_image;
//     if (blog?.contentType === "event" && blog.acf?.feature_image)
//       return blog.acf.feature_image;
//     return cmsApi.getFeaturedImage(blog) || "/hero.png";
//   };

//   // Skeleton loader view
//   if (loading) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           {/* Breadcrumb skeleton */}
//           <SkeletonLoader className="h-[20px] w-1/4 mb-[15px]" />

//           {/* Title skeleton */}
//           <div className="mb-[20px]">
//             <SkeletonLoader className="h-[35px] w-3/5 mb-[10px]" />
//             <SkeletonLoader className="h-[35px] w-2/5" />
//           </div>

//           {/* Abstract pattern skeleton */}
//           <SkeletonLoader className="h-[58px] w-[210px] mb-[30px]" />

//           {/* Hero image skeleton */}
//           <SkeletonLoader className="w-full h-[400px] md:h-[600px] lg:h-[700px]" />
//         </div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="w-full pt-[102px] pb-[40px] md:pb-[60px] lg:pb-[80px] bg-white">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">
//               Content not found
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full pt-[45px] pb-0 md:pt-[45px] md:pb-0 bg-white">
//       <div className="fix">
//         {/* Breadcrumb */}
//         <div className="mb-0">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: "Blog", href: "/insights" },
//             ]}
//             color="#000000"
//           />
//         </div>

//         {/* Title with Abstract Pattern */}
//         <div className="mt-[15px] mb-[50px]">
//           <div>
//             <h1
//               className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px]
//               tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] mb-[20px] text-[#000000]"
//               dangerouslySetInnerHTML={{
//                 __html: blog?.title?.rendered || blog?.title || "",
//               }}
//             />
//             <img
//               src="/abstract_pattern.svg"
//               alt="Abstract Pattern"
//               className="w-[210px] h-[58px] m-0 p-0"
//             />
//           </div>
//         </div>

//         {/* Hero Image */}
//         <div className="w-full overflow-hidden mb-[45px] md:mb-[125px]">
//           <Image
//             src={getImageUrl()}
//             alt={blog?.title?.rendered || "Blog Image"}
//             width={1920}
//             height={1080}
//             sizes="100vw"
//             className="w-full h-auto"
//             onError={(e) => (e.currentTarget.src = "/hero.png")}
//             priority
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetailHero;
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
// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import cmsApi from "@/src/lib/cmsApi";
// import Breadcrumbs from "@/components/global/Breadcrumbs";

// // Skeleton loader component
// const SkeletonLoader = ({
//   width = "100%",
//   height = "20px",
//   className = "",
// }) => (
//   <div
//     className={`bg-gray-200 animate-pulse rounded ${className}`}
//     style={{ width, height }}
//   />
// );

// const BlogDetailHero = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         let result = null;
//         let contentType = "post";

//         result = await cmsApi.getPostBySlug(slug);
//         if (result.success && result.data) contentType = "post";
//         else {
//           result = await cmsApi.getPressReleaseBySlug(slug);
//           if (result.success && result.data) contentType = "press_release";
//           else {
//             try {
//               result = await cmsApi.getNewsBySlug(slug);
//               if (result.success && result.data) contentType = "news";
//             } catch {}
//             if (!result?.success || !result?.data) {
//               try {
//                 result = await cmsApi.getEventBySlug(slug);
//                 if (result.success && result.data) contentType = "event";
//               } catch {}
//             }
//           }
//         }

//         if (result?.success && result.data)
//           setBlog({ ...result.data, contentType });
//       } catch (error) {
//         console.error("Error fetching content:", error);
//       }
//       setLoading(false);
//     };

//     if (slug) fetchBlog();
//   }, [slug]);

//   const getImageUrl = () => {
//     if (blog?.contentType === "news" && blog.acf?.news_image)
//       return blog.acf.news_image;
//     if (blog?.contentType === "press_release" && blog.acf?.pr_image)
//       return blog.acf.pr_image;
//     if (blog?.contentType === "event" && blog.acf?.feature_image)
//       return blog.acf.feature_image;
//     return cmsApi.getFeaturedImage(blog) || "/hero.png";
//   };

//   // Skeleton loader matching layout
//   if (loading) {
//     return (
//       <div className="w-full pt-[45px] pb-[45px] bg-white">
//         <div className="fix">
//           {/* Breadcrumb Skeleton */}
//           <SkeletonLoader className="h-[20px] w-1/4 mb-[20px]" />

//           {/* Title Skeleton */}
//           <div className="mb-[20px] space-y-3">
//             <SkeletonLoader className="h-[56px] w-3/5" />
//             <SkeletonLoader className="h-[56px] w-2/5" />
//           </div>

//           {/* Abstract Pattern Skeleton */}
//           <SkeletonLoader className="h-[58px] w-[210px] mb-[50px]" />

//           {/* Hero Image Skeleton */}
//           <SkeletonLoader className="w-full h-[400px] md:h-[600px] lg:h-[700px]" />
//         </div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="w-full pt-[45px] pb-[45px] bg-white">
//         <div className="fix text-center">
//           <div className="bw-r text-[18px] text-[#666666]">
//             Content not found
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full pt-[45px] pb-0 bg-white">
//       <div className="fix">
//         {/* Breadcrumb */}
//         <div className="mb-0">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: "Blog", href: "/insights" },
//             ]}
//             color="#000000"
//           />
//         </div>

//         {/* Title with Abstract Pattern */}
//         <div className="mt-[15px] mb-[50px]">
//           <h1
//             className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px]
//             tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] mb-[20px] text-[#000000]"
//             dangerouslySetInnerHTML={{
//               __html: blog?.title?.rendered || blog?.title || "",
//             }}
//           />
//           <img
//             src="/abstract_pattern.svg"
//             alt="Abstract Pattern"
//             className="w-[210px] h-[58px] m-0 p-0"
//           />
//         </div>

//         {/* Hero Image */}
//         <div className="w-full overflow-hidden mb-[45px] md:mb-[125px]">
//           <Image
//             src={getImageUrl()}
//             alt={blog?.title?.rendered || "Blog Image"}
//             width={1920}
//             height={1080}
//             sizes="100vw"
//             className="w-full h-auto"
//             onError={(e) => (e.currentTarget.src = "/hero.png")}
//             priority
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetailHero;
"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import cmsApi from "@/src/lib/cmsApi";
import Breadcrumbs from "@/components/global/Breadcrumbs";

// Breathing skeleton component using Tailwind's animate-pulse
const BreathingSkeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 rounded animate-pulse ${className}`} />
);

const BlogDetailHero = ({ slug }) => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        let result = null;
        let contentType = "post";

        result = await cmsApi.getPostBySlug(slug);
        if (result.success && result.data) contentType = "post";
        else {
          result = await cmsApi.getPressReleaseBySlug(slug);
          if (result.success && result.data) contentType = "press_release";
          else {
            try {
              result = await cmsApi.getNewsBySlug(slug);
              if (result.success && result.data) contentType = "news";
            } catch {}
            if (!result?.success || !result?.data) {
              try {
                result = await cmsApi.getEventBySlug(slug);
                if (result.success && result.data) contentType = "event";
              } catch {}
            }
          }
        }

        if (result?.success && result.data) {
          setBlog({ ...result.data, contentType });
        }
      } catch (error) {
        console.error("Error fetching content:", error);
      }
      setLoading(false);
    };

    if (slug) fetchBlog();
  }, [slug]);

  const getImageUrl = () => {
    if (blog?.contentType === "news" && blog.acf?.news_image)
      return blog.acf.news_image;
    if (blog?.contentType === "press_release" && blog.acf?.pr_image)
      return blog.acf.pr_image;
    if (blog?.contentType === "event" && blog.acf?.feature_image)
      return blog.acf.feature_image;
    return cmsApi.getFeaturedImage(blog) || "/hero.png";
  };

  if (loading) {
    return (
      <div className="w-full pt-[45px] pb-0 bg-white">
        <div className="fix">
          {/* Breadcrumb Skeleton */}
          <div className="mb-0 flex items-center space-x-2">
            <BreathingSkeleton className="h-5 w-16" />
            <span className="text-gray-400">/</span>
            <BreathingSkeleton className="h-5 w-16" />
          </div>

          {/* Title and Abstract Pattern Skeleton */}
          <div className="mt-[15px] mb-[50px]">
            <BreathingSkeleton className="h-[66px] w-4/5 max-w-[800px] mb-5" />
            <BreathingSkeleton className="h-[58px] w-[210px]" />
          </div>

          {/* Hero Image Skeleton */}
          <BreathingSkeleton className="w-full h-[150px] md:h-[600px] lg:h-[700px] mb-[45px] md:mb-[125px]" />
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="w-full pt-[45px] pb-[45px] bg-white">
        <div className="fix text-center">
          <div className="bw-r text-[18px] text-[#666666]">
            Content not found
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-[45px] pb-0 bg-white">
      <div className="fix">
        {/* Breadcrumb */}
        <div className="mb-0">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/insights" },
            ]}
            color="#000000"
          />
        </div>

        {/* Title with Abstract Pattern */}
        <div className="mt-[15px] mb-[50px]">
          <h1
            className="bw-r text-[28px] leading-[36px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] 
            tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] mb-2 lg:mb-[20px] text-[#000000]"
            dangerouslySetInnerHTML={{
              __html: blog?.title?.rendered || blog?.title || "",
            }}
          />
          <img
            src="/abstract_pattern.svg"
            alt="Abstract Pattern"
            className="abstract_svg"
          />
        </div>

        {/* Hero Image */}
        <div className="w-full overflow-hidden mb-[45px] md:mb-[50px]">
          <Image
            src={getImageUrl()}
            alt={blog?.title?.rendered || "Blog Image"}
            width={1920}
            height={1080}
            sizes="100vw"
            className="w-full h-auto"
            onError={(e) => (e.currentTarget.src = "/hero.png")}
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default BlogDetailHero;
