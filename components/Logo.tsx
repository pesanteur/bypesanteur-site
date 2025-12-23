interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'reversed'
}

export default function Logo({ className = '', size = 'md', variant = 'default' }: LogoProps) {
  const sizes = {
    sm: { by: 'text-sm', main: 'text-xl', offset: 'ml-1' },
    md: { by: 'text-lg', main: 'text-3xl', offset: 'ml-2' },
    lg: { by: 'text-xl', main: 'text-4xl md:text-5xl', offset: 'ml-3' },
  }

  const colors = {
    default: {
      by: 'text-brand-orange',
      main: 'text-brand-charcoal',
    },
    reversed: {
      by: 'text-brand-orange',
      main: 'text-brand-cream',
    },
  }

  const s = sizes[size]
  const c = colors[variant]

  return (
    <div className={`font-display leading-none ${className}`}>
      <span className={`block ${s.by} font-normal ${c.by}`}>by</span>
      <span className={`block ${s.main} ${s.offset} font-bold ${c.main}`}>pesanteur</span>
    </div>
  )
}
