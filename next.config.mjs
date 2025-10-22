/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['localhost'],
  },
  // Production optimizasyonları
  reactStrictMode: process.env.NODE_ENV === 'production',
  compress: true,
  poweredByHeader: false,
  
  // Output optimizasyonu - cPanel için export kullan
  // output: 'standalone',
  
  // External packages
  serverExternalPackages: ['mysql2'],
  
  // Experimental optimizations
  experimental: {
    optimizeCss: true,
  },
  
  // Cache optimizasyonu
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },
  
  // Production için güvenlik
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig
