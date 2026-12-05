import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const schema = process.env.DB_SCHEMA || 'stg';
export function sb() {
  return createClient(url, key, { db: { schema } });
}
