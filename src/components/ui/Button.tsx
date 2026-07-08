import Link from 'next/link'
import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-navy-900 text-white hover:bg-navy-800 border border-navy-900 hover:border-navy-800',
  secondary:
    'bg-white text-navy-900 border border-navy-900/10 hover:border-gold-500/40 hover:text-navy-800',
  outline:
    'bg-transparent text-white border border-white/60 hover:bg-white/10 hover:border-white',
  ghost:
    'bg-transparent text-navy-900 hover:text-gold-600 border border-transparent',
}

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3 text-sm',
  lg: 'px-8 py-3.5 text-sm',
}

interface ButtonBaseProps {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
}

type ButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type LinkButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  ...props
}: ButtonProps | LinkButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-sm',
    variants[variant],
    sizes[size],
    className,
  )

  if (href) {
    return (
      <Link href={href} className={classes} {...(props as Omit<LinkButtonProps, keyof ButtonBaseProps | 'href'>)}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...(props as ButtonProps)}>
      {children}
    </button>
  )
}
