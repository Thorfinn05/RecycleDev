
import { createClient } from '@supabase/supabase-js';
import { supabaseConfig } from './env';

// Supabase configuration from env.ts
const supabaseUrl = supabaseConfig.url;
const supabaseKey = supabaseConfig.anonKey;

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };