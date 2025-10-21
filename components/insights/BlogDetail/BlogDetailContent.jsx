// "use client";
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import BlogCard from "../InsightsContent/BlogCard";
// import RelatedBlogsMobile from "./RelatedBlogsMobile";
// import cmsApi from "@/src/lib/cmsApi";

// const BlogDetailContent = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [relatedBlogs, setRelatedBlogs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [relatedLoading, setRelatedLoading] = useState(true);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [direction, setDirection] = useState(1); // 1 for next, -1 for prev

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

//           const blogData = result.data;
//           if (blogData.categories && blogData.categories.length > 0) {
//             const categoryId = blogData.categories[0];
//             console.log("Fetching related blogs for category:", categoryId);
//             try {
//               const relatedResult = await cmsApi.getPosts({
//                 categories: categoryId,
//                 exclude: blogData.id,
//                 per_page: 6,
//                 _embed: true,
//               });

//               if (relatedResult.success) {
//                 console.log(
//                   "Related blogs fetched:",
//                   relatedResult.data?.length || 0,
//                   "blogs"
//                 );
//                 setRelatedBlogs(relatedResult.data || []);
//               } else {
//                 throw new Error(relatedResult.error);
//               }
//             } catch (relatedError) {
//               console.error("Error fetching related blogs:", relatedError);
//               await fetchLatestAsRelated(blogData.id);
//             }
//           } else {
//             console.log(
//               "No categories found for this blog, fetching latest blogs instead"
//             );
//             await fetchLatestAsRelated(blogData.id);
//           }
//         } else {
//           console.error("Blog not found:", result.error);
//         }
//       } catch (error) {
//         console.error("Error fetching blog:", error);
//       }
//       setLoading(false);
//       setRelatedLoading(false);
//     };

//     const fetchLatestAsRelated = async (excludeId) => {
//       try {
//         const latestResult = await cmsApi.getPosts({
//           exclude: excludeId,
//           per_page: 6,
//           _embed: true,
//         });

//         if (latestResult.success) {
//           console.log(
//             "Latest blogs fetched as related:",
//             latestResult.data?.length || 0,
//             "blogs"
//           );
//           setRelatedBlogs(latestResult.data || []);
//         } else {
//           console.error("Error fetching latest blogs:", latestResult.error);
//           setRelatedBlogs([]);
//         }
//       } catch (error) {
//         console.error("Error fetching latest blogs:", error);
//         setRelatedBlogs([]);
//       }
//     };

//     if (slug) {
//       fetchBlog();
//     }
//   }, [slug]);

//   const getContent = () => {
//     // Handle different content structures based on content type
//     if (blog?.contentType === "press_release") {
//       // For press releases, construct content from pr_sub_heading array
//       if (blog.acf?.pr_sub_heading && Array.isArray(blog.acf.pr_sub_heading)) {
//         return blog.acf.pr_sub_heading
//           .map((item) => {
//             let content = "";
//             if (item.pr_heading && item.pr_heading.trim() !== "") {
//               content += `<h3 class="text-[24px] md:text-[28px] font-bold text-black mb-[20px] mt-[30px] bw-b">${item.pr_heading}</h3>`;
//             }
//             if (item.pr_description) {
//               content += item.pr_description; // This already contains HTML
//             }
//             return content;
//           })
//           .join("");
//       }
//     } else if (blog?.contentType === "news") {
//       // For news, use news_description from ACF
//       if (blog.acf?.news_description) {
//         let content = `<div class="news-content">`;
//         content += `<p class="text-[18px] leading-[1.6] text-gray-800 mb-[20px] bw-r">${blog.acf.news_description}</p>`;

