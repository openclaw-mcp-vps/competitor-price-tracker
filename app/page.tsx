export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          E-commerce Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Monitor Competitor Pricing<br />
          <span className="text-[#58a6ff]">Before They Undercut You</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically track rival prices on Amazon and Shopify stores. Get instant alerts when prices change — with margin impact calculated for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Tracking — $17/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            ['Amazon & Shopify', 'Multi-platform tracking'],
            ['Real-time Alerts', 'Email & dashboard'],
            ['Margin Analysis', 'Auto-calculated impact'],
          ].map(([title, sub]) => (
            <div key={title} className="p-4 rounded-xl bg-[#161b22] border border-[#21262d]">
              <div className="text-white font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$17</div>
          <div className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Track up to 500 competitor URLs',
              'Amazon & Shopify monitoring',
              'Email + dashboard price alerts',
              'Automatic margin impact analysis',
              'Configurable check frequency',
              'Webhook integrations',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
          <p className="mt-4 text-xs text-[#8b949e]">Secure payment via Lemon Squeezy. 7-day money-back guarantee.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              'Which platforms do you support?',
              'We currently support Amazon product listings and any Shopify-powered store. Simply paste the product URL and we handle the rest — no browser extensions or plugins needed.',
            ],
            [
              'How quickly will I be notified of price changes?',
              'Depending on your monitoring frequency setting (as low as every 15 minutes), you will receive an email and dashboard alert within minutes of a competitor changing their price.',
            ],
            [
              'How does margin impact analysis work?',
              'You enter your cost price for each product. When a competitor price change is detected, we automatically calculate how the new price affects your margin if you were to match it — so you can make informed repricing decisions instantly.',
            ],
          ].map(([q, a]) => (
            <div key={q} className="rounded-xl bg-[#161b22] border border-[#21262d] p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Competitor Price Tracker. All rights reserved.
      </footer>
    </main>
  )
}
