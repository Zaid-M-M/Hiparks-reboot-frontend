"use client";
import React, { useEffect, useState } from "react";
import NDHero from "./components/NDHero";
import NDContent from "./components/NDContent";
import cmsApi from "@/src/lib/cmsApi";
import FormSec from "@/components/Factory/Formsec";

const NewsDetailPage = ({ params }) => {
  const { slug } = params;
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const result = await cmsApi.getNewNewsBySlug(slug);
        if (result?.success && result.data) {
          // Validate that we have the required media_news data
          const data = result.data;
          if (data.type === "media_news" && data.acf?.m_news_description) {
            setNewsData(data);
          } else {
            console.error("Invalid media_news data format");
          }
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      }
      setLoading(false);
    };

    if (slug) {
      fetchNewsData();
    }
  }, [slug]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <NDHero slug={slug} newsData={newsData} />
      <NDContent slug={slug} newsData={newsData} />
      <FormSec />
    </>
  );
};

export default NewsDetailPage;
