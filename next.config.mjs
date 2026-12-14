/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Inline the (small) Tailwind CSS into each HTML file: removes the render-blocking stylesheet request.
  experimental: { inlineCss: true },
};
export default nextConfig;