import config from '@payload-config';
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from '@payloadcms/next/routes';
import { canBootstrapAdmin } from '@/lib/payload-access';
import { isPayloadConfigured } from '@/lib/payload-env';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Handler = ReturnType<typeof REST_GET>;
function guarded(handler: Handler): Handler {
  return async (request, context) => {
    if (!isPayloadConfigured()) return new Response('Not Found', { status: 404 });
    const { slug } = await context.params;
    if (slug?.join('/') === 'users/first-register' && !canBootstrapAdmin({
      nodeEnv: process.env.NODE_ENV, vercel: process.env.VERCEL, allow: process.env.PAYLOAD_ALLOW_FIRST_USER,
    })) return new Response('Initial setup is disabled', { status: 403 });
    return handler(request, context);
  };
}

export const GET = guarded(REST_GET(config));
export const POST = guarded(REST_POST(config));
export const PATCH = guarded(REST_PATCH(config));
export const PUT = guarded(REST_PUT(config));
export const DELETE = guarded(REST_DELETE(config));
export const OPTIONS = guarded(REST_OPTIONS(config));
