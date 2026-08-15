/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {},
  // Optimize for Windows file system
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        ignored: /node_modules/,
        poll: 1000, // Check for changes every second to reduce CPU load
      };
    }
    return config;
  },
};

export default nextConfig;
