"use client";
import React from "react";

const Ecom_sec2 = () => {
  return (
    <div>
      <div className="relative w-full  overflow-hidden fix pt-[45px] md:pt[80px] lg:pt[100px]  pb-[45px] md:pb[55px] xl:pb-[100px]">
        <img
          className="purple_vctr hidden md:block absolute top-0 right-0 lg:top-auto lg:bottom-[0px] lg:left-[-30px] md:w-[350px] w-[300px]"
          src="/purple_vector.svg"
        />
        <img
          className="orange_vctr hidden md:block absolute top-0 right-0 lg:top-auto lg:bottom-[-100px] lg:left-[200px] md:w-[350px] w-[300px]"
          src="/orange_vector.svg"
        />

        <div className="flex flex-col justify-between mt-[0px] xl:mt-[48px] lg:mt-[0px] md:gap-[20px] xl:gap-[40px] gap-[25px] lg:flex-row ">
          <div className="flex-1 mb-[0px] lg:mb-[0px] lg:mt-[10px] mt-[0px]">
            <div className="flex items-left flex-col md:items-left relative">
              <h1 className="tracking-[-2px] text-[33px] leading-[43px] md:leading-[55px] xl:text-[48px] xl:leading-[60px] lg:tracking-[-1.92px] bw-r md:w-[460px] lg:w-[auto] capitalize  360:text-[22px] 360:leading-[32px]">
                Because precision starts with the right foundation,<br></br>
              </h1>
              <div className="gap-[10px] md:gap-[17px]  md:flex-row flex-col">
                <h1 className="tracking-[-2px] text-[33px] leading-[43px] md:text-[43px] md:leading-[55px] xl:text-[48px] xl:leading-[60px] lg:tracking-[-1.92px] bw-r lg:w-[auto] capitalize  360:text-[22px] 360:leading-[32px]">
                  <span className="bw-m">
                    {" "}
                    let’s build the environment your innovations need.
                  </span>
                </h1>

                <img
                  src="/abstract_pattern.svg"
                  className="abstract_svg md:mt-[10px]"
                />
              </div>
            </div>
          </div>
          <div className="md:max-w-[100%] lg:max-w-[45%]">
            <p className="bw-r text-[18px] leading-[28px] md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[15px]">
              From aerospace ancillaries to precision engineering, we understand
              that these sectors demand high-spec custom-designed
              infrastructure, dust-free and temperature-controlled environments,
              robust compliance, and future-readiness for expansion and
              scalability. Our warehouses are engineered to support precise
              processes, with features like high-clearance bays, and dedicated
              spaces for testing, calibration, quality checks, clean assembly
              and packaging.
            </p>
            <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px]">
              Whether you’re manufacturing components, assembling modules, or
              setting up R&D and prototyping units, Horizon Industrial Parks
              offers tailored infrastructure, fast-track project delivery, and
              deep sector fluency to help you build faster and with confidence.
            </p>
          </div>
        </div>
      </div>
      {/* <img className="purple_vctr absolute top-auto bottom-[200px] right-0 " src='/green_vector.svg' />
            <img className="green_vctr absolute top-auto bottom-[-80px] right-0" src='/orange_vector.svg' /> */}
    </div>
  );
};

export default Ecom_sec2;
