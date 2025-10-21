// lib/fetchSingleTab.js
import { formatCaseStudies } from "@/src/utils/formatters/formatCaseStudies";
import { formatEvents } from "@/src/utils/formatters/formatEvents";
import { formatNews } from "@/src/utils/formatters/formatNews";
import { formatPosts } from "@/src/utils/formatters/formatPosts";
import { formatPressRelease } from "@/src/utils/formatters/formatPressRelease";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE;

// Map tabs to endpoints and formatters
const tabMap = {
  0: { endpoint: "/client_stories", formatter: formatCaseStudies }, // Case Studies
  1: { endpoint: "/posts", formatter: formatPosts }, // Blog
  2: { endpoint: "/media_news", formatter: formatNews }, // News
  3: { endpoint: "/events", formatter: formatEvents }, // Events
  4: { endpoint: "/press_release", formatter: formatPressRelease }, // Press Release
};

export async function fetchTabContent(tabIndex) {
  const tab = tabMap[tabIndex];
  if (!tab) return [];

  try {
    const res = await fetch(`${BASE_URL}${tab.endpoint}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
    const data = await res.json();
    console.log(JSON.stringify(tab.formatter(data).slice(0, 5)[0].title));
    return tab.formatter(data).slice(0, 5);
  } catch (error) {
    console.error("Error fetching tab content:", error);
    return [];
  }
}
