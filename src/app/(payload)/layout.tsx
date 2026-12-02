import config from '@payload-config';
import '@payloadcms/next/css';
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts';
import type { ServerFunctionClient } from 'payload';
import { notFound } from 'next/navigation';
import { isPayloadConfigured } from '@/lib/payload-env';
import { importMap } from './admin/importMap';

export const dynamic = 'force-dynamic';

const serverFunction: ServerFunctionClient = async (args) => {
  'use server';
  if (!isPayloadConfigured()) notFound();
  return handleServerFunctions({ ...args, config, importMap });
};

export default function PayloadLayout({ children }: { children: React.ReactNode }) {
  if (!isPayloadConfigured()) return <html lang="ko"><body><p>관리자 설정을 준비 중입니다.</p></body></html>;
  return <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>{children}</RootLayout>;
}
