import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Off, so the page of a deleted article answers a real 404 and never its old content.
  cacheComponents: false,
}

export default nextConfig
