import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import './button.css'

/**
 * Navigation styled as a button. Every call to action on this site moves the
 * visitor somewhere, so it is a real link (<a>) rather than a <button>.
 * Variants: primary | secondary | light | outline-light
 */
export default function ButtonLink({ to, variant = 'primary', arrow = true, className = '', children, ...rest }) {
  return (
    <Link to={to} className={`btn btn--${variant} ${className}`.trim()} {...rest}>
      <span>{children}</span>
      {arrow && <ArrowRight className="btn__icon" aria-hidden="true" size={18} strokeWidth={2.25} />}
    </Link>
  )
}
