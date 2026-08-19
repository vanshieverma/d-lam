/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // required for static export — next/image optimization needs a server
  },
  trailingSlash: true, // makes static export URLs match folder/index.html structure cleanly on shared hosting
};

module.exports = nextConfig;
