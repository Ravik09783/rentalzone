// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// Hardcoded on purpose: the Vercel project still has old REACT_APP_SUPABASE_* env
// vars pointing at the deleted Supabase project, and they would override these.
// The publishable key is meant to be public; data access is controlled by RLS
// (see supabase/schema.sql).
const supabaseUrl = 'https://twuwrifewoyfvxksnysh.supabase.co';
const supabaseAnonKey = 'sb_publishable_Gt7VLMPbpV4zAk5hnkFSJQ_G4aLPGGo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
