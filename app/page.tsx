'use client'

import { FormEvent, useState } from 'react'

const plans = [
  { name: 'Starter reach', price: 'KES 5,000', reach: '15,000–20,000 people', note: 'Perfect for testing a new offer' },
  { name: 'Growth reach', price: 'KES 12,000', reach: '40,000–50,000 people', note: 'Best for local businesses', featured: true },
  { name: 'Pro reach', price: 'KES 26,000', reach: '80,000 people', note: 'For launches and major campaigns' },
]

export default function Page() {
  const [selected, setSelected] = useState(plans[1].name)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Reachly home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black">R</span>
            <span className="font-mono text-lg font-bold tracking-tight">reachly<span className="text-accent">.</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
            <a href="#how-it-works" className="transition hover:text-foreground">How it works</a>
            <a href="#packages" className="transition hover:text-foreground">Packages</a>
            <a href="#payment" className="transition hover:text-foreground">Payment</a>
          </div>
          <a href="#packages" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Boost an ad</a>
        </div>
      </header>

      <section id="top" className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground"><span className="size-2 rounded-full bg-accent" /> More eyes. Better customers.</p>
          <h1 className="max-w-2xl text-balance font-sans text-5xl font-black leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-7xl">Put your ad in front of the <span className="text-accent">right audience.</span></h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-muted-foreground">Choose a reach package, pay via mobile money, and let our team get your campaign moving with people who are ready to notice.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#packages" className="rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition hover:translate-y-[-1px]">Start boosting</a>
            <a href="#how-it-works" className="text-sm font-bold underline decoration-border underline-offset-4 hover:decoration-foreground">See how it works</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground"><span><strong className="text-foreground">24h</strong> campaign review</span><span><strong className="text-foreground">Local</strong> audience targeting</span><span><strong className="text-foreground">Human</strong> support</span></div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-2xl shadow-primary/15 sm:p-10">
          <div className="absolute -right-10 -top-10 size-44 rounded-full border-[24px] border-accent/40" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground/65">Campaign snapshot</p>
            <div className="mt-16 flex items-end justify-between"><div><p className="text-sm text-primary-foreground/65">Projected reach</p><p className="mt-2 font-sans text-5xl font-black tracking-[-0.06em]">80K</p></div><span className="rounded-full bg-accent px-3 py-1.5 font-mono text-xs font-bold text-accent-foreground">+28.4%</span></div>
            <div className="mt-8 flex h-28 items-end gap-2" aria-label="Projected reach chart"><span className="h-1/4 flex-1 rounded-t bg-primary-foreground/20" /><span className="h-2/5 flex-1 rounded-t bg-primary-foreground/30" /><span className="h-2/5 flex-1 rounded-t bg-primary-foreground/30" /><span className="h-3/5 flex-1 rounded-t bg-primary-foreground/40" /><span className="h-3/4 flex-1 rounded-t bg-accent" /><span className="h-full flex-1 rounded-t bg-accent" /></div>
            <div className="mt-6 flex items-center justify-between border-t border-primary-foreground/15 pt-5 text-sm"><span className="text-primary-foreground/65">Audience match</span><strong>High intent · 94%</strong></div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-border bg-secondary/50"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3 lg:px-8"><div><p className="font-mono text-xs font-bold text-accent">01</p><h2 className="mt-3 text-xl font-bold">Pick your reach</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose a package that fits your campaign and budget.</p></div><div><p className="font-mono text-xs font-bold text-accent">02</p><h2 className="mt-3 text-xl font-bold">Share your ad</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Tell us who you want to reach and send the ad link.</p></div><div><p className="font-mono text-xs font-bold text-accent">03</p><h2 className="mt-3 text-xl font-bold">Pay and launch</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Pay to the agency, add your reference, and we take it from there.</p></div></div></section>

      <section id="packages" className="mx-auto max-w-6xl px-5 py-20 lg:px-8"><div className="max-w-xl"><p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">Choose your package</p><h2 className="mt-3 text-4xl font-black tracking-[-0.04em]">A clearer path to more attention.</h2></div><div className="mt-10 grid gap-4 md:grid-cols-3">{plans.map((plan) => <button type="button" key={plan.name} onClick={() => setSelected(plan.name)} className={`relative text-left rounded-3xl border p-6 transition hover:-translate-y-1 ${selected === plan.name ? 'border-accent bg-accent/10 shadow-lg shadow-accent/10' : 'border-border bg-card'}`}>{plan.featured && <span className="absolute right-5 top-5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-foreground">Most popular</span>}<p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{plan.name}</p><p className="mt-6 text-3xl font-black tracking-tight">{plan.price}</p><p className="mt-2 font-semibold">{plan.reach}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{plan.note}</p><div className={`mt-7 flex size-5 items-center justify-center rounded-full border ${selected === plan.name ? 'border-accent bg-accent' : 'border-border'}`}>{selected === plan.name && <span className="size-2 rounded-full bg-accent-foreground" />}</div></button>)}</div></section>

      <section id="payment" className="mx-auto max-w-6xl px-5 pb-24 lg:px-8"><div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start"><div className="rounded-3xl bg-secondary p-7 sm:p-8"><p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">Payment instructions</p><h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">Pay the agency, then confirm.</h2><p className="mt-4 text-sm leading-6 text-muted-foreground">Use mobile money to send your selected package amount. Keep the transaction reference ready for the form.</p><div className="mt-8 space-y-4 border-t border-border pt-6"><div><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Agency name</p><p className="mt-1 font-mono text-lg font-bold">meta advert boosting</p></div><div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"><img src="https://thesvg.org/icons/kcb/default.svg" alt="KCB Bank logo" className="size-12 rounded-xl object-contain" /><div><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Bank payment</p><p className="mt-1 text-lg font-black">KCB Bank</p></div></div><div><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Paybill number</p><p className="mt-1 font-mono text-2xl font-bold">522533</p></div><div><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Account number</p><p className="mt-1 font-mono text-2xl font-bold">8098810</p></div><p className="text-xs leading-5 text-muted-foreground">Use the paybill and account details above to complete your payment.</p></div></div>
        <div className="rounded-3xl border border-border bg-card p-7 sm:p-8">{submitted ? <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><div className="flex size-16 items-center justify-center rounded-full bg-accent text-2xl font-black text-accent-foreground">✓</div><p className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">Payment received</p><h2 className="mt-3 text-4xl font-black tracking-[-0.05em]">Your payment was successful.</h2><p className="mt-4 max-w-sm text-muted-foreground">Paid to the agency. We’ll review your ad and contact you with the next steps.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-8 text-sm font-bold underline underline-offset-4">Submit another ad</button></div> : <form onSubmit={handleSubmit} className="space-y-6"><div><p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">Campaign details</p><h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">Tell us where to send attention.</h2></div><div className="grid gap-5 sm:grid-cols-2"><label className="sm:col-span-2"><span className="mb-2 block text-sm font-bold">Ad or social post link</span><input required type="url" placeholder="https://instagram.com/your-ad" className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm outline-none ring-accent focus:ring-2" /></label><label><span className="mb-2 block text-sm font-bold">Your name</span><input required placeholder="Jane Doe" className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm outline-none ring-accent focus:ring-2" /></label><label><span className="mb-2 block text-sm font-bold">Phone number</span><input required type="tel" placeholder="07XX XXX XXX" className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm outline-none ring-accent focus:ring-2" /></label><label className="sm:col-span-2"><span className="mb-2 block text-sm font-bold">Who should see this ad?</span><textarea required rows={3} placeholder="e.g. Nairobi-based women aged 25–40 interested in beauty" className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3.5 text-sm outline-none ring-accent focus:ring-2" /></label><label><span className="mb-2 block text-sm font-bold">Payment reference number</span><input required placeholder="e.g. QGH7K2L9" className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm font-mono outline-none ring-accent focus:ring-2" /></label><div><span className="mb-2 block text-sm font-bold">Selected package</span><div className="rounded-xl border border-input bg-secondary px-4 py-3.5 text-sm font-semibold">{selected} · {plans.find((p) => p.name === selected)?.price}</div></div></div><button type="submit" className="w-full rounded-xl bg-primary px-5 py-4 text-sm font-bold text-primary-foreground transition hover:opacity-90">Confirm payment and boost my ad</button><p className="text-center text-xs leading-5 text-muted-foreground">By submitting, you confirm that you’ve paid the displayed amount to the official agency number.</p></form>}</div></div></section>
      <footer className="border-t border-border"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8"><span className="font-mono font-bold text-foreground">reachly.</span><span>Focused promotion for growing businesses.</span></div></footer>
    </main>
  )
}
