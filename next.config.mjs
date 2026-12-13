/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Each route becomes <route>/index.html, so any static server can serve it directly.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
