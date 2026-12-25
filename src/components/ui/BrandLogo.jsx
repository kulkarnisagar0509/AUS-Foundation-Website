/**
 * The official AUS Foundation logo, generated from assets-src/brand without
 * altering its artwork, colours or transparency. Intrinsic ratio 1710 x 737.
 */
export function BrandLogo({ className, alt = 'AUS Foundation', sizes = '160px', priority = false }) {
  return (
    <img
      className={className}
      src="/images/brand/aus-foundation-logo-480.webp"
      srcSet="/images/brand/aus-foundation-logo-240.webp 240w, /images/brand/aus-foundation-logo-480.webp 480w, /images/brand/aus-foundation-logo-720.webp 720w"
      sizes={sizes}
      width="1710"
      height="737"
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

/** The official circular icon mark (also the source of the favicon). */
export function BrandMark({ className, alt = '' }) {
  return (
    <img
      className={className}
      src="/images/brand/aus-foundation-icon-320.webp"
      srcSet="/images/brand/aus-foundation-icon-160.webp 160w, /images/brand/aus-foundation-icon-320.webp 320w"
      sizes="160px"
      width="320"
      height="320"
      alt={alt}
      decoding="async"
    />
  )
}
