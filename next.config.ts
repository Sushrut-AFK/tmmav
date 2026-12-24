import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true, qualities: [75, 90] },
};
export default config;
