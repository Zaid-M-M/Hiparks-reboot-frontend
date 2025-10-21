"use client";
import React from "react";
import Breadcrumbs from "@/components/global/Breadcrumbs";

const InsightsHero = () => {
  return (
    <div className="relative w-full overflow-hidden h-[590px]">
      <img className="w-full h-[590px] object-cover md:block hidden" src='/insightherobg.png' alt="Insights Hero" />
      <img className="w-full h-[590px] object-cover md:!hidden block" src='/insightherobg.png' alt="Insights Hero Mobile" />

      <div className="absolute lg:bottom-[60px] lg:left-[50px] 1280:left-[65px] 1366:left-[70px] 1440:left-[70px] 1536:left-[100px] 1600:left-[130px] 1920:left-[288px] md:bottom-[40px] md:left-[40px] bottom-[40px] left-[20px]">
        
        <Breadcrumbs 
          items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }]}
          color="#ffffff"
        />

        <div className="flex flex-col">
          <h1>
            <span className="bw-r text-white text-[56px] leading-[66px] md:text-[76px] md:leading-[86px] tracking-[-3.04px]">Latest</span>
            <span className="inline-block align-middle ml-[30px] w-[249px] h-0 border-t-[5.82px] border-t-white" />
          </h1>
          <h1>
            <span className="bw-m text-white text-[56px] leading-[66px] md:text-[76px] md:leading-[86px] tracking-[-3.04px]">From Horizon</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default InsightsHero;
