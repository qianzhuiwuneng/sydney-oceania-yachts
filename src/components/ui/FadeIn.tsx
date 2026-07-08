'use client'

import { cn } from '@/lib/utils'
import { type ReactNode } from 'react'

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  return (
    <div
      className={cn('animate-fade-in opacity-0', className)}
      style={{
        animationDelay: `${delay * 1000}ms`,
        animationFillMode: 'forwards',
      }}
    >
      {children}
    </div>
  )
}

interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 mb-14 md:mb-16',
        align === 'center' ? 'text-center items-center' : 'text-left items-start',
        className,
      )}
    >
      {label && (
        <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-medium">
          {label}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-charcoal leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-charcoal-muted text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
