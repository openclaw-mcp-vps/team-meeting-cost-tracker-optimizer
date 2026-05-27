export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Team Leads & Project Managers
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Stop Wasting Money on{' '}
          <span className="text-[#58a6ff]">Costly Meetings</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          MeetingCost calculates the real dollar cost of every meeting based on attendee salaries and gives you actionable insights to optimize your team's time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Saving — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[['$2,400', 'Avg monthly savings'], ['68%', 'Fewer unnecessary meetings'], ['5 min', 'Setup time']].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple, Transparent Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">
            MOST POPULAR
          </div>
          <div className="text-lg font-semibold text-white mb-1">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$9<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <div className="text-sm text-[#8b949e] mb-8">Per team, billed monthly</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited meeting tracking',
              'Real-time cost calculations',
              'Calendar integration (Google & Outlook)',
              'Salary-based cost modeling',
              'Weekly optimization reports',
              'Team dashboard & analytics',
              'Export to CSV / PDF',
              'Priority email support'
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does MeetingCost calculate meeting costs?',
              a: 'You input each team member\'s annual salary (or hourly rate). MeetingCost then pulls meeting data from your calendar and multiplies attendee rates by meeting duration to give you an accurate dollar cost per meeting.'
            },
            {
              q: 'Which calendars are supported?',
              a: 'MeetingCost integrates with Google Calendar and Microsoft Outlook. Setup takes under 5 minutes with OAuth — no IT department required.'
            },
            {
              q: 'Is my salary data secure?',
              a: 'Yes. Salary data is encrypted at rest and in transit. We never share individual compensation data. Only aggregated cost metrics are shown in team dashboards.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-[#8b949e] border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} MeetingCost. All rights reserved.</p>
      </footer>
    </main>
  )
}
