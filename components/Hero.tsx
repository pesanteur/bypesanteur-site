import Logo from './Logo'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-brand-cream/20 to-white" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-brand-sage/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        {/* Logo */}
        <div className="opacity-0 animate-fade-in">
          <Logo size="lg" />
        </div>
        
        {/* Tagline */}
        <div className="mt-8 opacity-0 animate-fade-in-up delay-200">
          <h1 className="font-display text-2xl md:text-3xl text-brand-charcoal">
            <span className="text-brand-orange">Physician.</span>{' '}
            <span className="text-brand-charcoal">Builder.</span>{' '}
            <span className="text-brand-sage">Creator.</span>
          </h1>
          <p className="mt-3 text-lg md:text-xl text-brand-mid font-display italic">
            Discussing and building AI that actually helps.
          </p>
        </div>
        
        {/* Description */}
        <p className="mt-8 text-lg text-brand-mid max-w-2xl opacity-0 animate-fade-in-up delay-300">
          Radiology resident building AI tools and educational content for healthcare professionals. Based in Brooklyn, NY.
        </p>
        
        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4 opacity-0 animate-fade-in-up delay-400">
          <a
            href="#products"
            className="inline-flex items-center px-6 py-3 bg-brand-orange text-white font-medium rounded-lg hover:bg-brand-orange-light transition-colors duration-200"
          >
            Explore Products
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a
            href="#subscribe"
            className="inline-flex items-center px-6 py-3 border-2 border-brand-charcoal text-brand-charcoal font-medium rounded-lg hover:bg-brand-charcoal hover:text-white transition-colors duration-200"
          >
            Subscribe
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in delay-500">
        <div className="w-6 h-10 border-2 border-brand-mid/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-brand-mid/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
