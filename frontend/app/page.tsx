import Link from 'next/link'
import type { ReactNode } from 'react'

const steps = [
  ['STEP 01', 'Choose your features', 'Pick the capabilities your bot needs and shape its first version around a real use case.'],
  ['STEP 02', 'Configure your bot', 'Follow the guided setup in Discord, review your choices and complete the required details.'],
  ['STEP 03', 'Launch and manage', 'Create your bot, then use the management commands to review modules and check for updates.'],
]
const faqs: Array<[string, ReactNode]> = [
  ['Where do I start building?', <>Open Discord and run <code>/build</code> with the Bot Builder. The guided flow takes you through the available setup steps.</>],
  ['Where can I manage my bots?', <>Run <code>/mybots</code> in Discord to see your generated bots and manage their available modules.</>],
  ['Can I update my bot later?', <>Yes. Use <code>/build update</code> to check your generated bots for available module updates.</>],
  ['Do I need coding experience?', <>The guided builder helps you get started without writing a bot from scratch. You should still understand the features you enable and how to manage your bot responsibly.</>],
  ['How can a Discord bot make money?', <>A bot can become a business when it solves a problem people care about. Creators may monetize through premium features, subscriptions, paid access or services. There is no guaranteed income: results depend on demand, quality, marketing, support and sustained work.</>],
  ['Can a bot make thousands or even millions?', <>Successful software products can reach significant revenue, but those outcomes are rare and never guaranteed. Start with a useful product, listen to users, improve consistently and earn trust. Treat it like building a business.</>],
  ['How many bots can I create?', <>The current builder allows up to three generated bots per account. Use <code>/mybots</code> to review your existing bots.</>],
  ['Where can I get help?', <>Visit the PRIME BOT support server for setup help and troubleshooting.</>],
]

function Mark() {
  return <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><polygon points="16,2 28,9 28,23 16,30 4,23 4,9"/><polygon points="16,8 23,12 23,20 16,24 9,20 9,12" opacity=".6"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/></svg>
}

