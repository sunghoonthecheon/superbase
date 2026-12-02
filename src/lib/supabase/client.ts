import 'server-only';
import { createClient } from '@supabase/supabase-js';

// Public media access only. Add SSR cookie/session handling when Auth is needed.
export function createSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Supabase URL과 publishable key를 .env.local에 설정해주세요.');
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
