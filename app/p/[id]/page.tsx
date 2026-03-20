import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: proposal, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !proposal) notFound()

  supabase
    .from('proposals')
    .update({ opens: (proposal.opens || 0) + 1, status: 'opened' })
    .eq('id', id)
    .then(() => {})

  const date = new Date(proposal.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF7', fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{
        padding: '14px 32px', borderBottom: '1px solid #DEDAD2',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: '#FFFFFF',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 24, height: 24, background: '#E05C30', borderRadius: 5,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
              <path d="M9 12h6m-3-3v6M3 12a9 9 0 1118 0 9 9 0 01-18 0z" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1C1A' }}>FreelanceOS</span>
        </div>
        <span style={{ fontSize: 12, color: '#9A9A96', background: '#F2F0EB', padding: '4px 10px', borderRadius: 20 }}>
          Proposal · {date}
        </span>
      </div>

      <div style={{ maxWidth: 680, margin: '48px auto', padding: '0 24px 80px' }}>
        <div style={{
          background: '#FFFFFF', border: '1px solid #DEDAD2', borderRadius: 14,
          padding: '24px 28px', marginBottom: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: '#9A9A96', marginBottom: 4 }}>
              PROPOSAL FROM
            </div>
            <div style={{ fontSize: 20, fontWeight: 500, color: '#1C1C1A' }}>
              {proposal.freelancer_name}
            </div>
            <div style={{ fontSize: 13, color: '#5A5A56', marginTop: 2 }}>
              {proposal.freelancer_type}{proposal.rate ? ` · ${proposal.rate}` : ''}
            </div>
          </div>
          <div style={{
            width: 52, height: 52, background: '#FFF0EB', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 500, color: '#E05C30',
          }}>
            {proposal.freelancer_name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{
          background: '#FFFFFF', border: '1px solid #DEDAD2', borderRadius: 14,
          padding: '36px 40px', boxShadow: '0 1px 3px rgba(0,0,0,.04), 0 8px 32px rgba(0,0,0,.06)',
        }}>
          <div style={{
            fontSize: 15.5, lineHeight: 1.9, color: '#1C1C1A',
            whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontWeight: 300,
          }}>
            {proposal.proposal_text}
          </div>
        </div>

        <div style={{
          marginTop: 24, background: '#FFFFFF', border: '1px solid #DEDAD2',
          borderRadius: 12, padding: '20px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
        }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 3 }}>Interested in working together?</div>
            <div style={{ fontSize: 13, color: '#5A5A56' }}>Reply directly to {proposal.freelancer_name} to move forward.</div>
          </div>
          <a href={`mailto:?subject=Re: Your proposal&body=Hi ${proposal.freelancer_name}, I have reviewed your proposal and would like to proceed.`}
            style={{
              padding: '10px 20px', background: '#E05C30', color: 'white',
              borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap',
            }}>
            Reply to accept →
          </a>
        </div>

        <div style={{ textAlign: 'center', marginTop: 40, fontSize: 12, color: '#9A9A96' }}>
          Proposal created with <a href="/" style={{ color: '#E05C30', textDecoration: 'none' }}>FreelanceOS</a>
        </div>
      </div>
    </div>
  )
}
