"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import CustomDropdown from "@/components/ecommerce/Ecom_sec5/CustomDropdown";
import clsx from "clsx";

const InsightsTabs = ({ tabs, activeTab, setActiveTab }) => {
  const tabTitles = tabs.map((tab) => tab.title);
  const activeTabIndex = tabs.findIndex((tab) => tab.title === activeTab);

  const handleSetActiveTab = (index) => {
    const selectedTab = tabs[index];
    if (selectedTab) {
      setActiveTab(selectedTab.title);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [1, 0, 0.3, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        className="hidden md:flex fixup overflow-hidden bg-white md:rounded-2xl lg:rounded-[28px] border border-[#CDCDCD]"
      >
        {tabs.map((tab, i) => {
          const isActive = tab.title === activeTab;
          const isFirst = i === 0;
          const isLast = i === tabs.length - 1;

          return (
            <motion.button
              key={tab.title + i}
              onClick={() => setActiveTab(tab.title)}
              initial={false}
              animate={{
                backgroundImage: isActive
                  ? "linear-gradient(90deg, rgba(143, 83, 161, 1) 18%, rgba(244, 121, 34, 1) 96%)"
                  : "linear-gradient(to right, #ffffff, #ffffff)",
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className={clsx(
                "relative flex items-center justify-between border-r border-[#CDCDCD] last:border-r-0 overflow-hidden cursor-pointer focus:outline-none h-[80px] md:h-[100px] px-[12px] md:px-[20px] first:!rounded-l-[28px] last:!rounded-r-[28px]"
                // isFirst && "!rounded-l-[28px]",
                // isLast && "!rounded-r-[28px]"
              )}
              style={{
                flex: "1 1 0%",
              }}
            >
              <div className="flex items-center justify-between w-full">
                <motion.h2
                  animate={{ color: isActive ? "#ffffff" : "#000000" }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="whitespace-nowrap text-left text-[24px] bw-r"
                >
                  {tab.title}
                </motion.h2>
                <span className="hidden md:flex items-center justify-center w-[20px] h-[20px] lg:w-[30px] lg:h-[30px] xl:w-[40px] xl:h-[40px] relative overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {isActive && (
                      <motion.img
                        key="active-icon"
                        initial={{ y: "100%", x: "-100%", opacity: 0 }}
                        animate={{ y: 0, x: 0, opacity: 1 }}
                        exit={{ y: "100%", x: "-100%", opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.7, 0, 0.4, 1] }}
                        src="/whiteexternal.svg"
                        alt="Active"
                        className="w-full h-full"
                      />
                    )}
                  </AnimatePresence>
                </span>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      <CustomDropdown
        categories={tabTitles}
        activeTab={activeTabIndex >= 0 ? activeTabIndex : 0}
        setActiveTab={handleSetActiveTab}
        className="lg:hidden w-full lg:mt-6 relative fixup"
      />
    </>
  );
};

export default InsightsTabs;
