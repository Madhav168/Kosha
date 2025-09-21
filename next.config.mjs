/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {

    dangerouslyAllowSVG: true,

    remotePatterns: [
      {
        protocol: 'https', // Allows secure HTTPS images
        hostname: '**',   // From any domain
      },
      {
        protocol: 'http',  // <-- ADD THIS BLOCK to allow insecure HTTP images
        hostname: '**',   // From any domain
      },
    ],
  },
};

export default nextConfig;