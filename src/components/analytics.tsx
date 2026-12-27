"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

/** Anonymous page views (no cookies). What a visitor types in the search box is never sent. */
export function Analytics() {
  return (
    <VercelAnalytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.searchParams.delete("q");
        return { ...event, url: url.toString() };
      }}
    />
  );
}