export default function Home() {
  return <main className="bb-page">
    <a className="bb-skip" href="#main">Skip to content</a>
    <header className="bb-header"><div className="bb-wrap bb-header-inner">
      <Link className="bb-brand" href="https://prime-bot-site.pages.dev/"><Mark/><span>PRIME BOT <i>×</i> WELCOME BOT<small>BOT BUILDER</small></span></Link>
      <nav className="bb-nav" aria-label="Main navigation"><a href="#how">How it works</a><a href="#features">Features</a><a href="#faq">FAQ</a><a href="https://prime-bot-site.pages.dev/">Main website</a></nav>
      <a className="bb-btn bb-btn-primary bb-header-cta" href="https://discord.com/app">Open Discord <b>↗</b></a>
      <details className="bb-mobile-nav"><summary aria-label="Open navigation"><span/><span/></summary><div className="bb-mobile-menu"><a href="#how">How it works</a><a href="#features">Features</a><a href="#faq">FAQ</a><a href="https://prime-bot-site.pages.dev/">Main website</a><a href="https://discord.com/app">Open Discord</a></div></details>
    </div></header>

    <section className="bb-hero" id="main"><div className="bb-wrap bb-hero-inner">
      <p className="bb-eyebrow"><span/> DISCORD BOT BUILDER // PRIME SYSTEMS</p>
      <h1>Build a bot.<br/><em>Build something bigger.</em></h1>
      <p className="bb-subtitle">Your idea. Your Discord bot. Your next move.</p>
      <p className="bb-lead">Create and manage your own Discord bots through a guided experience. Start in Discord, choose what your bot should do, and keep improving it as your community grows.</p>
      <div className="bb-actions"><a className="bb-btn bb-btn-primary" href="https://discord.com/app">Start building in Discord <b>↗</b></a><a className="bb-btn" href="#how">See how it works</a></div>
      <p className="bb-command">GET STARTED WITH <code>/build</code> IN DISCORD</p>
    </div></section>

    <div className="bb-wrap"><div className="bb-stats"><div><strong>01</strong><span>Guided creation</span></div><div><strong>03</strong><span>Bot slots per account</span></div><div><strong>∞</strong><span>Room to improve</span></div></div></div>

    <section className="bb-section" id="how"><div className="bb-wrap">
      <div className="bb-section-head"><p className="bb-eyebrow">THE PROCESS</p><h2>From idea to online.</h2><p className="bb-lead">A guided flow keeps the important decisions clear, so you can focus on what your bot should do.</p></div>
      <div className="bb-grid bb-grid-3">{steps.map(([number,title,body])=><article className="bb-card" key={number}><span className="bb-card-number">{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </div></section>

    <section className="bb-section bb-section-alt" id="features"><div className="bb-wrap">
      <div className="bb-section-head"><p className="bb-eyebrow">BUILT TO GROW WITH YOU</p><h2>More than a starting point.</h2><p className="bb-lead">Build around a real use case, then use the management tools to keep your bot useful over time.</p></div>
      <div className="bb-grid bb-grid-2">
        <article className="bb-feature"><span>A</span><div><h3>Choose the right modules</h3><p>Start with the functions your community needs. Keep the experience focused instead of adding features just because they exist.</p></div></article>
        <article className="bb-feature"><span>B</span><div><h3>Manage from Discord</h3><p>Use <code>/mybots</code> to review your bots and manage the modules available to each one.</p></div></article>
        <article className="bb-feature"><span>C</span><div><h3>Keep your bot updated</h3><p>Check for available module updates with <code>/build update</code> and keep improving the experience.</p></div></article>
        <article className="bb-feature"><span>D</span><div><h3>Build with a business mindset</h3><p>Focus on solving a real problem, earning user trust and creating value people are happy to pay for.</p></div></article>
      </div>
    </div></section>

    <section className="bb-opportunity"><div className="bb-wrap bb-opportunity-inner">
      <div><p className="bb-eyebrow">THE OPPORTUNITY</p><h2>A useful bot can become a business.</h2><p className="bb-lead">Premium features, subscriptions and paid services can turn a well-built bot into a source of revenue. The opportunity grows when you keep listening, improving and showing up for your users.</p></div>
      <aside><strong>IDEA → PRODUCT → COMMUNITY</strong><p>Revenue is never guaranteed. Build value first. Growth takes time, consistency and hard work.</p><a href="#faq">Read the earning FAQ ↗</a></aside>
    </div></section>

    <section className="bb-section" id="faq"><div className="bb-wrap bb-faq-layout">
      <div className="bb-section-head"><p className="bb-eyebrow">HELP CENTRE</p><h2>Questions, answered.</h2><p className="bb-lead">Quick answers about creating, managing and growing your bot.</p><a className="bb-btn bb-btn-primary bb-faq-cta" href="https://discord.gg/DYfajXrP9B">Visit support server ↗</a></div>
      <div>{faqs.map(([q,a])=><details className="bb-faq" key={q}><summary>{q}</summary><div className="bb-faq-answer">{a}</div></details>)}</div>
    </div></section>

    <section className="bb-bottom-cta"><div className="bb-wrap"><p className="bb-eyebrow">READY WHEN YOU ARE</p><h2>Your next idea starts with <code>/build</code>.</h2><p>Open Discord and start creating with PRIME BOT Builder.</p><a className="bb-btn bb-btn-primary" href="https://discord.com/app">Open Discord ↗</a></div></section>
    <footer className="bb-footer"><div className="bb-wrap bb-footer-inner"><div className="bb-brand"><Mark/><span>PRIME BOT <i>×</i> WELCOME BOT<small>BOT BUILDER</small></span></div><div className="bb-footer-links"><a href="https://prime-bot-site.pages.dev/">Main website</a><a href="https://discord.gg/DYfajXrP9B">Support</a><a href="#faq">FAQ</a></div><p>© {new Date().getFullYear()} PRIME BOT × WELCOME BOT. Built to help communities grow.</p></div></footer>
  </main>
}
