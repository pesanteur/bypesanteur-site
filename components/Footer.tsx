import Logo from './Logo'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 bg-brand-charcoal">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Logo size="sm" variant="reversed" />

          {/* Social Links */}
          <div className="text-brand-cream/70">
            <SocialLinks />
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-brand-mid/20" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-cream/50">
          <p>
            © {currentYear} bypesanteur. Built in Brooklyn.
          </p>
          <p className="font-display italic text-brand-cream/30">
            Work with substance. Build with weight.
          </p>
        </div>
      </div>
    </footer>
  )
}
