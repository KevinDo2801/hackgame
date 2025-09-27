import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://xxgbevjgymxrgbezakkz.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4Z2JldmpneW14cmdiZXpha2t6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5OTkzMDYsImV4cCI6MjA3NDU3NTMwNn0.hH3SIo6ma0sc5pGRSYDc2HsIBDRDyxAzd3o2Tp2tCt8"

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:')
  console.error('VITE_SUPABASE_URL:', supabaseUrl ? '✓' : '✗')
  console.error('VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? '✓' : '✗')
  console.error('Please create a .env file with your Supabase credentials.')
  throw new Error('Missing Supabase environment variables. Please check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
