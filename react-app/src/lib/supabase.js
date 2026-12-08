import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

if (Boolean(supabaseUrl) !== Boolean(publishableKey)) {
  throw new Error(
    'Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY together in react-app/.env.local.',
  )
}

export const supabase = supabaseUrl
  ? createClient(supabaseUrl, publishableKey)
  : null

export function getSupabaseClient() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Copy react-app/.env.example to react-app/.env.local and set both public project values.',
    )
  }

  return supabase
}
