/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Local images in /public — no remote host needed
    unoptimized: false,
  },
};

module.exports = nextConfig;
