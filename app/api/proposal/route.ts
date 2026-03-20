import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { jobDescription, freelancerName, freelancerType, rate, proposalText } = await req.json()
  if (!proposalText || !freelancerName)
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

  const { data, error } = await supabase
    .from('proposals')
    .insert({
      freelancer_name: freelancerName,
      freelancer_type: freelancerType,
      rate: rate || '',
      job_description: jobDescription,
      proposal_text: proposalText,
    })
    .select('id')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ id: data.id })
}
