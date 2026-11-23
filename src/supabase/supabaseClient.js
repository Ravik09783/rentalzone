// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// Values come from .env (REACT_APP_SUPABASE_URL / REACT_APP_SUPABASE_ANON_KEY).
// Fallbacks are used when the hosting platform doesn't have the env vars set.
// The publishable key is safe to ship in the browser; access is controlled by RLS.
const supabaseUrl =
  process.env.REACT_APP_SUPABASE_URL || 'https://twuwrifewoyfvxksnysh.supabase.co';
const supabaseAnonKey =
  process.env.REACT_APP_SUPABASE_ANON_KEY || 'sb_publishable_Gt7VLMPbpV4zAk5hnkFSJQ_G4aLPGGo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
