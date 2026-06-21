import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* other config options... */
  
  allowedDevOrigins: [
    'localhost:3000',
    '127.0.0.1:3000',
    '192.168.*.*' // Yeh poore local network range ko ek baar me allow kar dega!
  ],
};

export default nextConfig;