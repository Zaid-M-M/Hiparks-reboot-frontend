"use client";
import React, { useState, useEffect } from "react";
import BlogGrid from "./BlogGrid"; // Reuse grid for white paper cards
import LoadMoreButton from "./LoadMoreButton";
import cmsApi from "@/src/lib/cmsApi";

const WhitePaperTabContent = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const postsPerPage = 6;

  const fetchPapers = async (page = 1) => {
    setLoading(true);
    try {
      const params = { per_page: postsPerPage, page };
      // Use CMS or static API
      const result = await cmsApi.getWhitePapers(params);

      if (result.success) {
        const data = result.data || [];
        if (page === 1) setPapers(data);
        else setPapers((prev) => [...prev, ...data]);
        setHasMore(data.length >= postsPerPage);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPapers(1);
    setCurrentPage(1);
  }, []);

  const loadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchPapers(nextPage);
  };

  if (loading && papers.length === 0)
    return <div className="text-center py-10">Loading White Papers...</div>;

  if (papers.length === 0)
    return <div className="text-center py-10">No white papers found.</div>;

  return (
    <>
      <BlogGrid blogs={papers} /> {/* Reuse BlogGrid for white paper cards */}
      {hasMore && <LoadMoreButton onLoadMore={loadMore} loading={loading} />}
    </>
  );
};

export default WhitePaperTabContent;
