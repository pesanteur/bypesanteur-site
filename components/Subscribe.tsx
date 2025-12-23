export default function Subscribe() {
  return (
    <section id="subscribe" className="py-24 bg-brand-charcoal text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Decorative element */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-orange/20 mb-8">
          <svg className="w-8 h-8 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        
        <h2 className="font-display text-3xl mb-4">
          Stay in the Loop
        </h2>
        <p className="text-brand-cream/70 mb-8 max-w-lg mx-auto">
          I write about healthcare AI, building in public, and the occasional lesson learned from residency.
        </p>
        
        {/* Substack CTA */}
        <a
          href="https://pesanteur.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-brand-orange text-white font-medium rounded-lg hover:bg-brand-orange-light transition-colors duration-200"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
          </svg>
          Subscribe on Substack
        </a>
        
        <p className="mt-6 text-brand-cream/50 text-sm">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
