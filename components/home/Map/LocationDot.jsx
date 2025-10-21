// const LocationDot = ({
//   x = 100,
//   y = 100,
//   label = "Unknown",
//   color = "red",
//   onClick,
//   onMouseEnter,
//   onMouseLeave,
// }) => {
//   const [isHovered, setIsHovered] = React.useState(false);

//   const handleMouseEnter = (e) => {
//     setIsHovered(true);
//     onMouseEnter?.(e);
//   };

//   const handleMouseLeave = (e) => {
//     setIsHovered(false);
//     onMouseLeave?.(e);
//   };

//   return (
//     <g>
//       <defs>
//         <filter id="text-shadow" x="-50%" y="-50%" width="200%" height="200%">
//           <feDropShadow
//             dx="1"
//             dy="1"
//             stdDeviation="1"
//             floodColor="black"
//             floodOpacity="0.8"
//           />
//         </filter>
//       </defs>

//       <circle
//         cx={x}
//         cy={y}
//         r={isHovered ? 1.8 : 1.2}
//         fill={color}
//         stroke="#fff"
//         strokeWidth="1"
//         vectorEffect="non-scaling-stroke"
//         className="transition-all duration-300 ease-in-out cursor-pointer"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       />

//       <text
//         x={x}
//         y={y + 3.5}
//         className="cursor-pointer"
//         fill="#fff"
//         fontSize="3"
//         fontWeight="500"
//         textAnchor="middle"
//         dominantBaseline="hanging"
//         filter="url(#text-shadow)" // ✅ Apply the filter here
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       >
//         {label}
//       </text>
//     </g>
//   );
// };
// export default LocationDot;
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// export const LocationDot = ({
//   x = 100,
//   y = 100,
//   label = "Unknown",
//   // color = "red",
//   yOffset = +3,
//   onClick,
//   onMouseEnter,
//   onMouseLeave,
//   circleRadius = 1, // new
//   fontSize = 1.8, // new
// }) => {
//   const [isHovered, setIsHovered] = React.useState(false);

//   const handleMouseEnter = (e) => {
//     setIsHovered(true);
//     onMouseEnter?.(e);
//   };

//   const handleMouseLeave = (e) => {
//     setIsHovered(false);
//     onMouseLeave?.(e);
//   };

//   return (
//     <g>
//       <circle
//         cx={x}
//         cy={y}
//         r={isHovered ? circleRadius * 1.4 : circleRadius}
//         fill={"#22B148"}
//         stroke="#fff"
//         strokeWidth="1"
//         vectorEffect="non-scaling-stroke"
//         className="transition-all duration-300 ease-in-out cursor-pointer"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       />

//       <text
//         x={x}
//         y={y + yOffset}
//         className="cursor-pointer"
//         fill="#fff"
//         fontSize={fontSize}
//         fontWeight="500"
//         textAnchor="middle"
//         dominantBaseline="hanging"
//         filter="url(#text-shadow)"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       >
//         {label}
//       </text>
//     </g>
//   );
// };

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// export const LocationDot = ({
//   x = 100,
//   y = 100,
//   label = "Unknown",
//   yOffset = 0, // not needed vertically anymore
//   xOffset = 5, // new: horizontal spacing between circle and text
//   onClick,
//   onMouseEnter,
//   onMouseLeave,
//   circleRadius = 1,
//   fontSize = 1.8,
//   text_position = "",
// }) => {
//   console.log(text_position);
//   const [isHovered, setIsHovered] = React.useState(false);

//   const handleMouseEnter = (e) => {
//     setIsHovered(true);
//     onMouseEnter?.(e);
//   };

//   const handleMouseLeave = (e) => {
//     setIsHovered(false);
//     onMouseLeave?.(e);
//   };

//   return (
//     <g>
//       <circle
//         cx={x}
//         cy={y}
//         r={isHovered ? circleRadius * 1.4 : circleRadius}
//         fill="#22B148"
//         stroke="#fff"
//         strokeWidth="1"
//         vectorEffect="non-scaling-stroke"
//         className="transition-all duration-300 ease-in-out cursor-pointer"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       />

//       <text
//         // x={x + 3.5} // move right of the circle
//         x={text_position === "left" ? x - 6.5 : x + 3.5} // move right of the circle
//         y={y + 0.25} // vertically aligned with circle
//         className="cursor-pointer"
//         fill="#fff"
//         fontSize={fontSize}
//         fontWeight="500"
//         textAnchor="start" // align left
//         dominantBaseline="middle" // vertically centered
//         filter="url(#text-shadow)"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         onClick={onClick}
//       >
//         {label}
//       </text>
//     </g>
//   );
// };
import React from "react";
import {
  staticRegionDataIncity,
  incityCategoryMap,
  industrialCategoryMap,
  staticRegionDataIndustrial,
} from "@/src/utils/mapStaticData";
export const LocationDot = ({
  x = 100,
  y = 100,
  label = "Unknown",
  xOffset = 5,
  onClick,
  onMouseEnter,
  onMouseLeave,
  circleRadius = 1,
  fontSize = 1.8,
  text_position = "", // "left" or "right"
  regionKey = null, // new
  zoom: zoomProp = null, // optional prop
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  // Determine zoom: use prop first, otherwise fetch from staticRegionDataIndustrial
  const zoom =
    zoomProp ||
    (regionKey ? staticRegionDataIndustrial[regionKey]?.zoom : { scale: 1 });

  const handleMouseEnter = (e) => {
    setIsHovered(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e) => {
    setIsHovered(false);
    onMouseLeave?.(e);
  };
  console.log(zoom);
  // const textX = text_position === "left" ? x - xOffset : x + xOffset;
  // Scale text offset inversely with zoom
  // Adjust text offset with zoom but keep a minimum distance
  const minOffset = 2; // minimum px distance from circle
  const scaledXOffset = Math.max(
    xOffset / Math.sqrt(zoom?.scale || 1),
    minOffset
  );

  const textX =
    text_position === "left" ? x - scaledXOffset : x + scaledXOffset;
  const textAnchor = text_position === "left" ? "end" : "start";

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={isHovered ? circleRadius * 1.4 : circleRadius}
        fill="#22B148"
        stroke="#fff"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className="transition-all duration-300 ease-in-out cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      />

      <text
        x={textX}
        y={y + 0.3}
        className="cursor-pointer"
        fill="#fff"
        fontSize={fontSize}
        fontWeight="500"
        textAnchor={textAnchor}
        dominantBaseline="middle"
        filter="url(#text-shadow)"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        {label}
      </text>
    </g>
  );
};
