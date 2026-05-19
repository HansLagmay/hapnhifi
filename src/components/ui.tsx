import type { ReactNode } from 'react'

type IconName =
  | 'back'
  | 'bell'
  | 'bike'
  | 'calendar'
  | 'check'
  | 'chevronDown'
  | 'chevronRight'
  | 'close'
  | 'edit'
  | 'filter'
  | 'home'
  | 'location'
  | 'menu'
  | 'minus'
  | 'more'
  | 'plus'
  | 'profile'
  | 'search'
  | 'sort'
  | 'star'
  | 'trash'
  | 'truck'
  | 'wallet'

type IconProps = {
  name: IconName
  className?: string
}

export function Icon({ name, className = '' }: IconProps) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 2,
    viewBox: '0 0 24 24',
  }

  switch (name) {
    case 'home':
      return (
        <svg className={className} {...common}>
          <path d="M4 11.5 12 4l8 7.5" />
          <path d="M6 10.75V20h12v-9.25" />
          <path d="M10 20v-5h4v5" />
        </svg>
      )
    case 'search':
      return (
        <svg className={className} {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
      )
    case 'profile':
      return (
        <svg className={className} {...common}>
          <circle cx="12" cy="8.5" r="3" />
          <path d="M5.5 20a6.8 6.8 0 0 1 13 0" />
        </svg>
      )
    case 'calendar':
      return (
        <svg className={className} {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2.5" />
          <path d="M8 3v4M16 3v4M4 9h16" />
        </svg>
      )
    case 'bell':
      return (
        <svg className={className} {...common}>
          <path d="M6.5 16.5h11l-1.2-1.9a6.5 6.5 0 0 1-.8-3.1V10a4.5 4.5 0 1 0-9 0v1.5a6.5 6.5 0 0 1-.8 3.1z" />
          <path d="M10 19a2 2 0 0 0 4 0" />
        </svg>
      )
    case 'wallet':
      return (
        <svg className={className} {...common}>
          <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H20v14H6.5A2.5 2.5 0 0 1 4 16.5z" />
          <path d="M16 11h4v3h-4a1.5 1.5 0 1 1 0-3z" />
        </svg>
      )
    case 'truck':
      return (
        <svg className={className} {...common}>
          <path d="M3 7h11v10H3z" />
          <path d="M14 10h4l3 3v4h-7z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      )
    case 'bike':
      return (
        <svg className={className} {...common}>
          <circle cx="6.5" cy="17" r="3" />
          <circle cx="17.5" cy="17" r="3" />
          <path d="m6.5 17 4-8h3l2 4h-4l-2 4" />
          <path d="m12 9 2-3h2" />
        </svg>
      )
    case 'location':
      return (
        <svg className={className} {...common}>
          <path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      )
    case 'check':
      return (
        <svg className={className} {...common}>
          <path d="m5 12 4 4 10-10" />
        </svg>
      )
    case 'plus':
      return (
        <svg className={className} {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      )
    case 'minus':
      return (
        <svg className={className} {...common}>
          <path d="M5 12h14" />
        </svg>
      )
    case 'chevronDown':
      return (
        <svg className={className} {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      )
    case 'chevronRight':
      return (
        <svg className={className} {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      )
    case 'back':
      return (
        <svg className={className} {...common}>
          <path d="m14 6-6 6 6 6" />
        </svg>
      )
    case 'edit':
      return (
        <svg className={className} {...common}>
          <path d="m4 20 4.5-1 9.7-9.7a1.6 1.6 0 0 0 0-2.3l-1.2-1.2a1.6 1.6 0 0 0-2.3 0L5 15.5z" />
          <path d="m13 7 4 4" />
        </svg>
      )
    case 'trash':
      return (
        <svg className={className} {...common}>
          <path d="M5 7h14" />
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" />
          <path d="M8 7v11h8V7" />
        </svg>
      )
    case 'filter':
      return (
        <svg className={className} {...common}>
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
      )
    case 'sort':
      return (
        <svg className={className} {...common}>
          <path d="m8 7 4-4 4 4M12 3v18" />
        </svg>
      )
    case 'star':
      return (
        <svg className={className} {...common}>
          <path d="m12 4 2.6 5.4 6 0.9-4.3 4.1 1 5.9-5.3-2.8-5.3 2.8 1-5.9L3.4 10.3l6-.9z" />
        </svg>
      )
    case 'menu':
      return (
        <svg className={className} {...common}>
          <path d="M5 7h14M5 12h14M5 17h14" />
        </svg>
      )
    case 'close':
      return (
        <svg className={className} {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      )
    case 'more':
      return (
        <svg className={className} {...common}>
          <circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      )
  }
}

type LogoProps = {
  size?: number
  withShadow?: boolean
}

export function HapnLogo({ size = 76, withShadow = true }: LogoProps) {
  return (
    <svg
      className={withShadow ? 'hapn-logo has-shadow' : 'hapn-logo'}
      width={size}
      height={size}
      viewBox="0 0 128 128"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hapnRed" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#dd1f1f" />
          <stop offset="100%" stopColor="#b30b0b" />
        </linearGradient>
      </defs>
      <path
        d="M38 22c5-3 10 1 10 7v45c0 4 3 7 7 7h22c8 0 14-6 14-14V56c0-6-4-10-10-10H57c-8 0-14-6-14-14 0-3 1-7 4-10z"
        fill="none"
        stroke="url(#hapnRed)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 23c5-2 10 2 10 7v36c0 4 3 7 7 7h14c8 0 14 6 14 14v5c0 9-7 16-16 16H58"
        fill="none"
        stroke="url(#hapnRed)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="106" r="10" fill="#c71212" />
      <circle cx="72" cy="106" r="4.4" fill="#f2e9e6" />
    </svg>
  )
}

type FrameProps = {
  theme: 'customer' | 'merchant' | 'rider' | 'neutral'
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function DeviceFrame({ theme, title, subtitle, children, className = '' }: FrameProps) {
  return (
    <div className={`device-frame ${theme} ${className}`.trim()}>
      <div className="device-chrome">
        <div className="status-left">9:41</div>
        <div className="device-notch" />
        <div className="status-right">
          <span className="signal" />
          <span className="wifi" />
          <span className="battery" />
        </div>
      </div>
      {(title || subtitle) && (
        <div className="device-titlebar">
          {title && <h1>{title}</h1>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}
      <div className="device-screen">{children}</div>
    </div>
  )
}

type ButtonProps = {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  className?: string
  type?: 'button' | 'submit'
}

export function Button({ children, onClick, variant = 'primary', className = '', type = 'button' }: ButtonProps) {
  return (
    <button type={type} className={`btn ${variant} ${className}`.trim()} onClick={onClick}>
      {children}
    </button>
  )
}

type PillProps = {
  children: ReactNode
  active?: boolean
  onClick?: () => void
}

export function Pill({ children, active, onClick }: PillProps) {
  return (
    <button type="button" className={`pill ${active ? 'active' : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}

type SectionProps = {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
}

export function Section({ title, subtitle, action, children }: SectionProps) {
  return (
    <section className="section-block">
      {(title || subtitle || action) && (
        <header className="section-head">
          <div>
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

type StatProps = {
  label: string
  value: string
  hint?: string
}

export function Stat({ label, value, hint }: StatProps) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {hint && <small>{hint}</small>}
    </div>
  )
}

type InputProps = {
  label: string
  placeholder?: string
  value?: string
}

export function Field({ label, placeholder, value }: InputProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input placeholder={placeholder} value={value} readOnly={value !== undefined} />
    </label>
  )
}

type BadgeProps = {
  children: ReactNode
  tone?: 'red' | 'green' | 'amber' | 'neutral'
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge ${tone}`}>{children}</span>
}

export function MiniMap({ variant = 'customer' }: { variant?: 'customer' | 'merchant' | 'rider' }) {
  const isCustomer = variant === 'customer'
  const isMerchant = variant === 'merchant'
  const isRider = variant === 'rider'

  return (
    <div className={`mini-map ${variant}`}>
      <svg viewBox="0 0 400 300" role="img" aria-label="Map preview">
        <rect width="400" height="300" rx="24" fill="#efe7df" />
        {Array.from({ length: 5 }).map((_, index) => (
          <g key={index} stroke="#fff" strokeWidth="10" opacity="0.92">
            <path d={`M${18 + index * 75} 0V300`} />
            <path d={`M0 ${20 + index * 55}H400`} />
          </g>
        ))}
        <g opacity="0.35" stroke="#cdbfb5" strokeWidth="1.2">
          <path d="M40 60h320" />
          <path d="M40 120h320" />
          <path d="M40 180h320" />
        </g>
        {isCustomer && <path d="M62 238H164V178H292" stroke="#bd1515" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {isMerchant && <path d="M85 220H168V150H310" stroke="#c21e1e" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {isRider && <path d="M64 208H120V140H216V92H300" stroke="#c21e1e" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        <circle cx={isCustomer ? 62 : isMerchant ? 85 : 64} cy={isCustomer ? 238 : isMerchant ? 220 : 208} r="11" fill="#bd1515" />
        <circle cx={isCustomer ? 292 : isMerchant ? 310 : 300} cy={isCustomer ? 178 : isMerchant ? 150 : 92} r="12" fill="#333" />
        <circle cx="200" cy="154" r="9" fill="#444" opacity="0.35" />
        <circle cx="130" cy="232" r="10" fill="#4d8f57" opacity="0.9" />
        <text x="246" y="120" fill="#9e9289" fontSize="12">Quimpo Blvd</text>
        <text x="54" y="65" fill="#9e9289" fontSize="12">Matina, Davao City</text>
      </svg>
    </div>
  )
}

export function AccordionRow({
  title,
  subtitle,
  open,
  onClick,
  children,
}: {
  title: string
  subtitle?: string
  open?: boolean
  onClick?: () => void
  children?: ReactNode
}) {
  return (
    <div className={`accordion ${open ? 'open' : ''}`}>
      <button type="button" className="accordion-trigger" onClick={onClick}>
        <div>
          <strong>{title}</strong>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <Icon name="chevronDown" className="icon sm" />
      </button>
      {open && children}
    </div>
  )
}
