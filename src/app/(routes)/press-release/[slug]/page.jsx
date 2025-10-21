import React from "react";
import PDHero from "../components/PDHero";
import PDContent from "../components/PDContent";
import { ReactLenis } from "lenis/react";

const page = async ({ params }) => {
  const { slug } = await params;
  return (
    <ReactLenis root>
      <div className="w-full min-h-screen bg-white">
        <PDHero slug={slug} />
        <PDContent slug={slug} />
      </div>
    </ReactLenis>
  );
};

export default page;
