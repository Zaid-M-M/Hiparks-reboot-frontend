import React from "react";
import Btn from "../global/Btn";

// const Energy = () => {
//   return (
//     <div className=" relative bg-black text-black overflow-hidden">
//       <div className=" absolute z-0 right-5 768:right-10 w-[50%] 768:w-[35%] top-8 1024:top-10 lg:w-[50%] 1280:w-[37%] 1280:right-19">
//         <img src="/workflow/workbg_sec3.png" alt="" />
//       </div>
//       {/* <img
//         className="green_vctr absolute w-[200px] md:w-[300px] lg:w-[400px] top-[-50px] right-[0px] lg:top-[-80px] lg:right-[140px] "
//         src="/green_vector.svg"
//       />
//       <img
//         className="orange_vctr absolute w-[200px] md:w-[300px] lg:w-[400px] top-[-50px] right-[0px] lg:top-[-80px] lg:right-[-100px]"
//         src="/orange_vector.svg"
//       /> */}

//       <div className="lg:my-24 my-12 z-10">
//         <div className="fix ">
//           <div className="flex items-left flex-col md:flex-row md:items-center">
//             <h1 className="sec_hd bw-r flex flex-col ">
//               <span
//                 className="flex gap-3 txt_gradient w-fit
//                lg:gap-4 items-center"
//               >
//                 Energy <br className="block"></br>{" "}
//                 <img src="/abstract_pattern.svg" className="abstract_svg" />
//               </span>
//               <span className="bw-m text-white">Accomodation</span>
//             </h1>
//           </div>
//           <div className="flex z-10 flex-col justify-between mt-[20px] xl:mt-[48px] 1440:gap-[20px] gap-5 xl:gap-0 lg:flex-row-reverse ">
//             <div className=" max-w-[600px] z-20 md:max-w-[100%] lg:max-w-[45%] mb-[0px] lg:mb-[0px]">
//               <img
//                 className="w-[100%] 1440:h-auto h-full 1440:object-contain object-cover 1440:object-center object-left"
//                 src="/value_added_services/staff.png"
//               ></img>
//             </div>
//             <div className="1280:max-w-[600px] 1440:max-w-[658px] text-[#E0E0E0] 1536:max-w-[700px] md:max-w-[100%] lg:max-w-[55%] max-w-[658px]">
//               <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[20px]">
//                 At Horizon, we understand the impact of well-located staff
//                 accommodation on operations, cost and workforce productivity.
//                 That’s why we have started to integrate blue-collar and
//                 white-collar housing at our parks to provide a strategic
//                 advantage for our customers.
//               </p>
//               <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[20px]">
//                 These facilities reduce commute times and costs, boost worker
//                 availability, improve employee retention, enhance operational
//                 efficiency, and fostering a stronger connection between workers
//                 and their workplace.
//               </p>
//               <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px]">
//                 Proximity to production facilities provides workers with more
//                 time for rest and personal life, which in turn can increase
//                 productivity and loyalty.
//               </p>
//               {/* <div className="pt-[14px] flex gap-[10px] py-[15px]">
//                 <span className="bw-sb text-[16px] uppercase">
//                   Industrial and Factory Solutions{" "}
//                 </span>
//                 <img src="/value_added_services/link.svg" alt="" />
//               </div> */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
const Energy = () => {
  return (
    <div className="relative overflow-hidden bg-black ">
      <div className="lg:my-[65px] my-12 z-50">
        <div className="fixup ">
          <img
            className="top-12 right-[max(5%,calc((100vw-1340px)/2))] z-0 absolute xl:w-[550px] 1440:w-[650px]"
            src="/arrow_mark.png"
          ></img>

          <div className="flex items-left flex-col md:flex-row md:items-center ">
            <h1 className="sec_hd bw-r flex flex-col ">
              <span className="txt_gradient flex gap-3 lg:gap-4 items-center bw-m">
                Energy
                <br className="block" />
                {/* <img
                  src="/abstract_pattern.svg"
                  className="abstract_svg"
                  alt="pattern"
                /> */}
              </span>
              <span className=" bw-r text-white flex flex-row gap-[10px] md:gap-[17px] items-start md:items-center z-20">
                Solutions
                <img
                  src="/abstract_pattern.svg"
                  className="abstract_svg"
                  alt="pattern"
                />
              </span>
            </h1>
          </div>
          {/* Flex reverse */}
          <div className="flex flex-col 1024:flex-row-reverse z-10 justify-between mt-[20px] xl:mt-[28px]  gap-5 xl:gap-[80px] 1440:gap-[100px]">
            {/* Image */}
            <div className="max-w-[600px] md:max-w-[100%] lg:max-w-[45%] mb-[0px] lg:mb-[0px] z-20 relative">
              <img
                className="w-[100%] 1440:h-auto h-full 1440:object-contain object-cover 1440:object-center object-left"
                src="/value_added_services/solar.png"
                alt="Factory"
              />
            </div>
            {/* Text */}
            <div className="1280:max-w-[600px] 1440:max-w-[658px] 1536:max-w-[700px] md:max-w-[100%] lg:max-w-[55%] max-w-[658px] z-20">
              <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[20px] text-[#E0E0E0]">
                We actively integrate rooftop solar energy infrastructure across
                our parks, with over 18 MWp installed to date, and more planned
                for every operating asset. Our long-term roadmap is aligned with
                net-zero goals, and we are working to expand on-site clean
                energy options. As more businesses shift to green
                transportation, we have also proactively installed electric
                vehicle charging stations at our first mile parks, with more
                planned for our in-city centers.
              </p>
              <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[20px] text-[#E0E0E0]">
                Whether you're looking to offset your carbon footprint or reduce
                power bills, we see it as a shared goal to achieve.
              </p>
              {/* <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] mb-[20px] text-white">
                Wayfinding signage is strategically placed to make navigation
                simple and stress-free for everyone on-site.
              </p>
              <p className="bw-r md:text-[17px] lg:text-[17px] 1280:text-[20px] md:leading-[30px] text-white">
                Within buildings, ramps provide seamless access across different
                levels, making it easier for everyone — whether they’re moving
                goods or simply getting to work — to move through the space
                effortlessly.
              </p> */}
              {/* Button  */}
              <Btn
                text="Environment"
                className=" desbut mt-4 !pl-0"
                href="/environment"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Energy;
