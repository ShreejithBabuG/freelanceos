import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type Proposal = {
  id: string
  created_at: string
  freelancer_name: string
  freelancer_type: string
  rate: string
  job_description: string
  proposal_text: string
  opens: number
  status: 'sent' | 'opened' | 'accepted' | 'declined'
}
