"use client";
import React from "react";
import { motion } from "framer-motion";
import CaseStudyCard from "./CaseStudyCard";

const CaseStudyGrid = ({ caseStudies, activeTab }) => {
  if (!caseStudies || caseStudies.length === 0) {
    return (
      <div className="text-center py-[60px]">
        <div className="bw-r text-[18px] text-[#666666] mb-[10px]">
          No {activeTab.toLowerCase()} found
        </div>
        <div className="bw-r text-[16px] text-[#999999]">
          Try adjusting your filters or check back later.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-[30px] md:gap-[40px] min-w-0">
        {caseStudies.map((caseStudy, index) => (
          <motion.div
            key={caseStudy.id || index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.7, 0, 0.4, 1],
            }}
          >
            <CaseStudyCard caseStudy={caseStudy} activeTab={activeTab} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudyGrid;
