import { createClient } from '@supabase/supabase-js'
import { Database } from '@msebhosoc/types'

// These vars are loaded by dotenv-cli from packages/config/env/.env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error("Supabase URL or Service Role Key is not set in .env.local")
}

// This is your ADMIN client. It bypasses all RLS.
export const supabase = createClient<Database>(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})