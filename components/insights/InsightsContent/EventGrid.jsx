// "use client";
// import React from "react";
// import BlogCard from "./BlogCard";
// import NewsCard from "@/components/news/NewsCard";
// import EventCard from "./EventCard";

// const EventGrid = ({ blogs, activeTab, onEventClick, pressReleaseFilter }) => {
//   if (!blogs || blogs.length === 0) {
//     return (
//       <div className="text-center py-[60px]">
//         <div className="bw-r text-[18px] text-[#666666] mb-[10px]">
//           No {activeTab.toLowerCase()} found
//         </div>
//         <div className="bw-r text-[16px] text-[#999999]">
//           Try adjusting your filters or check back later.
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 fixup md:grid-cols-2 lg:grid-cols-3 gap-[15px] md:gap-[40px]">
//         {blogs.map((blog, index) => {
//           const isNewsTab =
//             activeTab === "News & Press Release" &&
//             pressReleaseFilter === "news";
//           const resolvedActiveTab = isNewsTab
//             ? "News"
//             : activeTab === "News & Press Release"
//             ? "Press Release"
//             : activeTab;
//           return (
//             <div key={blog.id || index}>
//               {isNewsTab ? (
//                 <NewsCard item={blog} />
//               ) : (
//                 <EventCard
//                   blog={blog}
//                   activeTab={resolvedActiveTab}
//                   onEventClick={onEventClick}
//                 />
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default EventGrid;
"use client";
import React from "react";
import EventCard from "./EventCard";

const EventGrid = ({ events, onEventClick }) => {
  if (!events || events.length === 0) {
    return (
      <div className="text-center py-[60px]">
        <div className="bw-r text-[18px] text-[#666666] mb-[10px]">
          No events found
        </div>
        <div className="bw-r text-[16px] text-[#999999]">
          Try adjusting your filters or check back later.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 1440:w-[1340px] 1440:mx-auto mx-[5%] md:grid-cols-2 lg:grid-cols-3 gap-[15px] md:gap-[40px] mb-10">
        {events.map((event, index) => (
          <div key={event.id || index}>
            <EventCard
              blog={event}
              activeTab="Events"
              onEventClick={onEventClick}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventGrid;
