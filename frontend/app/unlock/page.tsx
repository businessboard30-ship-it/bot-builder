import { Suspense } from 'react'
import { UnlockStatus } from './unlock-status'

export default function UnlockPage() {
  return <Suspense fallback={<main className="bb-unlock"><div className="bb-unlock-wrap"><p className="bb-unlock-kicker">PRIME BOT × WELCOME BOT // BUILDER ACCESS</p><p className="bb-unlock-lead">Checking unlock status…</p></div></main>}>
    <UnlockStatus />
  </Suspense>
}