//         // Add external link if available
//         if (blog.acf?.news_link) {
//           content += `<div class="mt-[30px] pt-[20px] border-t border-gray-200">`;
//           content += `<a href="${blog.acf.news_link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-[24px] py-[12px] bg-black text-white font-medium rounded hover:bg-gray-800 transition-colors duration-300 bw-m">`;
//           content += `Read Full Article`;
//           content += `<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">`;
//           content += `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />`;
//           content += `</svg>`;
//           content += `</a>`;
//           content += `</div>`;
//         }

//         content += `</div>`;
//         return content;
//       }
//     } else if (blog?.contentType === "event") {
//       // For events, use event_description from ACF
//       if (blog.acf?.event_description) {
//         let content = `<div class="event-content">`;
//         content += `<p class="text-[18px] leading-[1.6] text-gray-800 mb-[20px] bw-r">${blog.acf.event_description}</p>`;

//         // Add event details if available
//         if (blog.acf?.event_date) {
//           content += `<div class="mt-[30px] pt-[20px] border-t border-gray-200">`;
//           content += `<h4 class="text-[18px] font-medium text-black mb-[10px] bw-m">Event Details:</h4>`;
//           content += `<p class="text-gray-700 bw-r"><strong>Date:</strong> ${blog.acf.event_date}</p>`;
//           if (blog.acf?.event_time) {
//             content += `<p class="text-gray-700 bw-r"><strong>Time:</strong> ${blog.acf.event_time}</p>`;
//           }
//           if (blog.acf?.event_location) {
//             content += `<p class="text-gray-700 bw-r"><strong>Location:</strong> ${blog.acf.event_location}</p>`;
//           }
//           content += `</div>`;
//         }

//         content += `</div>`;
//         return content;
//       }
//     }

//     // Default handling for posts (blogs, white papers) and fallback
//     if (typeof blog?.content === "object") {
//       return blog.content.rendered || blog.content;
//     }
//     return blog?.content || "";
//   };

//   // Process CMS HTML: move any ul/ol out of headings and mark lists for styling
//   const processContentHtml = (html) => {
//     if (!html) return "";
//     try {
//       const wrapper = document.createElement("div");
//       wrapper.innerHTML = html;

//       // Helper: remove leading number/bullet from the first text node in a DOM subtree
//       const stripLeadingMarker = (rootEl) => {
//         const walker = document.createTreeWalker(
//           rootEl,
//           NodeFilter.SHOW_TEXT,
//           null
//         );
//         const node = walker.nextNode();
//         if (!node) return;
//         const before = node.nodeValue || "";
//         const after = before
//           .replace(/^\s*\d{1,3}[\.)]\s+/, "")
//           .replace(/^\s*[\u2022\-]\s+/, "");
//         if (after !== before) node.nodeValue = after;
//       };

//       // Helper to convert consecutive numbered paragraphs (e.g., "1. Text") into an ordered list
//       const convertNumberedParagraphs = (container) => {
//         const children = Array.from(container.children);
//         let i = 0;
//         const numRegex = /^\s*(\d{1,3})[\.)]\s+/; // 1. or 1)
//         const bulletRegex = /^\s*[\u2022\-]\s+/; // • or -

//         while (i < children.length) {
//           const el = children[i];
//           if (
//             el.tagName === "P" &&
//             (numRegex.test(el.textContent || "") ||
//               bulletRegex.test(el.textContent || ""))
//           ) {
//             // Start collecting consecutive list paragraphs
//             const ol = document.createElement(
//               numRegex.test(el.textContent || "") ? "ol" : "ul"
//             );
//             ol.classList.add("styled-list");

//             let j = i;
//             let count = 0;
//             let nextNumber = 1;
//             while (j < children.length) {
//               const cand = children[j];
//               if (cand.tagName !== "P") break;
//               if (
//                 !(
//                   numRegex.test(cand.textContent || "") ||
//                   bulletRegex.test(cand.textContent || "")
//                 )
//               )
//                 break;

//               const li = document.createElement("li");
//               const pIndex = document.createElement("p");
//               pIndex.className = "list-index";
//               pIndex.textContent = numRegex.test(cand.textContent || "")
//                 ? String(nextNumber)
//                 : "•";

