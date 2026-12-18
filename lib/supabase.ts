import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const rawSupabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function stripWrappingQuotes(value?: string): string {
  const trimmed = (value || '').trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

/**
 * Normalizes and validates Supabase public configuration from environment variables.
 * Prevents runtime crashes like "Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL."
 */
export function resolveSupabaseConfig(): {
  url: string;
  anonKey: string;
  isConfigured: boolean;
} {
  let url = stripWrappingQuotes(rawSupabaseUrl);
  const anonKey = stripWrappingQuotes(rawSupabaseAnonKey);

  if (
    url &&
    !/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(url) &&
    /^[a-z0-9-]+\.supabase\.[a-z.]+(\/.*)?$/i.test(url)
  ) {
    url = `https://${url}`;
  }

  let isValidHttpUrl = false;
  if (url) {
    try {
      const parsed = new URL(url);
      isValidHttpUrl = parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      isValidHttpUrl = false;
    }
  }

  const isPlaceholder =
    !url ||
    !anonKey ||
    url.includes('your-project-id') ||
    url.includes('placeholder.supabase.co') ||
    anonKey.includes('your-anon-public-key') ||
    anonKey === 'placeholder-key';

  return {
    url,
    anonKey,
    isConfigured: isValidHttpUrl && !isPlaceholder,
  };
}

// Lazy singleton — only instantiate if env vars are present.
// This prevents build-time crashes during static page generation.
let _supabase: SupabaseClient | null = null;

function getSupabase(): SupabaseClient {
  if (_supabase) return _supabase;
  const { url, anonKey, isConfigured } = resolveSupabaseConfig();

  if (!isConfigured) {
    console.warn(
      '[SoTI] Supabase env vars missing, placeholder, or invalid HTTP(S) URL. ' +
      'Set valid NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
    _supabase = createBrowserClient('https://placeholder.supabase.co', 'placeholder-key');
    return _supabase;
  }

  _supabase = createBrowserClient(url, anonKey);
  return _supabase;
}

// Named export for direct use
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as unknown as Record<string | symbol, unknown>)[prop];
  },
});
