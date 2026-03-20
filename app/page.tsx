'use client'

import { useState, useRef } from 'react'

const FREELANCER_TYPES = [
  'Web Developer',
  'UI/UX Designer',
  'Copywriter',
  'Content Writer',
  'SEO Specialist',
  'Social Media Manager',
  'Video Editor',
  'Graphic Designer',
  'Data Analyst',
  'Mobile Developer',
  'DevOps Engineer',
  'Virtual Assistant',
  'Marketing Consultant',
  'Other',
]

const EXAMPLE_JOB = `We need a freelance React developer to build a customer dashboard for our SaaS product. The dashboard should display real-time usage metrics, billing history, and allow users to manage their subscription. We're a 10-person startup and need this delivered in about 4 weeks. Looking for someone with TypeScript experience and an eye for clean UI.`

export default function Home() {
  const [jobDescription, setJobDescription] = useState('')
  const [freelancerName, setFreelancerName] = useState('')
  const [freelancerType, setFreelancerType] = useState('Web Developer')
  const [rate, setRate] = useState('')
  const [proposal, setProposal] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const proposalRef = useRef<HTMLDivElement>(null)
  const shareUrlRef = useRef<HTMLDivElement>(null)

  async function generateProposal() {
    if (!jobDescription.trim()) {
      setError('Please paste a job description first.')
      return
    }
    if (!freelancerName.trim()) {
      setError('Please enter your name.')
      return
    }
    setError('')
    setProposal('')
    setShareUrl('')
    setSaved(false)
    setLoading(true)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, freelancerName, freelancerType, rate }),
      })

      if (!res.ok) throw new Error('Generation failed')

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      let text = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        setProposal(text)
        // scroll to proposal
        if (proposalRef.current) {
          proposalRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }
      }
    } catch (e) {
      setError('Something went wrong. Check your API key in .env and try again.')
    } finally {
      setLoading(false)
    }
  }

  async function saveAndShare() {
    if (!proposal) return
    setSaving(true)
    try {
      const res = await fetch('/api/proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, freelancerName, freelancerType, rate, proposalText: proposal }),
      })
      const data = await res.json()
      const url = `${window.location.origin}/p/${data.id}`
      setShareUrl(url)
      setSaved(true)
      setTimeout(() => {
        shareUrlRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 100)
    } catch {
      setError('Could not save proposal. Check Supabase config.')
    } finally {
      setSaving(false)
    }
  }

  async function copyText(text: string, isLink = false) {
    await navigator.clipboard.writeText(text)
    if (isLink) {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 3000)
    } else {
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    }
  }

  function loadExample() {
    setJobDescription(EXAMPLE_JOB)
  }

  const canGenerate = jobDescription.trim().length > 20 && freelancerName.trim().length > 1

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* ── Nav ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 32px', borderBottom: '1px solid var(--border)',
        background: 'var(--bg)', position: 'sticky', top: 0, zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28, background: 'var(--accent)', borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M9 12h6m-3-3v6M3 12a9 9 0 1118 0 9 9 0 01-18 0z" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.02em' }}>FreelanceOS</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text2)', background: 'var(--bg2)', padding: '4px 10px', borderRadius: 20 }}>
            100% free
          </span>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ textAlign: 'center', padding: '72px 24px 56px', maxWidth: 720, margin: '0 auto' }}>
        <div className="fade-up-1" style={{
          display: 'inline-block', background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 500,
          color: 'var(--text2)', marginBottom: 24, letterSpacing: '0.04em',
        }}>
          ✦ AI-POWERED · FREE FOREVER · NO ACCOUNT NEEDED
        </div>
        <h1 className="display fade-up-2" style={{ fontSize: 'clamp(36px, 6vw, 62px)', marginBottom: 20 }}>
          Win more clients.<br />
          <span style={{ color: 'var(--accent)' }}>In 15 seconds.</span>
        </h1>
        <p className="fade-up-3" style={{ fontSize: 17, color: 'var(--text2)', maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.65 }}>
          Paste any job description. Get a professional, personalised proposal instantly.
          Track if they opened it. Convert to a contract. Get paid.
        </p>
        <div className="fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', fontSize: 13, color: 'var(--text3)' }}>
          {['No login required', '15-second proposals', 'Open tracking', 'Shareable link'].map(f => (
            <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
                <path d="M5 12l5 5L19 7" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* ── Generator Form ── */}
      <section style={{ maxWidth: 740, margin: '0 auto', padding: '0 20px 80px' }}>
        <div style={{
          background: 'var(--white)', border: '1px solid var(--border)',
          borderRadius: var_radius_lg(), boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
        }}>
          {/* Form header */}
          <div style={{ padding: '24px 28px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
              {['STEP 1 — PASTE JOB', 'STEP 2 — YOUR INFO', 'STEP 3 — GENERATE'].map((s, i) => (
                <div key={s} style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: '0.06em',
                  color: i === 0 ? 'var(--accent)' : 'var(--text3)',
                  paddingBottom: 16, borderBottom: i === 0 ? '2px solid var(--accent)' : 'none',
                  cursor: 'default',
                }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: '24px 28px' }}>

            {/* Job description */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
                  Job description or client brief
                </label>
                <button
                  onClick={loadExample}
                  style={{
                    fontSize: 12, color: 'var(--accent)', background: 'none',
                    border: 'none', cursor: 'pointer', padding: '2px 0', fontFamily: 'inherit',
                    textDecoration: 'underline', textDecorationStyle: 'dotted',
                  }}
                >
                  Load example
                </button>
              </div>
              <textarea
                value={jobDescription}
                onChange={e => setJobDescription(e.target.value)}
                placeholder="Paste the job posting, client email, or project brief here…"
                rows={7}
                style={{
                  width: '100%', padding: '14px 16px', fontSize: 14,
                  fontFamily: 'inherit', lineHeight: 1.6, color: 'var(--text)',
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', resize: 'vertical',
                  transition: 'border-color 0.15s',
                  outline: 'none',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 5 }}>
                {jobDescription.length} chars · The more detail, the better the proposal
              </div>
            </div>

            {/* Three info fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 24 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                  Your name
                </label>
                <input
                  type="text"
                  value={freelancerName}
                  onChange={e => setFreelancerName(e.target.value)}
                  placeholder="Alex Johnson"
                  style={inputStyle()}
                  onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                  Your specialty
                </label>
                <select
                  value={freelancerType}
                  onChange={e => setFreelancerType(e.target.value)}
                  style={{ ...inputStyle(), cursor: 'pointer' }}
                >
                  {FREELANCER_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                  Your rate (optional)
                </label>
                <input
                  type="text"
                  value={rate}
                  onChange={e => setRate(e.target.value)}
                  placeholder="$85/hr or $3,200 flat"
                  style={inputStyle()}
                  onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: '#FEF2F0', border: '1px solid #FACCBE', borderRadius: 'var(--radius)',
                padding: '10px 14px', fontSize: 13, color: '#C13F1E', marginBottom: 16,
              }}>
                {error}
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={generateProposal}
              disabled={loading || !canGenerate}
              style={{
                width: '100%', padding: '15px 24px', fontSize: 15, fontWeight: 600,
                fontFamily: 'inherit', background: canGenerate && !loading ? 'var(--accent)' : 'var(--bg3)',
                color: canGenerate && !loading ? 'white' : 'var(--text3)',
                border: 'none', borderRadius: 'var(--radius)', cursor: canGenerate && !loading ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: 8,
                transform: 'scale(1)',
              }}
              onMouseEnter={e => { if (canGenerate && !loading) (e.target as HTMLButtonElement).style.background = 'var(--accent2)' }}
              onMouseLeave={e => { if (canGenerate && !loading) (e.target as HTMLButtonElement).style.background = 'var(--accent)' }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite', display: 'inline-block',
                  }} />
                  Writing your proposal…
                </>
              ) : (
                <>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      fill="currentColor"/>
                  </svg>
                  Generate proposal
                </>
              )}
            </button>
          </div>
        </div>

        {/* ── Proposal Output ── */}
        {(proposal || loading) && (
          <div ref={proposalRef} style={{ marginTop: 32 }}>
            <div style={{
              background: 'var(--white)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow)',
              overflow: 'hidden',
            }}>
              {/* Output header */}
              <div style={{
                padding: '16px 24px', borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: 'var(--bg)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: loading ? 'var(--accent)' : 'var(--success)',
                    animation: loading ? 'pulse 1s ease infinite' : 'none',
                  }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>
                    {loading ? 'Writing your proposal…' : 'Proposal ready'}
                  </span>
                </div>
                {!loading && proposal && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <ActionButton onClick={() => copyText(proposal)} icon="copy">
                      {copied ? 'Copied!' : 'Copy text'}
                    </ActionButton>
                    <ActionButton
                      onClick={saveAndShare}
                      icon="share"
                      primary={!saved}
                      loading={saving}
                    >
                      {saved ? 'Link saved ✓' : 'Get share link'}
                    </ActionButton>
                  </div>
                )}
              </div>

              {/* Proposal content */}
              <div style={{ padding: '32px 36px', minHeight: 200 }}>
                {loading && !proposal && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[90, 70, 85, 60, 75].map((w, i) => (
                      <div key={i} style={{
                        height: 14, borderRadius: 4,
                        background: `linear-gradient(90deg, var(--bg2) 25%, var(--bg3) 50%, var(--bg2) 75%)`,
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 1.4s ease infinite',
                        width: `${w}%`,
                      }} />
                    ))}
                  </div>
                )}
                <div
                  style={{
                    fontSize: 14.5, lineHeight: 1.85, color: 'var(--text)',
                    fontFamily: 'inherit',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {proposal}
                  {loading && proposal && (
                    <span style={{
                      display: 'inline-block', width: 2, height: '1em',
                      background: 'var(--accent)', marginLeft: 2,
                      animation: 'pulse 0.8s ease infinite', verticalAlign: 'middle',
                    }} />
                  )}
                </div>
              </div>

              {shareUrl && (
                <div ref={shareUrlRef} style={{
                  padding: '16px 24px', borderTop: '1px solid var(--border)',
                  background: '#F0FDF6', display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="var(--success)" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="var(--success)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <div style={{ flex: 1, fontSize: 13 }}>
                    <span style={{ color: 'var(--text2)' }}>Shareable link: </span>
                    <a href={shareUrl} target="_blank" style={{ color: 'var(--success)', fontWeight: 500, wordBreak: 'break-all' }}>
                      {shareUrl}
                    </a>
                  </div>
                  <ActionButton onClick={() => copyText(shareUrl, true)} icon="copy">
                    {copiedLink ? '✓ Copied!' : 'Copy link'}
                  </ActionButton>
                </div>
              )}
            </div>

            {/* Next steps hint */}
            {!loading && proposal && (
              <div style={{
                marginTop: 20, padding: '16px 20px', background: 'var(--bg2)',
                borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--text2)',
                border: '1px solid var(--border)',
              }}>
                <strong style={{ color: 'var(--text)' }}>What to do next →</strong> Review and personalise the proposal above.
                Click <em>Get share link</em> to save it and send the link to your client.
                They can read it online — you'll see when they open it.
              </div>
            )}
          </div>
        )}
      </section>

      {/* ── Social proof / Features ── */}
      <section style={{
        borderTop: '1px solid var(--border)', padding: '64px 24px',
        background: 'var(--bg2)',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 className="display" style={{ textAlign: 'center', fontSize: 28, marginBottom: 12 }}>
            Built for the 76 million freelancers<br />tired of admin eating their day
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text2)', fontSize: 15, marginBottom: 48 }}>
            Existing tools cost $25–$79/month and still require manual proposal writing. We don't.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { icon: '⚡', title: '15-second proposals', desc: 'AI reads the job description and writes a professional, tailored proposal instantly.' },
              { icon: '👁', title: 'Open tracking', desc: 'Know the moment your client opens the proposal. Follow up at exactly the right time.' },
              { icon: '📄', title: 'Auto contract', desc: 'One click converts your accepted proposal into a plain-English contract.' },
              { icon: '🔗', title: 'Shareable link', desc: 'No PDF attachments. Send a clean link. Clients see it beautifully on any device.' },
              { icon: '🆓', title: 'Free forever', desc: 'No credit card. No trial period. No account needed to generate your first proposal.' },
              { icon: '🌍', title: 'Works globally', desc: 'Freelancers in 190+ countries. Proposals adapt to your specialty and market.' },
            ].map(f => (
              <div key={f.title} style={{
                background: 'var(--white)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: '20px 22px',
              }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: '1px solid var(--border)', padding: '24px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 13, color: 'var(--text3)',
      }}>
        <span>FreelanceOS — free tools for independent professionals</span>
        <span>Built with Next.js · Deployed on Vercel</span>
      </footer>

    </div>
  )
}

// ─── Helper components ───────────────────────────────────────────────────────

function inputStyle(): React.CSSProperties {
  return {
    width: '100%', padding: '10px 12px', fontSize: 13.5,
    fontFamily: 'inherit', color: 'var(--text)',
    background: 'var(--bg)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', outline: 'none',
    transition: 'border-color 0.15s',
    appearance: 'none',
  }
}

function var_radius_lg() { return 'var(--radius-lg)' }

function ActionButton({
  children, onClick, icon, primary = false, loading = false,
}: {
  children: React.ReactNode
  onClick: () => void
  icon: string
  primary?: boolean
  loading?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        padding: '7px 14px', fontSize: 12.5, fontWeight: 500,
        fontFamily: 'inherit', cursor: loading ? 'wait' : 'pointer',
        border: primary ? 'none' : '1px solid var(--border)',
        borderRadius: 6,
        background: primary ? 'var(--accent)' : 'var(--white)',
        color: primary ? 'white' : 'var(--text)',
        transition: 'all 0.12s',
        display: 'flex', alignItems: 'center', gap: 5,
      }}
    >
      {loading ? (
        <span style={{
          width: 12, height: 12, border: '1.5px solid rgba(0,0,0,.2)',
          borderTopColor: 'var(--text)', borderRadius: '50%',
          animation: 'spin 0.7s linear infinite', display: 'inline-block',
        }} />
      ) : icon === 'copy' ? (
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
          <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ) : (
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      {children}
    </button>
  )
}