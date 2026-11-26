/** @type {import('next').NextConfig} */
const basePath = "/kita-sonnennest";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath + "/",
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
