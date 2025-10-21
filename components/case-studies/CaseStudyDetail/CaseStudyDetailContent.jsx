"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cmsApi from "@/src/lib/cmsApi";
import CaseStudyCard from "../CaseStudiesContent/CaseStudyCard";
import RelatedCaseStudiesMobile from "./RelatedCaseStudiesMobile";

const CaseStudyDetailContent = ({ slug }) => {
  const [caseStudy, setCaseStudy] = useState(null);
  const [relatedCaseStudies, setRelatedCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev

  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        const result = await cmsApi.getClientStoryBySlug(slug);
        if (result.success && result.data) {
          console.log("Fetched case study data:", result.data);
          console.log("ACF data:", result.data.acf);
          setCaseStudy(result.data);

          await fetchRelatedCaseStudies(
            result.data.id,
            result.data.acf?.industry
          );
        } else {
          console.error("Case study not found:", result.error);
          setCaseStudy(getMockCaseStudy(slug));
          setRelatedCaseStudies(getMockRelatedCaseStudies());
        }
      } catch (error) {
        console.error("Error fetching case study:", error);
        setCaseStudy(getMockCaseStudy(slug));
        setRelatedCaseStudies(getMockRelatedCaseStudies());
      }
      setLoading(false);
      setRelatedLoading(false);
    };

    const fetchRelatedCaseStudies = async (excludeId, industry) => {
      try {
        // Try to get related case studies based on industry if available
        const relatedResult = await cmsApi.getClientStories({
          exclude: excludeId,
          per_page: 6,
          _embed: true,
        });

        if (relatedResult.success) {
          let relatedData = relatedResult.data || [];

          // If we have industry info, try to prioritize same industry
          if (industry && relatedData.length > 0) {
            const sameIndustry = relatedData.filter(
              (item) =>
                item.acf?.industry &&
                item.acf.industry.toLowerCase() === industry.toLowerCase()
            );
            const otherIndustries = relatedData.filter(
              (item) =>
                !item.acf?.industry ||
                item.acf.industry.toLowerCase() !== industry.toLowerCase()
            );

            // Prioritize same industry, then others
            relatedData = [...sameIndustry, ...otherIndustries].slice(0, 6);
          }

          setRelatedCaseStudies(relatedData);
        } else {
          console.error(
            "Error fetching related case studies:",
            relatedResult.error
          );
          setRelatedCaseStudies(getMockRelatedCaseStudies());
        }
      } catch (error) {
        console.error("Error fetching related case studies:", error);
        setRelatedCaseStudies(getMockRelatedCaseStudies());
      }
    };

    if (slug) {
      fetchCaseStudy();
    }
  }, [slug]);

  // Mock data for demonstration
  const getMockCaseStudy = (slug) => {
    const mockData = {
      "supply-chain-optimization": {
        id: 1,
        slug: "supply-chain-optimization",
        title: "Supply Chain Optimization for Global Manufacturer",
        date: "2024-01-15",
        acf: {
          client_name: "GlobalTech Manufacturing",
          industry: "MANUFACTURING",
          project_duration: "6 months",
          featured_image: "/hero.png",
          completion_date: "2024-01-15",
          overview:
            "Horizon Industrial Parks' expansion strategy encompasses the acquisition of strategically located sites along major industrial corridors across India. Leveraging Blackstone's global expertise, Horizon enhances these assets by implementing superior infrastructure, compliance-grade facilities, and 'healthier' workplaces with a positive Environmental, Social, and Governance (ESG) impact.",
          problem:
            "When Horizon Industrial Parks acquired the 25-acre site in Patancheru, located in the TSIC Yenumula industrial belt near Hyderabad in Telangana State, Horizon faced the essential infrastructure and amenities needed for sustainable location.",
          objectives: [
            {
              text: "Build robust, compliant infrastructure to support scale and resilience",
            },
            {
              text: "Streamline vehicle movement and traffic circulation and enable organised and optimised space utilisation across the facility",
            },
            {
              text: "Deliver tangible ESG outcomes through sustainable design by improving energy efficiency and reducing the park's carbon footprint",
            },
            {
              text: "Support tenant productivity and satisfaction through other value-added initiatives",
            },
          ],
          solution: `<h3>UPGRADED ROADS FOR ENHANCED VEHICLE MOVEMENT:</h3>
          <p>The entrance gate area of Patancheru Park has undergone significant improvements with an optimised road gradient and an upgraded road curvature to enhance vehicle movement. The adjusted gradient ensures a smoother transition for trucks and heavy vehicles, reducing strain on engines and minimizing deceleration hazards. Improved road curvature optimises truck flow, reducing the risk of accidents and potential bottlenecks. Additionally, we enhanced the entrance areas and upgraded the road design within the layout of the premise.</p>
          
          <h3>SUSTAINABLE MEASURE FOR RESOURCE CONSERVATION:</h3>
          <p>Patancheru Park has integrated multiple sustainability measures to enhance resource conservation and environmental efficiency. The site already had two rainwater harvesting pits, which was a good start, but to better cater to the scale of the facility, the total is planned to increase to 12—five of which have already been completed.</p>`,
          conclusion:
            "In just a few months, the upgradation of Horizon Industrial Park Patancheru has more than delivered. Smooth truck road gradients and clear lane demarcations have cut average truck turnaround times by 15%, while our solar panels are set to offset nearly 15-20% of the park's power needs. Enhanced lighting and CCTV coverage has driven a drop in safety incidents, and tenant feedback consistently praises both the efficiency gains and the uplifting work environment created by green spaces and community events.",
        },
      },
    };

    return mockData[slug] || mockData["supply-chain-optimization"];
  };

  const getMockRelatedCaseStudies = () => [
    {
      id: 2,
      slug: "logistics-automation",
      title: "Logistics Automation Implementation",
      date: "2023-12-10",
      acf: {
        client_name: "LogiFlow Solutions",
        industry: "LOGISTICS",
        project_duration: "8 months",
        featured_image: "/hero.png",
        completion_date: "2023-12-10",
      },
    },
    {
      id: 3,
      slug: "retail-distribution-center",
      title: "Modern Distribution Center Setup",
      date: "2023-11-20",
      acf: {
        client_name: "RetailMax Inc",
        industry: "RETAIL",
        project_duration: "12 months",
        featured_image: "/hero.png",
        completion_date: "2023-11-20",
      },
    },
    {
      id: 4,
      slug: "healthcare-supply-chain",
      title: "Healthcare Supply Chain Transformation",
      date: "2023-10-15",
      acf: {
        client_name: "MediCare Systems",
        industry: "HEALTHCARE",
        project_duration: "9 months",
        featured_image: "/hero.png",
        completion_date: "2023-10-15",
      },
    },
  ];

  // Get content sections based on actual API structure
  const getOverview = () => {
    // Based on API: overview_paragraph, sector_paragraph
    const overview =
      caseStudy?.acf?.overview_paragraph ||
      caseStudy?.acf?.sector_paragraph ||
      caseStudy?.acf?.overview ||
      caseStudy?.acf?.project_overview ||
      "";
    console.log("Overview data:", overview);
    return overview;
  };

  const getProblem = () => {
    // Based on API: product_manufacture_paragraph, prblm_paragraph
    const problem =
      caseStudy?.acf?.product_manufacture_paragraph ||
      caseStudy?.acf?.prblm_paragraph ||
      caseStudy?.acf?.problem ||
      caseStudy?.acf?.challenge_summary ||
      "";
    console.log("Problem data:", problem);
    return problem;
  };

  const getObjectives = () => {
    // Based on API: glance_details array contains the objectives
    let objectives = [];

    if (
      caseStudy?.acf?.glance_details &&
      Array.isArray(caseStudy.acf.glance_details)
    ) {
      objectives = caseStudy.acf.glance_details.map((item, index) => ({
        text: cmsApi.stripHtmlTags(item.glance_para || ""),
        icon: item.glance_icon,
      }));
    } else {
      // Fallback to other objectives fields
      objectives = cmsApi.getObjectives(caseStudy);
    }

    console.log("Objectives data:", objectives);
    return objectives;
  };

  const getSolution = () => {
    // Based on API: solution_paragraph
    const solution =
      caseStudy?.acf?.solution_paragraph ||
      caseStudy?.acf?.solution ||
      caseStudy?.acf?.solution_summary ||
      "";
    console.log("Solution data:", solution);
    return solution;
  };

  const getConclusion = () => {
    // Based on API: key_paragraph
    const conclusion =
      caseStudy?.acf?.key_paragraph ||
      caseStudy?.acf?.conclusion ||
      caseStudy?.acf?.results ||
      "";
    console.log("Conclusion data:", conclusion);
    return conclusion;
  };

  const getGlanceBackgroundImage = () => {
    // Get glance background image from CMS data
    const glanceBackgroundImage = caseStudy?.acf?.glance_background_image || "";
    console.log("Glance background image:", glanceBackgroundImage);

    // Return the CMS image URL if available, otherwise fallback to static image
    return glanceBackgroundImage || "/objectivesbg.svg";
  };

  // Responsive case studies to show: 1 on mobile, 2 on md, 3 on lg
  const getCaseStudiesToShow = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 768) return 1; // Mobile
      if (window.innerWidth < 1024) return 2; // Tablet
      return 3; // Desktop
    }
    return 3; // Server-side default
  };

  const [casestudiesToShow, setCaseStudiesToShow] = useState(3);

  // Update casestudiesToShow on window resize
  useEffect(() => {
    const handleResize = () => {
      setCaseStudiesToShow(getCaseStudiesToShow());
    };

    setCaseStudiesToShow(getCaseStudiesToShow());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxSlide = Math.max(0, relatedCaseStudies.length - casestudiesToShow);
  const showNavigation = relatedCaseStudies.length > casestudiesToShow;

  const goToNextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const goToPrevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  // Get current case studies to display (sliding window)
  const getCurrentCaseStudies = () => {
    return relatedCaseStudies.slice(
      currentSlide,
      currentSlide + casestudiesToShow
    );
  };

  // Render objectives boxes with custom layout logic
  const renderObjectives = () => {
    const objectives = getObjectives();
    if (!objectives.length) return null;

    // Single responsive grid: 1 card per row on mobile, 3 on tablet (md), 4 on >=1280
    return (
      <div className="relative">
        <div className="flex justify-center mb-[0px] sm:mb-[0px] md:mb-[0px]">
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-[15px] sm:gap-[10px] w-full">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="w-full min-h-[200px] sm:min-h-[270px] md:min-h-[300px] h-auto bg-white/24 border border-[#4d4d4d] flex flex-col items-center justify-start px-[8px] sm:px-[16px] py-[15px] sm:py-[25px] md:py-[30px] gap-[8px] sm:gap-[10px] overflow-hidden"
              >
                {/* Icon */}
                <div className="flex items-center justify-center mb-[12px] sm:mb-[14px] md:mb-[16px]">
                  {objective.icon ? (
                    <img
                      src={objective.icon}
                      alt=""
                      className="w-[70px] h-[70px] object-contain filter brightness-0 invert"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextElementSibling &&
                          (e.target.nextElementSibling.style.display = "block");
                      }}
                    />
                  ) : (
                    <svg
                      className="w-[70px] h-[70px]"
                      viewBox="0 0 48 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M24 4L26.18 16.52L40 18L26.18 19.48L24 32L21.82 19.48L8 18L21.82 16.52L24 4Z"
                        fill="#AC38D9"
                      />
                    </svg>
                  )}
                </div>
                {/* Text */}
                <div className="w-full text-center px-[4px] sm:px-[12px]">
                  <div
                    className="text-white text-[18px] leading-[28px] font-medium break-words hyphens-auto font-barlow"
                    dangerouslySetInnerHTML={{
                      __html:
                        objective.text || objective.title || objective || "",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  };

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

  if (!caseStudy) {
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
        <div className="flex flex-col lg:flex-row gap-[30px] sm:gap-[35px] md:gap-[40px] pt-[45px] pb-[45px] md:pt-[45px] md:pb-[45px] lg:pt-[0px] lg:pb-[100px]">
          {/* Overview Section - Left Side */}
          {getOverview() && (
            <div className="w-full lg:max-w-[55%] xl:max-w-[694px]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-row items-center gap-[10px] py-[10px] border-b border-[#D4D4D4]">
                  <h2 className="text-left font-barlow font-normal text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] text-black m-0">
                    Overview
                  </h2>
                </div>
                <div
                  className="overview-body text-left font-barlow mt-[30px]"
                  dangerouslySetInnerHTML={{ __html: getOverview() }}
                />
              </motion.div>
            </div>
          )}

          {/* Problem Section - Right Side */}
          {getProblem() && (
            <div className="w-full lg:max-w-[42%] xl:max-w-[582px] lg:ml-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div
                  className="w-full px-[20px] md:px-[40px] pt-[24px] md:pt-[47px] pb-[35px] md:pb-[70px] flex flex-col gap-[12px] md:gap-[20px] items-start"
                  style={{
                    background:
                      "linear-gradient(142.41deg, #8F53A1 23.93%, #F47922 98.41%), #313D47",
                  }}
                >
                  <div className="w-full flex flex-row items-center gap-[10px] py-[9px] border-b border-white/10">
                    <h2 className="text-left font-barlow font-normal text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] text-white m-0">
                      Problem:
                    </h2>
                  </div>
                  <div className="problem-body w-full text-white text-left font-barlow">
                    <div dangerouslySetInnerHTML={{ __html: getProblem() }} />
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      {/* Objectives Section */}
      {getObjectives().length > 0 && (
        <div className="relative pt-[45px] pb-[45px] md:pt-[45px] md:pb-[45px] lg:pt-[115px] lg:pb-[96px] overflow-hidden bg-black">
          <img
            src="/objectivesbg.svg"
            alt=""
            className="pointer-events-none select-none absolute z-0 top-[40.86px] right-[50px]"
          />
          {/* Content */}
          <div className="fix relative z-10">
            {/* Title and Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-left mb-[30px] sm:mb-[35px] md:mb-[40px]"
            >
              <h2 className="text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[64px] lg:leading-[74px] font-medium mb-[20px] sm:mb-[25px] md:mb-[30px] txt_gradient font-barlow tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.56px]">
                Objectives
              </h2>
              <p className="text-white text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] leading-[1.4] sm:leading-[1.42] w-full font-barlow font-normal">
                The objective behind redeveloping the Patancheru industrial park
                was to holistically transform the site into a Grade A logistics
                facility aligned with Horizon's vision of quality, compliance,
                sustainability, and human-centric design. This meant not only
                upgrading physical infrastructure but also enhancing operational
                efficiency, employee experience, and environmental performance.
                The core goals guiding this transformation thus included:
              </p>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-[40px] sm:mb-[50px] md:mb-[60px]"
            >
              <div className="w-full overflow-hidden mx-auto">
                <img
                  src={getGlanceBackgroundImage()}
                  alt="Objectives Overview"
                  className="w-full h-auto"
                  onError={(e) => {
                    e.target.src = "/hero.png";
                  }}
                />
              </div>
            </motion.div>

            {/* Objectives Grid */}
            <div className="w-full max-w-[1400px] mx-auto">
              {renderObjectives()}
            </div>
          </div>
        </div>
      )}

      {/* Solution Section */}
      {getSolution() && (
        <div className="fix pt-[45px] md:pt-[45px] lg:pt-[100px] pb-[45px] md:pb-[45px] lg:pb-[100px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-[30px] sm:mb-[35px] md:mb-[40px] mt-[0px]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-[15px] sm:gap-[20px] mb-[30px] sm:mb-[35px] md:mb-[40px]">
                <h2 className="text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[64px] lg:leading-[69px] text-[#000000] font-barlow font-medium tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.56px] m-0">
                  Solution
                </h2>
                <div className="flex-shrink-0 self-start sm:self-auto">
                  <img
                    src="/abstract_pattern.svg"
                    alt=""
                    className="abstract_svg"
                  />
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none solution-content">
              <div className="text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] font-normal text-[#000000] leading-[1.6] sm:leading-[1.65] font-barlow">
                <div dangerouslySetInnerHTML={{ __html: getSolution() }} />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Conclusion Section */}
      {getConclusion() && (
        <div className="pt-[45px] pb-[45px] md:pt-[45px] md:pb-[45px] lg:pt-[96px] lg:pb-[80px] relative overflow-hidden bg-[url('/conclusionbg.png')] bg-cover bg-center bg-no-repeat">
          <div className="fix relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-[1400px] mx-auto"
            >
              <h2 className="text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[66px] lg:leading-[74px] font-medium text-white mb-[20px] font-barlow tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.64px]">
                Conclusion
              </h2>
              {/* Text container (Frame 1820594166) */}
              <div className="conclusion-body mx-auto flex flex-col justify-center items-center p-0 gap-[24px]">
                <div dangerouslySetInnerHTML={{ __html: getConclusion() }} />
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Related Case Studies Section */}
      {relatedCaseStudies.length > 0 && (
        <div className="fix pt-[45px] pb-[45px] md:pt-[45px] md:pb-[45px] lg:pt-[100px] lg:pb-[120px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Title */}
            <div className="mb-[45px] text-left mt-0">
              <div className="flex items-center gap-[15px]">
                <h2 className="text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] text-[#101828] font-barlow font-medium tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px]">
                  Related
                </h2>
                <div className="flex-shrink-0">
                  <img
                    src="/abstract_pattern.svg"
                    alt=""
                    className="abstract_svg"
                  />
                </div>
              </div>
              <h3 className="text-[35px] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[56px] lg:leading-[66px] text-[#101828] mt-[8px] font-barlow font-normal tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.24px]">
                Case Studies
              </h3>
            </div>

            {/* Mobile Slider */}
            <RelatedCaseStudiesMobile caseStudies={relatedCaseStudies} />

            {/* Desktop/Tablet Grid - hidden on mobile */}
            <div className="hidden md:block overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${
                    currentSlide * (100 / casestudiesToShow)
                  }%)`,
                }}
              >
                {relatedCaseStudies.map((relatedCaseStudy) => (
                  <div
                    key={relatedCaseStudy.id}
                    className="flex-shrink-0 pr-[30px]"
                    style={{ width: `${100 / casestudiesToShow}%` }}
                  >
                    <CaseStudyCard
                      caseStudy={relatedCaseStudy}
                      activeTab="Case Studies"
                    />
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              {showNavigation && (
                <div className="flex items-center justify-end md:justify-start gap-[3px] sm:gap-[5px] md:gap-[10px] mt-[0px] sm:mt-[5px] md:mt-[30px]">
                  <button
                    onClick={goToPrevSlide}
                    className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={currentSlide === 0}
                    aria-label="Previous related case studies"
                  >
                    <img
                      src="/arrowicon.svg"
                      alt="Previous"
                      className="w-[18px] sm:w-[24px] h-[18px] sm:h-[24px]"
                    />
                  </button>

                  <button
                    onClick={goToNextSlide}
                    className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] border-2 border-solid border-[#CCCCCC] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={currentSlide >= maxSlide}
                    aria-label="Next related case studies"
                  >
                    <img
                      src="/arrowicon.svg"
                      alt="Next"
                      className="w-[18px] sm:w-[24px] h-[18px] sm:h-[24px] transform rotate-180"
                    />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Custom styles for solution content headings */}
      <style jsx global>{`
        /* Maximum specificity override for all possible heading selectors */
        .solution-content.prose.prose-lg h1,
        .solution-content.prose.prose-lg h2,
        .solution-content.prose.prose-lg h3,
        .solution-content.prose.prose-lg h4,
        .solution-content.prose.prose-lg h5,
        .solution-content.prose.prose-lg h6,
        .solution-content.prose h1,
        .solution-content.prose h2,
        .solution-content.prose h3,
        .solution-content.prose h4,
        .solution-content.prose h5,
        .solution-content.prose h6,
        .solution-content h1,
        .solution-content h2,
        .solution-content h3,
        .solution-content h4,
        .solution-content h5,
        .solution-content h6,
        .solution-content .wp-block-heading,
        .solution-content div h1,
        .solution-content div h2,
        .solution-content div h3,
        .solution-content div h4,
        .solution-content div h5,
        .solution-content div h6 {
          font-family: "Barlow", sans-serif !important;
          font-weight: 700 !important;
          font-size: 20px !important;
          line-height: 32px !important;
          color: #000000 !important;
          margin-top: 69px !important;
          margin-bottom: 40px !important;
          text-transform: uppercase !important;
          display: block !important;
        }

        .solution-content p {
          font-family: "Barlow", sans-serif;
          font-weight: 400;
          font-size: 16px;
          color: #000000;
          line-height: 1.6;
          margin: 0; /* reset to make controlled spacing */
        }
        .solution-content p + p {
          margin-top: 38px;
        }

        @media (min-width: 640px) {
          .solution-content.prose.prose-lg h1,
          .solution-content.prose.prose-lg h2,
          .solution-content.prose.prose-lg h3,
          .solution-content.prose.prose-lg h4,
          .solution-content.prose.prose-lg h5,
          .solution-content.prose.prose-lg h6,
          .solution-content.prose h1,
          .solution-content.prose h2,
          .solution-content.prose h3,
          .solution-content.prose h4,
          .solution-content.prose h5,
          .solution-content.prose h6,
          .solution-content h1,
          .solution-content h2,
          .solution-content h3,
          .solution-content h4,
          .solution-content h5,
          .solution-content h6,
          .solution-content .wp-block-heading,
          .solution-content div h1,
          .solution-content div h2,
          .solution-content div h3,
          .solution-content div h4,
          .solution-content div h5,
          .solution-content div h6 {
            font-size: 20px !important;
            line-height: 32px !important;
            margin-top: 69px !important;
            margin-bottom: 40px !important;
          }

          .solution-content p {
            font-size: 17px;
            margin: 0;
          }
          .solution-content p + p {
            margin-top: 38px;
          }
        }

        @media (min-width: 768px) {
          .solution-content.prose.prose-lg h1,
          .solution-content.prose.prose-lg h2,
          .solution-content.prose.prose-lg h3,
          .solution-content.prose.prose-lg h4,
          .solution-content.prose.prose-lg h5,
          .solution-content.prose.prose-lg h6,
          .solution-content.prose h1,
          .solution-content.prose h2,
          .solution-content.prose h3,
          .solution-content.prose h4,
          .solution-content.prose h5,
          .solution-content.prose h6,
          .solution-content h1,
          .solution-content h2,
          .solution-content h3,
          .solution-content h4,
          .solution-content h5,
          .solution-content h6,
          .solution-content .wp-block-heading,
          .solution-content div h1,
          .solution-content div h2,
          .solution-content div h3,
          .solution-content div h4,
          .solution-content div h5,
          .solution-content div h6 {
            font-size: 20px !important;
            line-height: 32px !important;
            margin-top: 69px !important;
            margin-bottom: 40px !important;
          }

          .solution-content p {
            font-size: 18px;
            margin: 0;
          }
          .solution-content p + p {
            margin-top: 38px;
          }
        }

        @media (min-width: 1024px) {
          .solution-content.prose.prose-lg h1,
          .solution-content.prose.prose-lg h2,
          .solution-content.prose.prose-lg h3,
          .solution-content.prose.prose-lg h4,
          .solution-content.prose.prose-lg h5,
          .solution-content.prose.prose-lg h6,
          .solution-content.prose h1,
          .solution-content.prose h2,
          .solution-content.prose h3,
          .solution-content.prose h4,
          .solution-content.prose h5,
          .solution-content.prose h6,
          .solution-content h1,
          .solution-content h2,
          .solution-content h3,
          .solution-content h4,
          .solution-content h5,
          .solution-content h6,
          .solution-content .wp-block-heading,
          .solution-content div h1,
          .solution-content div h2,
          .solution-content div h3,
          .solution-content div h4,
          .solution-content div h5,
          .solution-content div h6 {
            font-size: 20px !important;
            line-height: 32px !important;
            margin-top: 69px !important;
            margin-bottom: 40px !important;
          }

          .solution-content p {
            font-size: 20px;
            margin: 0;
          }
          .solution-content p + p {
            margin-top: 38px;
          }
        }

        /* Overview paragraph typography and spacing */
        .overview-body p {
          font-family: "Barlow", sans-serif;
          font-weight: 400;
          font-size: 20px;
          line-height: 30px; /* 150% */
          color: #000000;
          margin: 0; /* reset browser margins */
        }
        .overview-body p + p {
          margin-top: 28px; /* figma gap between paragraphs */
        }

        /* Problem section paragraph typography and spacing */
        .problem-body p {
          font-family: "Barlow", sans-serif;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #ffffff;
          margin: 0;
        }

        @media (min-width: 1024px) {
          .problem-body p {
            font-size: 20px;
            line-height: 30px;
          }
        }

        /* Conclusion paragraph typography and spacing */
        .conclusion-body p {
          font-family: "Barlow", sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 16px; /* mobile */
          line-height: 26px; /* mobile */
          text-align: center;
          color: #e6e6e6;
          margin: 0;
        }
        @media (min-width: 768px) {
          .conclusion-body p {
            font-size: 28px; /* tablet/desktop */
            line-height: 38px; /* tablet/desktop */
          }
        }
        .conclusion-body p + p {
          margin-top: 24px;
        }

        /* Ultimate override for solution headings - maximum specificity */
        div.solution-content.prose.prose-lg.max-w-none h1,
        div.solution-content.prose.prose-lg.max-w-none h2,
        div.solution-content.prose.prose-lg.max-w-none h3,
        div.solution-content.prose.prose-lg.max-w-none h4,
        div.solution-content.prose.prose-lg.max-w-none h5,
        div.solution-content.prose.prose-lg.max-w-none h6,
        .solution-content * h1,
        .solution-content * h2,
        .solution-content * h3,
        .solution-content * h4,
        .solution-content * h5,
        .solution-content * h6 {
          font-family: "Barlow", sans-serif !important;
          font-weight: 700 !important;
          font-size: 20px !important;
          line-height: 32px !important;
          color: #000000 !important;
          margin-top: 69px !important;
          margin-bottom: 40px !important;
          text-transform: uppercase !important;
        }

        @media (min-width: 1024px) {
          div.solution-content.prose.prose-lg.max-w-none h1,
          div.solution-content.prose.prose-lg.max-w-none h2,
          div.solution-content.prose.prose-lg.max-w-none h3,
          div.solution-content.prose.prose-lg.max-w-none h4,
          div.solution-content.prose.prose-lg.max-w-none h5,
          div.solution-content.prose.prose-lg.max-w-none h6,
          .solution-content * h1,
          .solution-content * h2,
          .solution-content * h3,
          .solution-content * h4,
          .solution-content * h5,
          .solution-content * h6 {
            font-size: 20px !important;
            line-height: 32px !important;
            margin-bottom: 40px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CaseStudyDetailContent;
