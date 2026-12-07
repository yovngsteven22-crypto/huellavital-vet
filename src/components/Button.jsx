import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 focus-ring disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-hover shadow-sm',
  accent:
    'bg-accent text-ink hover:bg-accent-hover shadow-sm',
  outline:
    'border border-border bg-surface text-ink hover:border-primary hover:text-primary shadow-sm',
  ghost:
    'text-ink hover:bg-slate-100',
  white:
    'bg-white text-primary hover:bg-slate-100 shadow-sm',
}

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  type = 'button',
  ...props
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}