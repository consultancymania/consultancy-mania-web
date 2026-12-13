import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old .html links from the design keep working.
  async redirects() {
    return [
      { source: "/home.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/scholarships.html", destination: "/scholarships", permanent: true },
      { source: "/study-in-germany.html", destination: "/study-in-germany", permanent: true },
    ];
  },
};

export default nextConfig;
