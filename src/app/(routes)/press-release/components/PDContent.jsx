// "use client";
// import React, { useState, useEffect, useMemo } from "react";
// import Image from "next/image";
// import cmsApi from "@/src/lib/cmsApi";
// import BlogCard from "@/components/insights/InsightsContent/BlogCard";
// import RelatedBlogsMobile from "@/components/insights/BlogDetail/RelatedBlogsMobile";

// const PDContent = ({ slug }) => {
//   const [blog, setBlog] = useState(null);
//   const [relatedBlogs, setRelatedBlogs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [relatedLoading, setRelatedLoading] = useState(true);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [blogsToShow, setBlogsToShow] = useState(3);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         let result = null;
//         let contentType = "post";

//         result = await cmsApi.getPostBySlug(slug);
//         if (!result.success || !result.data) {
//           try {
//             result = await cmsApi.getNewsBySlug(slug);
//             contentType = result.success && result.data ? "news" : contentType;
//           } catch (newsError) {
//             console.log("News not found:", newsError);
//           }
//         }
//         if (!result.success || !result.data) {
//           try {
//             result = await cmsApi.getEventBySlug(slug);
//             contentType = result.success && result.data ? "event" : contentType;
//           } catch (eventError) {
//             console.log("Event not found:", eventError);
//           }
//         }

//         if (result?.success && result.data) {
//           setBlog({ ...result.data, contentType });
//           const blogData = result.data;
//           if (blogData.categories?.length > 0) {
//             const categoryId = blogData.categories[0];
//             try {
//               const relatedResult = await cmsApi.getPosts({
//                 categories: categoryId,
//                 exclude: blogData.id,
//                 per_page: 6,
//                 _embed: true,
//               });
//               if (relatedResult.success) {
//                 setRelatedBlogs(relatedResult.data || []);
//               } else {
//                 throw new Error(relatedResult.error);
//               }
//             } catch (relatedError) {
//               console.error("Error fetching related blogs:", relatedError);
//               await fetchLatestAsRelated(blogData.id);
//             }
//           } else {
//             await fetchLatestAsRelated(blogData.id);
//           }
//         } else {
//           console.error("Blog not found:", result?.error);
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

//     if (slug) fetchBlog();
//   }, [slug]);

//   const getContent = () => {
//     if (blog?.contentType === "news" && blog.acf?.news_description) {
//       let content = `<div class="news-content">${blog.acf.news_description}`;
//       if (blog.acf?.news_link) {
//         content += `<div><a href="${blog.acf.news_link}" target="_blank" rel="noopener noreferrer">Read Full Article</a></div>`;
//       }
//       content += `</div>`;
//       return content;
//     } else if (blog?.contentType === "event" && blog.acf?.event_description) {
//       let content = `<div class="event-content">${blog.acf.event_description}`;
//       if (blog.acf?.event_date) {
//         content += `<div><h4>Event Details:</h4><p><strong>Date:</strong> ${blog.acf.event_date}</p>`;
//         if (blog.acf?.event_time)
//           content += `<p><strong>Time:</strong> ${blog.acf.event_time}</p>`;
//         if (blog.acf?.event_location)
//           content += `<p><strong>Location:</strong> ${blog.acf.event_location}</p>`;
//         content += `</div>`;
//       }
//       content += `</div>`;
//       return content;
//     }

//     return typeof blog?.content === "object"
//       ? blog.content.rendered || blog.content
//       : blog?.content || "";
//   };

//   const getBlogsToShow = () => {
//     if (typeof window === "undefined") return 3;
//     if (window.innerWidth < 768) return 1;
//     if (window.innerWidth < 1024) return 2;
//     return 3;
//   };

//   useEffect(() => {
//     const handleResize = () => setBlogsToShow(getBlogsToShow());
//     setBlogsToShow(getBlogsToShow());
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const maxSlide = Math.max(0, relatedBlogs.length - blogsToShow);
//   const showNavigation = relatedBlogs.length > blogsToShow;

//   const goToNextSlide = () => {
//     setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
//   };

//   const goToPrevSlide = () => {
//     setCurrentSlide((prev) => Math.max(prev - 1, 0));
//   };

//   const currentBlogs = useMemo(
//     () => relatedBlogs.slice(currentSlide, currentSlide + blogsToShow),
//     [relatedBlogs, currentSlide, blogsToShow]
//   );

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
//           className="blog-content mb-10"
//           dangerouslySetInnerHTML={{ __html: getContent() }}
//           aria-label="Blog post content"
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
//                       className="abstract_svg"
//                     />
//                   </div>
//                 </div>
//               </div>
//               <RelatedBlogsMobile blogs={relatedBlogs} />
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
//                   <div className="flex items-center justify-end md:justify-start gap-[3px] mt-[10px]">
//                     <button
//                       onClick={goToPrevSlide}
//                       className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
//                       disabled={currentSlide === 0}
//                       aria-label="Previous related blogs"
//                     >
//                       <Image
//                         src="/arrowicon.svg"
//                         alt="Previous"
//                         width={24}
//                         height={24}
//                       />
//                     </button>
//                     <button
//                       onClick={goToNextSlide}
//                       className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
//                       disabled={currentSlide >= maxSlide}
//                       aria-label="Next related blogs"
//                     >
//                       <Image
//                         src="/arrowicon.svg"
//                         alt="Next"
//                         width={24}
//                         height={24}
//                         className="transform rotate-180"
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