//               const pBody = document.createElement("p");
//               pBody.className = "list-body";
//               pBody.innerHTML = cand.innerHTML; // preserve formatting
//               // Strip leading marker from first text node inside the body
//               stripLeadingMarker(pBody);

//               li.appendChild(pIndex);
//               li.appendChild(pBody);

//               ol.appendChild(li);
//               j++;
//               count++;
//               nextNumber++;
//             }

//             // Only convert when there are at least 2 items (to avoid false positives)
//             if (count >= 2) {
//               // Save nodes to remove before we mutate
//               const nodesToRemove = children.slice(i, i + count);

//               // Insert the list before the first numbered/bulleted paragraph
//               container.insertBefore(ol, children[i]);

//               // Remove the original paragraphs safely
//               nodesToRemove.forEach((node) => {
//                 if (node && node.parentNode === container) {
//                   container.removeChild(node);
//                 }
//               });

//               // Recompute after mutation
//               return convertNumberedParagraphs(container); // restart for container
//             }
//           }
//           i++;
//         }
//       };

//       // Add class to all lists for styling and normalize each li to have index and body paragraphs
//       wrapper.querySelectorAll("ol, ul").forEach((list) => {
//         list.classList.add("styled-list");
//         const isOrdered = list.tagName === "OL";
//         let num = 1;
//         list.querySelectorAll(":scope > li").forEach((li) => {
//           // If already normalized, sync index and continue
//           if (
//             li.querySelector(":scope > p.list-index") &&
//             li.querySelector(":scope > p.list-body")
//           ) {
//             if (isOrdered) {
//               li.querySelector(":scope > p.list-index").textContent =
//                 String(num);
//             }
//             num++;
//             return;
//           }
//           const originalHTML = li.innerHTML;
//           li.innerHTML = "";
//           const pIndex = document.createElement("p");
//           pIndex.className = "list-index";
//           pIndex.textContent = isOrdered ? String(num) : "•";
//           const pBody = document.createElement("p");
//           pBody.className = "list-body";
//           pBody.innerHTML = originalHTML;
//           stripLeadingMarker(pBody);
//           li.appendChild(pIndex);
//           li.appendChild(pBody);
//           num++;
//         });
//       });

//       // Remove standalone marker paragraphs like "1." or "1" or "•" that CMS may output
//       const isStandaloneMarker = (text) =>
//         /^(?:\d{1,3}[\.)]?|[\u2022\-])$/.test(text.trim());
//       wrapper.querySelectorAll("p").forEach((p) => {
//         if (isStandaloneMarker(p.textContent || "")) {
//           p.parentNode && p.parentNode.removeChild(p);
//         }
//       });

//       // Move lists out of headings and place after them
//       wrapper.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
//         const lists = heading.querySelectorAll("ol, ul");
//         if (lists.length) {
//           let insertAfter = heading;
//           lists.forEach((list) => {
//             list.classList.add("styled-list");
//             if (heading.parentNode) {
//               heading.parentNode.insertBefore(list, insertAfter.nextSibling);
//               insertAfter = list;
//             }
//           });
//         }
//         // Additionally, convert paragraphs following this heading inside same parent
//         if (heading.parentElement) {
//           convertNumberedParagraphs(heading.parentElement);
//         }
//       });

//       // Also run conversion for top-level containers
//       convertNumberedParagraphs(wrapper);
//       wrapper
//         .querySelectorAll("div, section")
//         .forEach((node) => convertNumberedParagraphs(node));

//       return wrapper.innerHTML;
//     } catch (err) {
//       console.error("Error processing content HTML:", err);
//       return html;
//     }
//   };

