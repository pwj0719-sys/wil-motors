import React from 'react'
import { cn } from '@/lib/utils'

// ── Button ──────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

export function Button({ variant = 'primary', size = 'md', loading, children, className, disabled, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed select-none'

  const variants: Record<string, string> = {
    primary:   'text-white hover:brightness-110 active:scale-95',
    secondary: 'text-white border hover:brightness-110 active:scale-95',
    ghost:     'hover:bg-white/5 active:scale-95',
    danger:    'border active:scale-95',
    outline:   'border text-white active:scale-95',
  }
  const variantStyle: Record<string, React.CSSProperties> = {
    primary:   { background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 0 20px rgba(249,115,22,0.2)' },
    secondary: { background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)' },
    ghost:     { color: 'var(--text-secondary)' },
    danger:    { background: 'rgba(220,38,38,0.1)', borderColor: 'rgba(220,38,38,0.3)', color: '#f87171' },
    outline:   { borderColor: 'var(--border-light)' },
  }

  const sizes = { sm: 'text-xs px-3 py-1.5 gap-1.5', md: 'text-sm px-4 py-2.5 gap-2', lg: 'text-sm px-6 py-3 gap-2' }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      style={variantStyle[variant]}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
        </svg>
      )}
      {children}
    </button>
  )
}

// ── SectionTitle ─────────────────────────────────────────
export function SectionTitle({ eyebrow, title, subtitle, center }: {
  eyebrow?: string; title: string; subtitle?: string; center?: boolean
}) {
  return (
    <div className={cn('mb-10', center && 'text-center')}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2.5" style={{ color: 'var(--accent)' }}>
          {eyebrow}
        </p>
      )}
      <h2 className="text-white text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>
      )}
    </div>
  )
}

// ── EmptyState ───────────────────────────────────────────
export function EmptyState({ icon = '📦', title, description, action }: {
  icon?: string; title: string; description?: string; action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="text-4xl mb-4 opacity-40">{icon}</div>
      <h3 className="text-white font-medium mb-1.5">{title}</h3>
      {description && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

// ── Spinner ──────────────────────────────────────────────
export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className="flex items-center justify-center py-16">
      <svg className={cn('animate-spin', s[size])} style={{ color: 'var(--accent)' }} fill="none" viewBox="0 0 24 24">
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
      </svg>
    </div>
  )
}

// ── PageContainer ────────────────────────────────────────
export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-7xl mx-auto px-5 sm:px-8 py-12', className)}>
      {children}
    </div>
  )
}

// ── PageHero ─────────────────────────────────────────────
export function PageHero({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <div className="pt-[60px]" style={{ borderBottom: '1px solid var(--border)' }}>
      <div
        className="py-12 sm:py-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(249,115,22,0.03) 0%, transparent 100%)' }}
      >
        {/* Decorative lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute left-0 top-1/2 w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(249,115,22,0.15))' }} />
          <div className="absolute right-0 top-1/2 w-24 h-px" style={{ background: 'linear-gradient(270deg, transparent, rgba(249,115,22,0.15))' }} />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: 'var(--accent)' }}>{eyebrow}</p>
          )}
          <h1 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}

// ── FormInput ─────────────────────────────────────────────
interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string; error?: string
}
export function FormInput({ label, error, className, id, ...props }: FormInputProps) {
  const iid = id ?? label
  return (
    <div>
      <label htmlFor={iid} className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </label>
      <input
        id={iid}
        className={cn(
          'w-full rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-all duration-200',
          className
        )}
        style={{
          background: 'var(--bg-elevated)',
          border: `1px solid ${error ? '#ef4444' : 'var(--border-light)'}`,
          boxShadow: error ? '0 0 0 1px rgba(239,68,68,0.2)' : undefined,
        }}
        onFocus={e => {
          if (!error) (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
        }}
        onBlur={e => {
          if (!error) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)'
        }}
        {...props}
      />
      {error && <p className="text-red-400 text-[11px] mt-1">{error}</p>}
    </div>
  )
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string; error?: string
}
export function FormTextarea({ label, error, className, id, ...props }: FormTextareaProps) {
  const iid = id ?? label
  return (
    <div>
      <label htmlFor={iid} className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </label>
      <textarea
        id={iid}
        className={cn('w-full rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-all duration-200 resize-none', className)}
        style={{ background: 'var(--bg-elevated)', border: `1px solid ${error ? '#ef4444' : 'var(--border-light)'}` }}
        {...props}
      />
      {error && <p className="text-red-400 text-[11px] mt-1">{error}</p>}
    </div>
  )
}

// ── StatusBadge ───────────────────────────────────────────
export function StatusBadge({ label, color }: { label: string; color: string }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium', color)}>
      {label}
    </span>
  )
}
