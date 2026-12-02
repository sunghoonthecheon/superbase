import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { '/*': ['./certs/supabase-root.crt'] },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'xmftoqesrlzihifymjxg.supabase.co',
      pathname: '/storage/v1/object/public/portfolio-media/**',
    }],
  },
};

export default withPayload(nextConfig);
