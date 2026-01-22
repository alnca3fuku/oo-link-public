import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  reactStrictMode: true,
  experimental: {
    authInterrupts: true,
    serverActions: {
      bodySizeLimit: "10MB"
    }
  },
  turbopack: {
    resolveExtensions: ['.mdx', '.tsx', '.ts', '.jsx', '.js', '.json'],
  },
  serverExternalPackages: ["pdf-parse", "@napi-rs/canvas"]
}

export default nextConfig
