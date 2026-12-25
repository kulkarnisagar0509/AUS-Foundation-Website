// Shared by the React app and the build-time page generator in vite.config.js,
// so this file must stay plain JavaScript with no JSX or browser-only APIs.

export const SITE_NAME = 'AUS Foundation'

export const HOME_META = {
  title: 'AUS Foundation | Inclusion, Opportunity & Belonging',
  description:
    'AUS Foundation supports children and youth with disabilities by promoting inclusion, independence, educational opportunities, and stronger communities across Canada.',
  robots: 'index, follow',
}

export const NOT_FOUND_META = {
  title: 'Page Not Found | AUS Foundation',
  description:
    'The page you are looking for may have moved or may not exist. Return to the AUS Foundation homepage to continue exploring our mission.',
  robots: 'noindex, nofollow',
}

export const SOCIAL_IMAGE = {
  path: '/images/aus-foundation-social-preview.jpg',
  width: 1200,
  height: 630,
  alt: 'AUS Foundation: supporting inclusion, opportunity, and brighter futures for children and youth with disabilities.',
}

// Every page besides the homepage. Each entry gives the page its own title
// and description, which the build writes into that page's static HTML.
const page = (path, label, title, description) => ({
  path,
  label,
  meta: { title: `${title} | AUS Foundation`, description, robots: 'index, follow' },
})

export const PAGES = [
  page(
    '/about',
    'About Us',
    'About Us',
    'Learn about AUS Foundation, a Canadian nonprofit working toward inclusion, independence, and quality of life for children and youth with disabilities and their families.',
  ),
  page(
    '/programs',
    'Our Programs',
    'Our Services and Programs',
    'AUS Foundation provides free food, clothes, blankets and socks, transportation, a psychotherapist for mental health, and a dietary aide for people in need, plus six areas of focus.',
  ),
  page(
    '/impact',
    'Our Impact',
    'Our Impact',
    'How AUS Foundation thinks about impact: what inclusion makes possible for children and youth with disabilities, and how we plan to share our progress.',
  ),
  page(
    '/get-involved',
    'Get Involved',
    'Get Involved',
    'Donate, volunteer, partner, or spread the word. Find the way to help AUS Foundation build more inclusive communities for children and youth with disabilities.',
  ),
  page(
    '/contact',
    'Contact Us',
    'Contact Us',
    'Get in touch with AUS Foundation about volunteering, partnerships, family support, or any question about our work with children and youth with disabilities.',
  ),
  page(
    '/donate',
    'Donate',
    'Donate',
    'Support AUS Foundation and help advance learning, recreation, and family support for children and youth with disabilities across Canada.',
  ),
  page(
    '/privacy-policy',
    'Privacy Policy',
    'Privacy Policy',
    'How the AUS Foundation website collects, uses, and protects information, including our contact form, cookies, and analytics.',
  ),
  page(
    '/terms',
    'Terms of Use',
    'Terms of Use',
    'The terms that apply when you use the AUS Foundation website.',
  ),
  page(
    '/accessibility',
    'Accessibility Statement',
    'Accessibility Statement',
    'AUS Foundation is committed to an accessible website. Read about our accessibility standards, the features we support, and how to give feedback.',
  ),
]

export const PRIMARY_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Our Programs' },
  { to: '/impact', label: 'Our Impact' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/contact', label: 'Contact Us' },
]

export const SUPPORT_HREF = '/#support'
export const DONATE_HREF = '/donate'
