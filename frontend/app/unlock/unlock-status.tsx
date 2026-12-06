'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export function UnlockStatus() {
  const params = useSearchParams()
  const reference = params.get('reference') ?? ''
  const botId = params.get('bot_id') ?? ''
  const invalid = params.get('state') === 'invalid'
  const [status, setStatus] = useState(invalid ? 'invalid' : 'pending')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notified, setNotified] = useState(false)
  const [buyerEmail, setBuyerEmail] = useState('')
  const [buyerName, setBuyerName] = useState('')

  useEffect(() => {
    if (!reference || invalid) return
    let cancelled = false
    const check = async () => {
      try {
        const response = await fetch(`/api/unlock/status?reference=${encodeURIComponent(reference)}`, { cache: 'no-store' })
        const body = await response.json()
        if (!cancelled) {
          setStatus(body.status ?? 'pending')
          setSubmitted(Boolean(body.submitted_at))
        }
      } catch {
        if (!cancelled) setError('Status is temporarily unavailable. Please try again shortly.')
      }
    }
    void check()
    const timer = window.setInterval(check, 5000)
    return () => { cancelled = true; window.clearInterval(timer) }
  }, [reference, invalid])

  async function submitPaid() {
    setSubmitting(true)
    setError('')
    try {
      const response = await fetch('/api/selar/submit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ reference, bot_id: botId, buyer_email: buyerEmail, buyer_name: buyerName }) })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error ?? 'Unable to submit payment')
      setSubmitted(true)
      setNotified(Boolean(body.notified))
      setStatus('pending')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to submit payment')
    } finally { setSubmitting(false) }
  }

  const finalized = status === 'verified' || status === 'rejected' || status === 'invalid'
  const label = status === 'verified' ? 'Unlocked' : status === 'rejected' || status === 'invalid' ? 'Not verified' : 'Submitted — awaiting confirmation'

  return <main className="bb-unlock">
    <div className="bb-unlock-wrap">
      <div className="bb-unlock-head">
        <p className="bb-unlock-kicker">PRIME BOT × WELCOME BOT // BUILDER ACCESS</p>
        <h1>{status === 'verified' ? 'Your unlock is active.' : 'Confirm your payment'}</h1>
        <p className="bb-unlock-lead">Bot Builder unlock · $5.00 USD</p>
      </div>
      <section className="bb-unlock-panel">
        <div className="bb-unlock-order"><strong>Bot Builder unlock</strong><span>$5.00 USD</span></div>
        {reference && <p className="bb-unlock-reference">REFERENCE: {reference}</p>}
        {!finalized && !submitted && <div>
          <label className="bb-unlock-label">Name (optional)<input value={buyerName} onChange={(event) => setBuyerName(event.target.value)} maxLength={120}/></label>
          <label className="bb-unlock-label">Email (optional)<input type="email" value={buyerEmail} onChange={(event) => setBuyerEmail(event.target.value)} maxLength={320}/></label>
          <button type="button" onClick={submitPaid} disabled={!reference || !botId || submitting} className="bb-btn bb-btn-primary bb-unlock-btn">{submitting ? 'Submitting…' : "I've Paid"}</button>
        </div>}
        <p className="bb-unlock-status">{invalid ? 'The payment reference is missing or invalid.' : finalized ? label : submitted ? `Submitted — awaiting confirmation. ${notified ? 'The administrator was notified.' : 'Your submission was recorded.'} Approval is completed manually after checking the Selar sales dashboard.` : 'Tap “I\'ve Paid” after completing checkout. This notifies the administrator but does not unlock access.'}</p>
        {error && <p className="bb-unlock-error">{error}</p>}
      </section>
      <Link className="bb-btn bb-unlock-back" href="/">← Return to builder</Link>
    </div>
  </main>
}
