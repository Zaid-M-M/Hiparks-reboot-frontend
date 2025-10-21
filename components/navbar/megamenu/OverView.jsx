"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Btn2 from "@/components/global/Btn2";
import TransitionLink from "@/src/app/TransitionLink";

const OverView = ({ setIsNavOpen, isNavOpen }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: "Industrial & Logistics Parks" },
    { title: "InCity Parks" },
    { title: "View by states" },
  ];

  // Industrial & Logistics Parks with slug
  const content = {
    "Delhi NCR": [
      { park_name: "Farukhnagar I", slug: "warehousing-park-farukhnagar-i" },
      { park_name: "Farukhnagar II", slug: "warehousing-park-farukhnagar-ii" },
      { park_name: "Delhi I", slug: "warehousing-park-delhi-i" },
      { park_name: "Delhi II", slug: "warehousing-park-delhi-ii" },
      { park_name: "Koka", slug: "warehousing-park-koka" },
      { park_name: "Luhari", slug: "warehousing-park-luhari-delhi-ncr" },
      {
        park_name: "Bilaspur",
        slug: "industrial-and-warehousing-park-bilaspur",
      },
    ],
    Ahmedabad: [
      { park_name: "Bhayala", slug: "industrial-and-warehousing-park-bhayala" },
    ],
    Pune: [
      {
        park_name: "Chakan II",
        slug: "industrial-and-warehousing-park-chakan-ii",
      },
      {
        park_name: "Chakan V",
        slug: "industrial-and-warehousing-park-chakan-v",
      },
    ],
    Goa: [
      { park_name: "Verna", slug: "industrial-and-warehousing-park-verna" },
    ],
    Hyderabad: [
      { park_name: "Kothur", slug: "industrial-and-warehousing-park-kothur" },
      {
        park_name: "Patancheru",
        slug: "industrial-and-warehousing-park-patancheru",
      },
    ],
    Bengaluru: [
      {
        park_name: "Dobbaspet I",
        slug: "industrial-and-warehousing-park-dobbaspet-i",
      },
      {
        park_name: "Dobbaspet II",
        slug: "industrial-and-warehousing-park-dobbaspet-ii",
      },
      { park_name: "Hosur", slug: "industrial-and-warehousing-park-hosur" },
      { park_name: "Malur", slug: "warehousing-park-malur" },
    ],
    Chennai: [
      {
        park_name: "Redhills-I",
        slug: "industrial-and-warehousing-park-redhills-i",
      },
      {
        park_name: "Chengalpattu",
        slug: "industrial-and-warehousing-park-chengalpattu",
      },
      { park_name: "MWC", slug: "/industrial-and-warehouse-park-mwc-chennai" },
      {
        park_name: "Mappedu",
        slug: "industrial-and-warehouse-park-mappedu-chennai",
      },
    ],
  };

  // Last Mile Logistics Parks structured by city
  const lastMileParks = {
    "Delhi NCR": [
      "RP Bagh",
      "Gurgaon",
      "Kirti Nagar",
      "Okhla 1",
      "Okhla 2",
      "Narela",
      "Sahibabad 2",
    ],
    Mumbai: ["Vashi"],
    Pune: ["Pimpri"],
    Nagpur: ["Vardhaman nagar"],
    Bengaluru: ["Yeshwantpur"],
    Chennai: ["Chromepet", "Virugambakkam"],
  };

  // States with slug
  const states = [
    { name: "Delhi", slug: "delhi" },
    { name: "Haryana", slug: "haryana" },
    { name: "Goa", slug: "goa" },
    { name: "Maharashtra", slug: "maharashtra" },
    { name: "Gujarat", slug: "gujarat" },
    { name: "Tamil Nadu", slug: "tamil-nadu" },
    { name: "Telangana", slug: "telangana" },
    { name: "Karnataka", slug: "karnataka" },
  ];

  return (
    <div className="flex w-full h-fit overflow-hidden pt-5 1440:w-[1340px] 1440:ml-auto 1440:mr-auto max-w-full 1366:pr-0 pr-[max(5%,calc((100vw-1340px)/2))]">
      {/* Left gradient + image */}
      <div
        className="w-[30%] flex flex-col gap-[29px] p-10 min-h-screen"
        style={{
          background:
            "linear-gradient(-245deg, #8F53A1 19.06%, #F47922 105.78%)",
        }}
      >
        <img
          src="/network_overview_menu.jpg"
          alt="Park Overview"
          className="w-[325px] h-[200px] object-cover"
        />
        <div className="relative z-10 flex items-center w-full justify-between cursor-pointer">
          <TransitionLink
            href="/network-overview"
            isNavOpen={isNavOpen}
            setIsNavOpen={setIsNavOpen}
            // onClick={() => isNavOpen && setIsNavOpen(!isNavOpen)}
            className="text-white text-[28px] font-medium underline"
          >
            Network Overview
          </TransitionLink>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
          >
            <path
              d="M13.3281 36.666L36.6615 13.3326"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.3281 13.3326H36.6615V36.666"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Right tabs section */}
      <div className="flex-1 bg-white pl-6 2xl:pl-12 pb-12 flex flex-col">
        {/* Tabs header */}
        <div className="flex w-full mb-4 gap-[30px]">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 flex-1 border-b cursor-pointer text-left transition-all duration-500 border-gray-300 font-medium text-[16px] ${
                activeTab === idx
                  ? "border-orange-500 bg-[rgba(0,0,0,0.02)] text-black"
                  : "text-gray-500"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Tab content with AnimatePresence */}
        <div className="flex gap-6 relative flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {activeTab === 0 && (
                <div className="flex flex-col gap-5 w-full">
                  <div className="flex gap-6 w-full flex-wrap">
                    {Object.entries(content).map(([region, parks], idx) => (
                      <div key={idx} className="flex-1">
                        <h4 className="text-black underline font-semibold mb-2 text-[14px]">
                          {region}
                        </h4>
                        <ul className="text-[#4D4D4D] space-y-1 cursor-pointer text-[14px]">
                          {parks.map((park, i) => (
                            <li key={i}>
                              <TransitionLink
                                isNavOpen={isNavOpen}
                                setIsNavOpen={setIsNavOpen}
                                href={`/${park.slug}`}
                                // onClick={() =>
                                //   isNavOpen && setIsNavOpen(!isNavOpen)
                                // }
                                className="hover:text-[#F47922] transition-colors duration-200"
                              >
                                {park.park_name}
                              </TransitionLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="text-[42px] flex w-full justify-end mt-[-20px]">
                    <TransitionLink
                      isNavOpen={isNavOpen}
                      setIsNavOpen={setIsNavOpen}
                      href="/industrial-logistics-parks"
                      className="text-black border flex items-center gap-3 px-4 py-2 bg-white !capitalize text-[16px]"
                    >
                      <span className="text-[16px]">
                        Industrial Logistics Parks
                      </span>
                      <img
                        className="h-3.5 w-3.5"
                        src="/value_added_services/link.svg"
                        alt=""
                      />
                    </TransitionLink>
                  </div>
                </div>
              )}

              {/* Last Mile Logistics Parks */}
              {/* Last Mile Logistics Parks — same layout as Industrial & Logistics Parks */}
              {activeTab === 1 && (
                <div className="flex flex-col gap-5 w-full">
                  <div className="flex gap-6 w-full flex-wrap">
                    {Object.entries(lastMileParks).map(([city, parks], idx) => (
                      <div key={idx} className="flex-1">
                        <h4 className="text-black underline font-semibold mb-2 text-[14px]">
                          {city}
                        </h4>
                        <ul className="text-[#4D4D4D] space-y-1 cursor-pointer text-[14px]">
                          {parks.map((park, i) => (
                            <li key={i}>
                              <TransitionLink
                                isNavOpen={isNavOpen}
                                setIsNavOpen={setIsNavOpen}
                                href="#"
                                // onClick={() =>
                                //   isNavOpen && setIsNavOpen(!isNavOpen)
                                // }
                                className="hover:text-[#F47922] transition-colors duration-200"
                              >
                                {park}
                              </TransitionLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="text-[42px] flex w-full justify-end mt-[-20px]">
                    <TransitionLink
                      isNavOpen={isNavOpen}
                      setIsNavOpen={setIsNavOpen}
                      href="/incity-park"
                      className="text-black border flex items-center gap-3 px-4 py-2 bg-white !capitalize text-[16px]"
                    >
                      <span className="text-[16px]">In City Parks</span>
                      <img
                        className="h-3.5 w-3.5"
                        src="/value_added_services/link.svg"
                        alt=""
                      />
                    </TransitionLink>
                  </div>
                </div>
              )}

              {/* View by states */}
              {activeTab === 2 && (
                <div className="flex w-full justify-between h-fit flex-wrap gap-4">
                  {states.map((state, i) => (
                    <TransitionLink
                      isNavOpen={isNavOpen}
                      setIsNavOpen={setIsNavOpen}
                      key={i}
                      href={`/${state.slug}`}
                      // onClick={() => isNavOpen && setIsNavOpen(!isNavOpen)}
                      className="text-black h-fit text-[14px] bw-m p-2 hover:text-[#F47922] transition-colors duration-200"
                    >
                      {state.name}
                    </TransitionLink>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default OverView;
