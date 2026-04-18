/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Removed appDir to avoid conflicts
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/products',
        permanent: true,
      },
    ]
  },
  // Updated images configuration to use remotePatterns (fixing the deprecation warning)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true
  }
}

module.exports = nextConfig
