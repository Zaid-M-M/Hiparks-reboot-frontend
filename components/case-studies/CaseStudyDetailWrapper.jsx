import React from "react";
import CaseStudyDetailHero from "./CaseStudyDetail/CaseStudyDetailHero";
import CaseStudyDetailContent from "./CaseStudyDetail/CaseStudyDetailContent";
import { ReactLenis } from 'lenis/react';

const CaseStudyDetailWrapper = ({ slug }) => {
  return (
    <ReactLenis root>
      <div className="w-full min-h-screen bg-white">
        <CaseStudyDetailHero slug={slug} />
        <CaseStudyDetailContent slug={slug} />
      </div>
    </ReactLenis>
  );
};

export default CaseStudyDetailWrapper;