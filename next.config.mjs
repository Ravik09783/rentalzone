/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets several dev servers / builds run side by side (NEXT_DIST_DIR=.next-x).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    // Old CRA admin URLs, kept working for bookmarks.
    return [
      { source: "/bill", destination: "/admin/billing", permanent: false },
      { source: "/invoice", destination: "/admin/invoices", permanent: false },
    ];
  },
};

export default nextConfig;
