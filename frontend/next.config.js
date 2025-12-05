/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for development
  reactStrictMode: true,
  
  // Configure image optimization with remote patterns (newer format)
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/**',
      },
    ],
  },
  
  // Disable trailing slashes to prevent routing issues
  trailingSlash: false,
  
  // Enable server actions
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  },
  
  // Configure Turbopack
  turbopack: {},
  
  // Webpack configuration (only used in production)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
}

// For production builds
if (process.env.NODE_ENV === 'production') {
  // You can add production-specific config here
  // nextConfig.output = 'export';
  // nextConfig.images.unoptimized = true;
}

module.exports = nextConfig
