const products = [
  {
    name: 'Neocortex',
    description: 'Health AI research paper portal. Find, filter, and explore the latest in medical AI research.',
    status: 'Coming Soon',
    href: 'https://neocortex.bypesanteur.com',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    color: 'brand-orange',
  },
  {
    name: 'Memoreps',
    description: 'Turn PDFs into Anki decks. Built for medical students and residents who learn better with spaced repetition.',
    status: 'Coming Soon',
    href: 'https://memoreps.bypesanteur.com',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'brand-sage',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="font-display text-3xl text-brand-charcoal mb-4">
          Products
        </h2>
        <p className="text-brand-mid mb-12 max-w-2xl">
          Tools built from real problems encountered in medicine. More coming soon.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-8 bg-white border border-brand-cream rounded-xl hover:border-brand-orange/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-lg bg-${product.color}/10 text-${product.color} mb-4`}>
                {product.icon}
              </div>
              
              {/* Content */}
              <h3 className="font-display text-xl text-brand-charcoal mb-2 group-hover:text-brand-orange transition-colors">
                {product.name}
              </h3>
              <p className="text-brand-mid text-sm leading-relaxed mb-4">
                {product.description}
              </p>
              
              {/* Status */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-brand-cream text-brand-mid">
                  {product.status}
                </span>
                <span className="text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
        
        {/* Future products hint */}
        <div className="mt-12 text-center">
          <p className="text-brand-mid/60 text-sm italic">
            More tools in development. Subscribe to stay updated.
          </p>
        </div>
      </div>
    </section>
  )
}
