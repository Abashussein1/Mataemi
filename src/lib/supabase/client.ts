"use client";

import { createClient } from "@supabase/supabase-js";

type SupabaseClient = ReturnType<typeof createClient>;
let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (client) return client;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "إعدادات Supabase غير مكتملة. تحقق من NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY في إعدادات Netlify."
    );
  }

  client = createClient(supabaseUrl, supabaseKey);
  return client;
}

// Create the Supabase client only when it is actually used in the browser.
// This prevents Next.js prerendering from failing while importing client pages.
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, property) {
    const instance = getClient();
    return Reflect.get(instance, property, instance);
  },
});
