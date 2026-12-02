import config from '@payload-config';
import { generatePageMetadata, RootPage } from '@payloadcms/next/views';
import { notFound } from 'next/navigation';
import { canBootstrapAdmin } from '@/lib/payload-access';
import { isPayloadConfigured } from '@/lib/payload-env';
import { importMap } from '../importMap';

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export function generateMetadata(args: Args) {
  if (!isPayloadConfigured()) return { title: '콘텐츠 관리 준비' };
  return generatePageMetadata({ config, ...args });
}

export default async function AdminPage(args: Args) {
  if (!isPayloadConfigured()) notFound();
  const { segments } = await args.params;
  if (segments?.[0] === 'create-first-user' && !canBootstrapAdmin({
    nodeEnv: process.env.NODE_ENV, vercel: process.env.VERCEL, allow: process.env.PAYLOAD_ALLOW_FIRST_USER,
  })) notFound();
  return RootPage({ config, ...args, importMap });
}
