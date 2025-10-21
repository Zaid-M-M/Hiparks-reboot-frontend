"use client";
import React from "react";
import CaseStudyDetailWrapper from "@/components/case-studies/CaseStudyDetailWrapper";
import { use } from "react";

const CaseStudyDetailPage = ({ params }) => {
  const { slug } = use(params);
  
  return <CaseStudyDetailWrapper slug={slug} />;
};

export default CaseStudyDetailPage;