// export default PDContent;
"use client";
import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import cmsApi from "@/src/lib/cmsApi";
import RelatedBlogsMobile from "@/components/insights/BlogDetail/RelatedBlogsMobile";
import PressCard from "@/components/insights/InsightsContent/press/PressCard";

const PDContent = ({ slug }) => {
  const [pressRelease, setPressRelease] = useState(null);
  const [relatedPressReleases, setRelatedPressReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const fetchPressRelease = async () => {
      try {
        const result = await cmsApi.getPressReleaseBySlug(slug);

        if (result?.success && result.data) {
          setPressRelease(result.data);
          // Fetch related press releases (latest ones, excluding the current)
          try {
            const relatedResult = await cmsApi.getPressReleases({
              exclude: result.data.id,
              per_page: 6,
            });
            if (relatedResult.success) {
              setRelatedPressReleases(relatedResult.data || []);
            } else {
              console.error(
                "Error fetching related press releases:",
                relatedResult.error
              );
              setRelatedPressReleases([]);
            }
          } catch (relatedError) {
            console.error(
              "Error fetching related press releases:",
              relatedError
            );
            setRelatedPressReleases([]);
          }
        } else {
          console.error("Press release not found:", result?.error);
        }
      } catch (error) {
        console.error("Error fetching press release:", error);
      }
      setLoading(false);
      setRelatedLoading(false);
    };

    if (slug) fetchPressRelease();
  }, [slug]);

  const getContent = () => {
    if (pressRelease?.acf?.pr_sub_heading) {
      let contentHtml = '<div class="press-release-content">';
      pressRelease.acf.pr_sub_heading.forEach((section) => {
        if (section.pr_heading) {
          contentHtml += `<h2>${section.pr_heading}</h2>`;
        }
        contentHtml += section.pr_description;
      });
      contentHtml += "</div>";
      return contentHtml;
    }
    return "";
  };

  const getItemsToShow = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  useEffect(() => {
    const handleResize = () => setItemsToShow(getItemsToShow());
    setItemsToShow(getItemsToShow());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxSlide = Math.max(0, relatedPressReleases.length - itemsToShow);
  const showNavigation = relatedPressReleases.length > itemsToShow;

  const goToNextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  const currentItems = useMemo(
    () => relatedPressReleases.slice(currentSlide, currentSlide + itemsToShow),
    [relatedPressReleases, currentSlide, itemsToShow]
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

  if (!pressRelease) {
    return (
      <div className="w-full bg-white pb-[60px] md:pb-[80px] lg:pb-[100px]">
        <div className="fix">
          <div className="text-center">
            <div className="bw-r text-[18px] text-[#666666]">
              Press release not found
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
          aria-label="Press release content"
        />
        {relatedPressReleases.length > 0 && (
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
                      Press Releases
                    </span>
                    <img
                      src="/abstract_pattern.svg"
                      alt="Abstract Pattern"
                      className="abstract_svg"
                    />
                  </div>
                </div>
              </div>
              <RelatedBlogsMobile blogs={relatedPressReleases} />
              <div className="relative hidden md:block overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${
                      currentSlide * (100 / itemsToShow)
                    }%)`,
                  }}
                >
                  {relatedPressReleases.map((relatedPressRelease) => (
                    <div
                      key={relatedPressRelease.id}
                      className="flex-shrink-0 pr-[30px]"
                      style={{ width: `${100 / itemsToShow}%` }}
                    >
                      <PressCard pressRelease={relatedPressRelease} />
                    </div>
                  ))}
                </div>
                {showNavigation && (
                  <div className="flex items-center justify-end md:justify-start gap-[3px] mt-[10px]">
                    <button
                      onClick={goToPrevSlide}
                      className="w-[60px] h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={currentSlide === 0}
                      aria-label="Previous related press releases"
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
                      aria-label="Next related press releases"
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
        {!relatedLoading && relatedPressReleases.length === 0 && (
          <>
            <div
              className="contained-hr dashed mt-[40px] mb-[60px]"
              aria-hidden="true"
            />
            <div className="py-[45px] md:py-[45px]">
              <div className="text-center">
                <h2 className="text-[24px] bw-r text-[#666666] mb-[20px]">
                  No Related Press Releases Found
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

export default PDContent;
