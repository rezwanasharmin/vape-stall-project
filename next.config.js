/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // As per mentor rule: Never use Next.js server image optimization (Cloudinary CDN handles caching & optimization)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'vapstall.ae',
      },
    ],
  },
};

module.exports = nextConfig;
