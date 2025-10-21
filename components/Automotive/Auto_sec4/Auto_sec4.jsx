import React from "react";
import Btn from "@/components/global/Btn";

const Ecom_sec4 = () => {
  return (
    <div className="border-b border-[#CECECE]">
      <div className="relative w-full  overflow-hidden fix 1280:pt-[80px] pt-[45px] ">
        <div className="flex xl:flex-row flex-col">
          {/* Column 1 */}
          <div className="w-full xl:w-[510px] 1440:w-[650px] xl:pb-[90px]">
            <div className="flex items-left flex-col relative w-fit">
              <div className="flex gap-[10px] md:gap-[17px] flex-row">
                <h1 className="text-[35x] leading-[45px] md:text-[45px] md:leading-[55px] lg:text-[66px] lg:leading-[76px] 1440:text-[66px] 1440:leading-[76px]  bw-m bg-gradient-to-r whitespace-nowrap overflow-visible !font-medium capitalize 360:text-[40px] 360:leading-[50px]">
                  Helping
                </h1>

                <img src="/abstract_pattern.svg" className="abstract_svg " />
                {/* <h1 className="text-[26px] leading-[36px] md:text-[45px] md:leading-[55px] lg:text-[66px] lg:leading-[76px] 1440:text-[66px] 1440:leading-[76px]  bw-m bg-gradient-to-r whitespace-nowrap overflow-visible !font-medium capitalize">
                  India Make
                </h1> */}
              </div>
              <h1 className="text-[35x] leading-[45px]  md:text-[45px] md:leading-[55px]  lg:text-[66px] lg:leading-[76px] 1440:text-[66px] 1440:leading-[76px]  bw-r bg-gradient-to-r whitespace-nowrap overflow-visible capitalize bw-r 360:text-[40px] 360:leading-[50px]">
                India Make <br></br>
              </h1>
            </div>
            <p className="xl:w-[488px] bw-r md:text-[20px] lg:text-[20px] 1280:text-[20px] md:leading-[30px] mb-[24px] md:mt-[20px] mt-[10px]">
              We’ve partnered with leaders like Yazaki, Lumax, Benteler, Tata
              AutoComp, and others across multiple parks and states. Many have
              expanded with us—not just across locations, but also within the
              same park. It’s this flexibility and foresight that makes us more
              than a developer—we’re an enabler of manufacturing growth.
            </p>

            <Btn text="Auto and Manufacturing" className="mt-[0px]" />
          </div>

          {/* Column 2 */}
          <div className="flex-1 relative">
            <img
              className="xl:w-[95%] w-[95%] m-[auto] pt-[30px] lg:pt-[0px] relative xl:absolute bottom-[0px]"
              src="/automotive/Automotive_img (2).png"
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ecom_sec4;
