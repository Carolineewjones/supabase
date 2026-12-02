import { createClient } from '@supabase/supabase-js'

// The Supabase project's address and publishable ("anon") key. Both are safe
// to show in the web page; the database rules decide who may see and change
// what. They live in app/.env so the GitHub Pages build has them too.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