//   // Responsive blogs to show: 1 on mobile, 2 on md, 3 on lg
//   const getBlogsToShow = () => {
//     if (typeof window !== "undefined") {
//       if (window.innerWidth < 768) return 1; // Mobile
//       if (window.innerWidth < 1024) return 2; // Tablet
//       return 3; // Desktop
//     }
//     return 3; // Server-side default
//   };

//   const [blogsToShow, setBlogsToShow] = useState(3);

//   // Update blogsToShow on window resize
//   useEffect(() => {
//     const handleResize = () => {
//       setBlogsToShow(getBlogsToShow());
//     };

//     setBlogsToShow(getBlogsToShow());
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const maxSlide = Math.max(0, relatedBlogs.length - blogsToShow);
//   const showNavigation = relatedBlogs.length > blogsToShow;

//   const goToNextSlide = () => {
//     setDirection(1);
//     setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
//   };

//   const goToPrevSlide = () => {
//     setDirection(-1);
//     setCurrentSlide((prev) => Math.max(prev - 1, 0));
//   };

//   const getCurrentBlogs = () => {
//     return relatedBlogs.slice(currentSlide, currentSlide + blogsToShow);
//   };

//   if (loading) {
//     return (
//       <div className="w-full bg-white pb-[60px] md:pb-[80px] lg:pb-[100px]">
//         <div className="fix">
//           <div className="text-center">
//             <div className="bw-r text-[18px] text-[#666666]">
//               Loading content...
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!blog) {
//     return (
//       <div className="w-full bg-white pb-[60px] md:pb-[80px] lg:pb-[100px]">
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
//     <div className="w-full bg-white">
//       <div className="fix">
//         <div
//           className="blog-content mb-[30px]"
//           dangerouslySetInnerHTML={{ __html: processContentHtml(getContent()) }}
//         />

//         {relatedBlogs.length > 0 && (
//           <>
//             <div
//               className="contained-hr mt-[40px] mb-[60px]"
//               aria-hidden="true"
//             />
//             <div className="py-[45px] md:py-[45px] lg:pb-[70px]">
//               <div className="mb-[50px]">
//                 <div className="flex flex-col items-start">
//                   <span className="bw-m text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] text-[#101828]">
//                     Related
//                   </span>
//                   <div className="flex items-center gap-[10px]">
//                     <span className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] text-[#101828]">
//                       Blogs
//                     </span>
//                     <img
//                       src="/abstract_pattern.svg"
//                       alt="Abstract Pattern"
//                       className="w-[210px] h-[58px] m-0 p-0"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Mobile Slider */}
//               <RelatedBlogsMobile blogs={relatedBlogs} />

//               {/* Desktop/Tablet Grid - hidden on mobile */}
//               <div className="relative hidden md:block overflow-hidden">
//                 <div
//                   className="flex transition-transform duration-500 ease-out"
//                   style={{
//                     transform: `translateX(-${
//                       currentSlide * (100 / blogsToShow)
//                     }%)`,
//                   }}
//                 >
//                   {relatedBlogs.map((relatedBlog) => (
//                     <div
//                       key={relatedBlog.id}
//                       className="flex-shrink-0 pr-[30px]"
//                       style={{ width: `${100 / blogsToShow}%` }}
//                     >
//                       <BlogCard blog={relatedBlog} activeTab="Blogs" />
//                     </div>
//                   ))}
//                 </div>
//                 {showNavigation && (
//                   <div className="flex items-center justify-end md:justify-start gap-[3px] mt-[0px] md:mt-[10px]">
//                     <button
//                       onClick={goToPrevSlide}
//                       className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
//                       disabled={currentSlide === 0}
//                       aria-label="Previous related blogs"
//                     >
//                       <img
//                         src="/arrowicon.svg"
//                         alt="Previous"
//                         className="w-[24px] h-[24px]"
//                       />
//                     </button>

//                     <button
//                       onClick={goToNextSlide}
//                       className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
//                       disabled={currentSlide >= maxSlide}
//                       aria-label="Next related blogs"
//                     >
//                       <img
//                         src="/arrowicon.svg"
//                         alt="Next"
//                         className="w-[24px] h-[24px] transform rotate-180"
//                       />
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </>
//         )}
//         {!relatedLoading && relatedBlogs.length === 0 && (
//           <>
//             <div
//               className="contained-hr dashed mt-[40px] mb-[60px]"
//               aria-hidden="true"
//             />
//             <div className="py-[45px] md:py-[45px]">
//               <div className="text-center">
//                 <h2 className="text-[24px] bw-r text-[#666666] mb-[20px]">
//                   No Related Blogs Found
//                 </h2>
//                 <p className="text-[16px] text-[#888888]">
//                   Check back later for more content.
//                 </p>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BlogDetailContent;
"use client";
import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import BlogCard from "../InsightsContent/BlogCard";
import RelatedBlogsMobile from "./RelatedBlogsMobile";
import cmsApi from "@/src/lib/cmsApi";

const BlogDetailContent = ({ slug }) => {
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [blogsToShow, setBlogsToShow] = useState(3);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        let result = null;
        let contentType = "post";

        result = await cmsApi.getPostBySlug(slug);
        if (!result.success || !result.data) {
          try {
            result = await cmsApi.getNewsBySlug(slug);
            contentType = result.success && result.data ? "news" : contentType;
          } catch (newsError) {
            console.log("News not found:", newsError);
          }
        }
        if (!result.success || !result.data) {
          try {
            result = await cmsApi.getEventBySlug(slug);
            contentType = result.success && result.data ? "event" : contentType;
          } catch (eventError) {
            console.log("Event not found:", eventError);
          }
        }

        if (result?.success && result.data) {
          setBlog({ ...result.data, contentType });
          const blogData = result.data;
          if (blogData.categories?.length > 0) {
            const categoryId = blogData.categories[0];
            try {
              const relatedResult = await cmsApi.getPosts({
                categories: categoryId,
                exclude: blogData.id,
                per_page: 6,
                _embed: true,
              });
              if (relatedResult.success) {
                setRelatedBlogs(relatedResult.data || []);
              } else {
                throw new Error(relatedResult.error);
              }
            } catch (relatedError) {
              console.error("Error fetching related blogs:", relatedError);
              await fetchLatestAsRelated(blogData.id);
            }
          } else {
            await fetchLatestAsRelated(blogData.id);
          }
        } else {
          console.error("Blog not found:", result?.error);
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
      }
      setLoading(false);
      setRelatedLoading(false);
    };

    const fetchLatestAsRelated = async (excludeId) => {
      try {
        const latestResult = await cmsApi.getPosts({
          exclude: excludeId,
          per_page: 6,
          _embed: true,
        });
        if (latestResult.success) {
          setRelatedBlogs(latestResult.data || []);
        } else {
          console.error("Error fetching latest blogs:", latestResult.error);
          setRelatedBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching latest blogs:", error);
        setRelatedBlogs([]);
      }
    };

    if (slug) fetchBlog();
  }, [slug]);

  const getContent = () => {
    if (blog?.contentType === "news" && blog.acf?.news_description) {
      let content = `<div class="news-content">${blog.acf.news_description}`;
      if (blog.acf?.news_link) {
        content += `<div><a href="${blog.acf.news_link}" target="_blank" rel="noopener noreferrer">Read Full Article</a></div>`;
      }
      content += `</div>`;
      return content;
    } else if (blog?.contentType === "event" && blog.acf?.event_description) {
      let content = `<div class="event-content">${blog.acf.event_description}`;
      if (blog.acf?.event_date) {
        content += `<div><h4>Event Details:</h4><p><strong>Date:</strong> ${blog.acf.event_date}</p>`;
        if (blog.acf?.event_time)
          content += `<p><strong>Time:</strong> ${blog.acf.event_time}</p>`;
        if (blog.acf?.event_location)
          content += `<p><strong>Location:</strong> ${blog.acf.event_location}</p>`;
        content += `</div>`;
      }
      content += `</div>`;
      return content;
    }

    return typeof blog?.content === "object"
      ? blog.content.rendered || blog.content
      : blog?.content || "";
  };

  const getBlogsToShow = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  useEffect(() => {
    const handleResize = () => setBlogsToShow(getBlogsToShow());
    setBlogsToShow(getBlogsToShow());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxSlide = Math.max(0, relatedBlogs.length - blogsToShow);
  const showNavigation = relatedBlogs.length > blogsToShow;

  const goToNextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  const currentBlogs = useMemo(
    () => relatedBlogs.slice(currentSlide, currentSlide + blogsToShow),
    [relatedBlogs, currentSlide, blogsToShow]
  );

  if (loading) {
    return (
      <div className="w-full bg-white pb-[60px] md:pb-[80px] lg:pb-[100px]">
        <div className="fix">
          <div className="text-center">
            <div className="bw-r text-[18px] text-[#666666]">
              Loading content...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="w-full bg-white pb-[60px] md:pb-[80px] lg:pb-[100px]">
        <div className="fix">
          <div className="text-center">
            <div className="bw-r text-[18px] text-[#666666]">
              Content not found
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      <div className="fix">
        <div
          className="blog-content mb-10"
          dangerouslySetInnerHTML={{ __html: getContent() }}
          aria-label="Blog post content"
        />
        {relatedBlogs.length > 0 && (
          <>
            <div
              className="contained-hr mt-[40px] mb-[60px]"
              aria-hidden="true"
            />
            <div className="py-[45px] md:py-[45px] lg:pb-[70px]">
              <div className="mb-[50px]">
                <div className="flex flex-col items-start">
                  <span className="bw-m text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] text-[#101828]">
                    Related
                  </span>
                  <div className="flex items-center gap-[10px]">
                    <span className="bw-r text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px] text-[#101828]">
                      Blogs
                    </span>
                    <img
                      src="/abstract_pattern.svg"
                      alt="Abstract Pattern"
                      className="abstract_svg"
                    />
                  </div>
                </div>
              </div>
              <RelatedBlogsMobile blogs={relatedBlogs} />
              <div className="relative hidden md:block overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${
                      currentSlide * (100 / blogsToShow)
                    }%)`,
                  }}
                >
                  {relatedBlogs.map((relatedBlog) => (
                    <div
                      key={relatedBlog.id}
                      className="flex-shrink-0 pr-[30px]"
                      style={{ width: `${100 / blogsToShow}%` }}
                    >
                      <BlogCard blog={relatedBlog} activeTab="Blogs" />
                    </div>
                  ))}
                </div>
                {showNavigation && (
                  <div className="flex items-center justify-end md:justify-start gap-[3px] mt-[10px]">
                    <button
                      onClick={goToPrevSlide}
                      className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={currentSlide === 0}
                      aria-label="Previous related blogs"
                    >
                      <Image
                        src="/arrowicon.svg"
                        alt="Previous"
                        width={24}
                        height={24}
                      />
                    </button>
                    <button
                      onClick={goToNextSlide}
                      className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={currentSlide >= maxSlide}
                      aria-label="Next related blogs"
                    >
                      <Image
                        src="/arrowicon.svg"
                        alt="Next"
                        width={24}
                        height={24}
                        className="transform rotate-180"
                      />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
        {!relatedLoading && relatedBlogs.length === 0 && (
          <>
            <div
              className="contained-hr dashed mt-[40px] mb-[60px]"
              aria-hidden="true"
            />
            <div className="py-[45px] md:py-[45px]">
              <div className="text-center">
                <h2 className="text-[24px] bw-r text-[#666666] mb-[20px]">
                  No Related Blogs Found
                </h2>
                <p className="text-[16px] text-[#888888]">
                  Check back later for more content.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BlogDetailContent;
