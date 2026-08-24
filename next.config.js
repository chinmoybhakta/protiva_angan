/** @type {import('next.config').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "**" },
    ],
  },
};

module.exports = nextConfig;