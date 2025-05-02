
import { createClient } from '@supabase/supabase-js';
import { supabaseConfig } from './env';

// Supabase configuration from env.ts
const supabaseUrl = 'https://ikfoifzxhqhiqkqkuuya.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrZm9pZnp4aHFoaXFrcWt1dXlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ3MzQyMzAsImV4cCI6MjA2MDMxMDIzMH0.jkr-j4nw6Zis-CyMiDZI_yrxpHGaJC99yXrpigU_kTg';

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };