import React from "react";
import BlogDetailWrapper from "@/components/insights/BlogDetailWrapper";

const BlogDetailPage = async ({ params }) => {
  const { slug } = await params;
  return <BlogDetailWrapper slug={slug} />;
};

export default BlogDetailPage;