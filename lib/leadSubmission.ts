import { supabase, resolveSupabaseConfig } from '@/lib/supabase';

interface SubmitLeadOptions {
  table: 'devis' | 'messages';
  record: Record<string, unknown>;
  apiEndpoint: '/api/devis' | '/api/contact';
  apiPayload: Record<string, unknown>;
}

/**
 * Persists a lead record in Supabase when configured and triggers the email API fallback.
 * Succeeds if either the database insert or a non-simulated email send succeeds.
 */
export async function submitLeadWithFallback({
  table,
  record,
  apiEndpoint,
  apiPayload,
}: SubmitLeadOptions): Promise<void> {
  const { isConfigured } = resolveSupabaseConfig();
  let dbSaved = false;
  let dbErrorMessage = '';

  if (isConfigured) {
    try {
      const { error: dbError } = await supabase.from(table).insert([record]);
      if (dbError) {
        dbErrorMessage = dbError.message;
        console.warn(`Supabase ${table} insert failed, falling back to ${apiEndpoint}:`, dbError);
      } else {
        dbSaved = true;
      }
    } catch (dbErr) {
      dbErrorMessage = dbErr instanceof Error ? dbErr.message : '';
      console.warn(`Supabase ${table} insert threw, falling back to ${apiEndpoint}:`, dbErr);
    }
  }

  let emailSent = false;
  try {
    const res = await fetch(apiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(apiPayload),
    });
    if (res.ok) {
      const json = await res.json().catch(() => ({}));
      emailSent = !json?.simulated;
    }
  } catch (apiErr) {
    console.warn(`API ${apiEndpoint} request failed:`, apiErr);
  }

  if (!dbSaved && !emailSent) {
    throw new Error(
      dbErrorMessage && !dbErrorMessage.toLowerCase().includes('supabaseurl')
        ? dbErrorMessage
        : "L'envoi automatique est temporairement indisponible (configuration serveur incomplète). Veuillez nous contacter directement par téléphone ou WhatsApp."
    );
  }
}
