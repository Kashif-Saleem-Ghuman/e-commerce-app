/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    esmExternals: true,
  },
  webpack: (config) => {
    config.resolve.extensionAlias = {
      '.js': ['.js', '.ts', '.tsx'],
    };
    return config;
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",           // Frontend calls /api/*
        destination: "http://localhost:8000/api/:path*", // Proxy to backend
      },
    ];
  },
};

export default nextConfig;
